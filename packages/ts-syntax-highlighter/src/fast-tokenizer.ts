import type { FastToken, FastTokenLine, Grammar } from './types'

// Character type lookup tables (reused from main tokenizer)
const CHAR_TYPE = new Uint8Array(256)
const LETTER = 1
const DIGIT = 2
const OPERATOR = 4
const PUNCTUATION = 8
const QUOTE = 16
const WHITESPACE = 32

// Initialize lookup table (done once at module load)
for (let i = 65; i <= 90; i++) CHAR_TYPE[i] = LETTER // A-Z
for (let i = 97; i <= 122; i++) CHAR_TYPE[i] = LETTER // a-z
CHAR_TYPE[95] = LETTER // _
CHAR_TYPE[36] = LETTER // $
for (let i = 48; i <= 57; i++) CHAR_TYPE[i] = DIGIT // 0-9
CHAR_TYPE[43] = OPERATOR // +
CHAR_TYPE[45] = OPERATOR // -
CHAR_TYPE[42] = OPERATOR // *
CHAR_TYPE[47] = OPERATOR // /
CHAR_TYPE[61] = OPERATOR // =
CHAR_TYPE[33] = OPERATOR // !
CHAR_TYPE[60] = OPERATOR // <
CHAR_TYPE[62] = OPERATOR // >
CHAR_TYPE[38] = OPERATOR // &
CHAR_TYPE[124] = OPERATOR // |
CHAR_TYPE[37] = OPERATOR // %
CHAR_TYPE[63] = OPERATOR // ?
CHAR_TYPE[58] = OPERATOR // :
CHAR_TYPE[46] = OPERATOR // .
CHAR_TYPE[123] = PUNCTUATION // {
CHAR_TYPE[125] = PUNCTUATION // }
CHAR_TYPE[40] = PUNCTUATION // (
CHAR_TYPE[41] = PUNCTUATION // )
CHAR_TYPE[91] = PUNCTUATION // [
CHAR_TYPE[93] = PUNCTUATION // ]
CHAR_TYPE[59] = PUNCTUATION // ;
CHAR_TYPE[44] = PUNCTUATION // ,
CHAR_TYPE[34] = QUOTE // "
CHAR_TYPE[39] = QUOTE // '
CHAR_TYPE[96] = QUOTE // `
CHAR_TYPE[32] = WHITESPACE // space
CHAR_TYPE[9] = WHITESPACE // tab
CHAR_TYPE[10] = WHITESPACE // newline
CHAR_TYPE[13] = WHITESPACE // carriage return

/**
 * Languages where `$` in front of a name is a variable reference.
 *
 * Not JavaScript or TypeScript, where `$` is a legal identifier character and
 * `$foo` is simply a name.
 */
/**
 * Languages where a double slash opens a line comment and slash-star a block one.
 *
 * Named rather than assumed. The check used to be "not HTML", so every other
 * language inherited JavaScript's comment syntax - and a URL in a shell script,
 * a YAML file or a README had everything after its second slash rendered as a
 * comment.
 */
const SLASH_COMMENT_SCOPES = new Set([
  'source.js',
  'source.ts',
  'source.c',
  'source.cpp',
  'source.cs',
  'source.java',
  'source.kotlin',
  'source.swift',
  'source.dart',
  'source.go',
  'source.rust',
  'source.php',
  'source.css',
  'source.scss',
  'source.solidity',
  'source.protobuf',
  'source.json5',
  'source.jsonc',
  'source.idl',
  'source.terraform',
  'source.vue',
  'source.stx',
])

/** Languages where `#` runs to the end of the line. */
const HASH_COMMENT_SCOPES = new Set([
  'source.bash',
  'source.yaml',
  'source.python',
  'source.ruby',
  'source.toml',
  'source.dockerfile',
  'source.makefile',
  'source.nginx',
  'source.r',
  'source.graphql',
  'source.terraform',
  'source.powershell',
])

const DOLLAR_VARIABLE_SCOPES = new Set([
  'source.bash',
  'source.php',
  'source.powershell',
  'source.scss',
  'source.dockerfile',
  'source.makefile',
])

/**
 * Ultra-fast tokenizer - no scope tracking, minimal allocations
 * Targets highlight.js-level performance on small files
 */
export interface FastTokenizerOptions {
  /** Emit the gaps between tokens so the stream reproduces the source. Default true. */
  preserveWhitespace?: boolean
}

export class FastTokenizer {
  private keywordSet: Set<string> | null = null
  private keywordsIgnoreCase: boolean = false
  private isJsOrTs: boolean
  private isHtml: boolean
  private isCss: boolean

  /**
   * Whether `$` in front of a name means a variable in this language.
   *
   * Five languages this library ships grammars for are thick with `$VAR`, and
   * in every one of them it was tokenized as plain text - so a shell script, a
   * Blade template, a PowerShell script and a stylesheet of custom properties
   * all rendered with the one thing a reader is scanning for uncoloured.
   *
   * Gated on the language rather than applied everywhere, because `$` is a
   * legal identifier character in JavaScript and TypeScript: `$foo` there is a
   * name, not a variable reference, and calling it one would be a claim the
   * language does not make.
   */
  private usesDollarVariables: boolean

  /** PowerShell alone scopes a variable with a colon: `$env:PATH`. */
  private isPowerShell: boolean

  /** Whether a double slash opens a line comment, and slash-star a block one. */
  private slashComments: boolean

  /** Whether `#` runs to the end of the line in this language. */
  private hashComments: boolean

  /** Whether a line beginning with `#` is a heading rather than a comment. */
  private isMarkdown: boolean

  /**
   * Whether the gaps between tokens are emitted.
   *
   * On by default, because a token stream that cannot reproduce its input is
   * not usable for rendering code: indentation disappears, `a = 1` comes back
   * as `a=1`, and any consumer showing a diff is showing the wrong thing. Pass
   * `false` for measurement, where only the classification work matters.
   */
  private preserveWhitespace: boolean

  /**
   * A comment left open at the end of the previous line.
   *
   * The one piece of state this tokenizer carries, and it is not optional. A
   * block comment is the only construct in the languages it handles that
   * routinely spans lines, and without remembering it the body of every licence
   * header and every JSDoc block tokenizes as code: `for` and `is` inside a
   * sentence come back as keywords, and a diff of a documented file is a wash
   * of colour with no relationship to what the file says.
   *
   * Deliberately one nullable field rather than a stack. `/* *\/` does not
   * nest, `<!-- -->` does not nest, and a stack would be modelling a
   * possibility neither language has.
   */
  private openComment: 'block' | 'html' | null = null

  constructor(grammar: Grammar, options: FastTokenizerOptions = {}) {
    this.preserveWhitespace = options.preserveWhitespace ?? true
    this.isJsOrTs = grammar.scopeName === 'source.js' || grammar.scopeName === 'source.ts'
    this.isHtml = grammar.scopeName === 'text.html.basic'
    this.isCss = grammar.scopeName === 'source.css'
    this.usesDollarVariables = DOLLAR_VARIABLE_SCOPES.has(grammar.scopeName)
    this.isPowerShell = grammar.scopeName === 'source.powershell'
    this.slashComments = SLASH_COMMENT_SCOPES.has(grammar.scopeName)
    this.hashComments = HASH_COMMENT_SCOPES.has(grammar.scopeName)
    this.isMarkdown = grammar.scopeName === 'text.html.markdown'

    // Pre-build keyword set for O(1) lookups
    if (grammar.keywords) {
      this.keywordsIgnoreCase = grammar.keywordsIgnoreCase === true
      this.keywordSet = new Set(Object.keys(grammar.keywords).map(word => this.keywordsIgnoreCase ? word.toUpperCase() : word))
    }
  }

  /**
   * Tokenize entire code block (ultra-fast, no scopes)
   */
  tokenize(code: string, startOpen: 'block' | 'html' | null = null): FastTokenLine[] {
    const lines = code.split('\n')
    const result: FastTokenLine[] = []

    // A document starts outside any comment unless the caller says otherwise.
    // Set rather than left alone, so tokenizing one file cannot colour the next.
    this.openComment = startOpen

    for (let i = 0; i < lines.length; i++) {
      result.push(this.tokenizeLine(lines[i]))
    }

    return result
  }

  /**
   * Whether a comment is open at the point tokenizing stopped.
   *
   * For a caller tokenizing a document in pieces: pass it back as `tokenize`'s
   * second argument for the next piece, or that piece starts as though the
   * comment had closed.
   */
  getOpenComment(): 'block' | 'html' | null {
    return this.openComment
  }

  /**
   * Tokenize a single line (ultra-fast, character dispatch only)
   */
  private tokenizeLine(line: string): FastTokenLine {
    const tokens: FastToken[] = []
    let offset = 0

    // Still inside a comment opened on an earlier line. Everything up to the
    // closing marker is comment text, whatever it looks like.
    if (this.openComment !== null) {
      const closer = this.openComment === 'html' ? '-->' : '*/'
      const endIndex = line.indexOf(closer)

      if (endIndex === -1) {
        if (line.length > 0)
          tokens.push({ type: 'comment', content: line })
        return { tokens }
      }

      tokens.push({ type: 'comment', content: line.slice(0, endIndex + closer.length) })
      offset = endIndex + closer.length
      this.openComment = null
    }

    while (offset < line.length) {
      const code = line.charCodeAt(offset)
      const charType = CHAR_TYPE[code]

      // HTML comments, before the tag scanner. `<!--` opens with `<`, so the
      // scanner would otherwise take it for a tag and the comment's contents
      // for markup.
      if (this.isHtml && code === 60 && line.charCodeAt(offset + 1) === 33) { // <!--
        const endIndex = line.indexOf('-->', offset + 4)
        if (endIndex !== -1) {
          tokens.push({ type: 'comment', content: line.slice(offset, endIndex + 3) })
          offset = endIndex + 3
          continue
        }

        tokens.push({ type: 'comment', content: line.slice(offset) })
        this.openComment = 'html'
        break
      }

      // Whitespace is content, not a gap to step over: it carries the
      // indentation, and in a diff it is frequently the entire change.
      if (charType & WHITESPACE) {
        const start = offset
        offset++
        while (offset < line.length && (CHAR_TYPE[line.charCodeAt(offset)] & WHITESPACE))
          offset++

        if (this.preserveWhitespace)
          tokens.push({ type: 'whitespace', content: line.slice(start, offset) })

        continue
      }

      // Numbers
      if (charType & DIGIT) {
        const start = offset
        offset = this.scanNumber(line, offset)
        tokens.push({ type: 'numeric', content: line.slice(start, offset) })
        continue
      }

      // HTML tags
      if (this.isHtml && code === 60) { // <
        const start = offset
        // Scan tag
        offset++
        const isClosing = line.charCodeAt(offset) === 47 // /
        if (isClosing)
          offset++

        // Scan tag name
        while (offset < line.length && CHAR_TYPE[line.charCodeAt(offset)] & LETTER) {
          offset++
        }

        // Scan until >
        while (offset < line.length && line.charCodeAt(offset) !== 62) {
          offset++
        }

        if (line.charCodeAt(offset) === 62)
          offset++ // >

        tokens.push({ type: 'tag', content: line.slice(start, offset) })
        continue
      }

      // CSS selectors and properties
      if (this.isCss) {
        // Selector or property
        if (code === 46 || code === 35 || (charType & LETTER)) { // . # or letter
          const start = offset
          // Scan until { : or ;
          while (offset < line.length) {
            const c = line.charCodeAt(offset)
            if (c === 123 || c === 58 || c === 59)
              break // { : ;
            offset++
          }
          const content = line.slice(start, offset)
          const type = content.includes(':') ? 'property' : 'selector'
          tokens.push({ type, content })
          continue
        }
      }

      // `$name`, `${name}` and `$env:NAME`.
      //
      // Before the string and identifier scanners, because `$` is punctuation
      // to both of them and whichever ran first would cut the name off the
      // sigil - which is how this came to render as two plain tokens.
      if (this.usesDollarVariables && code === 36) { // $
        const start = offset
        offset++

        if (line.charCodeAt(offset) === 123) { // ${
          const close = line.indexOf('}', offset)
          offset = close === -1 ? line.length : close + 1
        }
        else {
          while (offset < line.length && (CHAR_TYPE[line.charCodeAt(offset)]! & (LETTER | DIGIT))) {
            offset++
          }

          // PowerShell scopes a variable with a colon: `$env:PATH`, `$script:x`.
          if (this.isPowerShell && line.charCodeAt(offset) === 58) { // :
            offset++
            while (offset < line.length && (CHAR_TYPE[line.charCodeAt(offset)]! & (LETTER | DIGIT))) {
              offset++
            }
          }
        }

        // A bare `$` with nothing after it is a dollar sign - the end of a
        // regex, a price, a prompt - and not a variable with an empty name.
        if (offset > start + 1) {
          tokens.push({ type: 'variable', content: line.slice(start, offset) })
          continue
        }

        offset = start
      }

      // A markdown heading. `#` there is structure rather than a comment, and
      // it is the most common non-code file in a pull request - a README whose
      // headings render as plain text reads as an unhighlighted file.
      if (this.isMarkdown && code === 35 && tokens.length === 0) { // # at the start of a line
        let end = offset
        while (end < line.length && line.charCodeAt(end) === 35)
          end++

        // Up to six, then a space: `#hashtag` is not a heading.
        if (end - offset <= 6 && line.charCodeAt(end) === 32) {
          tokens.push({ type: 'keyword', content: line.slice(offset) })
          break
        }
      }

      // `#` to the end of the line.
      //
      // After the string scanner in effect, because a string is consumed whole
      // and the loop comes back here for whatever follows it - so `url = "a # b"`
      // keeps its hash and `url = "a" # b` gets its comment.
      if (this.hashComments && code === 35) { // #
        tokens.push({ type: 'comment', content: line.slice(offset) })
        break
      }

      // `//` and `/* */`, in the languages that have them.
      //
      // This used to run for every language that was not HTML, which is how a
      // URL came to be a comment: `curl https://x.dev` in a shell script, or a
      // link in a README, greyed out everything after the second slash. There
      // is no string around an unquoted URL to protect it, so the only fix is
      // to know which languages have C-style comments at all.
      if (this.slashComments && code === 47) { // /
        const nextChar = line.charCodeAt(offset + 1)
        if (nextChar === 47) { // //
          tokens.push({ type: 'comment', content: line.slice(offset) })
          break
        }
        else if (nextChar === 42) { // /* block comment */
          const endIndex = line.indexOf('*/', offset + 2)
          if (endIndex !== -1) {
            tokens.push({ type: 'comment', content: line.slice(offset, endIndex + 2) })
            offset = endIndex + 2
            continue
          }

          // Runs past the end of this line. This used to fall through and let
          // `/` and `*` be matched as operators, and the comment's body as code.
          tokens.push({ type: 'comment', content: line.slice(offset) })
          this.openComment = 'block'
          break
        }
      }


      // Strings
      if (charType & QUOTE) {
        const start = offset
        offset = this.scanString(line, offset, code)
        if (offset > start) {
          tokens.push({ type: 'string', content: line.slice(start, offset) })
          continue
        }
      }

      // Identifiers/Keywords
      if (charType & LETTER) {
        const start = offset
        offset = this.scanWord(line, offset)
        const word = line.slice(start, offset)

        // Check if next char is '(' for function calls
        if (this.isJsOrTs && line.charCodeAt(offset) === 40) {
          tokens.push({ type: 'function', content: word })
          continue
        }

        // Check keyword
        const type = (this.keywordSet && this.keywordSet.has(this.keywordsIgnoreCase ? word.toUpperCase() : word)) ? 'keyword' : 'text'
        tokens.push({ type, content: word })
        continue
      }

      // Operators
      if (this.isJsOrTs && (charType & OPERATOR)) {
        const start = offset
        offset = this.scanOperator(line, offset, code)
        tokens.push({ type: 'operator', content: line.slice(start, offset) })
        continue
      }

      // Punctuation
      if (charType & PUNCTUATION) {
        tokens.push({ type: 'punctuation', content: line[offset] })
        offset++
        continue
      }

      // Unknown - consume as text
      tokens.push({ type: 'text', content: line[offset] })
      offset++
    }

    return { tokens }
  }

  /**
   * Scan a number token
   */
  private scanNumber(line: string, offset: number): number {
    let end = offset
    let hasDecimal = false
    let hasExponent = false

    // Handle special number formats (hex, binary, octal)
    if (line[offset] === '0' && offset + 1 < line.length) {
      const next = line.charCodeAt(offset + 1)
      if (next === 120 || next === 88) { // x or X (hex)
        end = offset + 2
        while (end < line.length) {
          const c = line.charCodeAt(end)
          if (!((c >= 48 && c <= 57) || (c >= 65 && c <= 70) || (c >= 97 && c <= 102)))
            break
          end++
        }
        return end
      }
      else if (next === 98 || next === 66) { // b or B (binary)
        end = offset + 2
        while (end < line.length && (line[end] === '0' || line[end] === '1')) end++
        return end
      }
      else if (next === 111 || next === 79) { // o or O (octal)
        end = offset + 2
        while (end < line.length) {
          const c = line.charCodeAt(end)
          if (!(c >= 48 && c <= 55))
            break
          end++
        }
        return end
      }
    }

    // Parse decimal number
    while (end < line.length) {
      const c = line.charCodeAt(end)
      if (c >= 48 && c <= 57) {
        end++
      }
      else if (c === 46 && !hasDecimal && !hasExponent) { // decimal point
        hasDecimal = true
        end++
      }
      else if ((c === 101 || c === 69) && !hasExponent) { // e or E (exponent)
        hasExponent = true
        end++
        if (end < line.length && (line[end] === '+' || line[end] === '-'))
          end++
      }
      else {
        break
      }
    }

    return end
  }

  /**
   * Scan a string token
   */
  private scanString(line: string, offset: number, quoteCode: number): number {
    let end = offset + 1
    let escaped = false

    while (end < line.length) {
      const c = line.charCodeAt(end)
      if (escaped) {
        escaped = false
      }
      else if (c === 92) { // Backslash
        escaped = true
      }
      else if (c === quoteCode) {
        return end + 1
      }
      end++
    }

    return end
  }

  /**
   * Scan a word token (identifier/keyword)
   */
  private scanWord(line: string, offset: number): number {
    let end = offset + 1
    while (end < line.length) {
      const c = line.charCodeAt(end)
      if (!(CHAR_TYPE[c] & (LETTER | DIGIT))) {
        break
      }
      end++
    }
    return end
  }

  /**
   * Scan an operator token
   */
  private scanOperator(line: string, offset: number, char1: number): number {
    if (offset + 1 >= line.length)
      return offset + 1

    const char2 = line.charCodeAt(offset + 1)

    // Check 3-char operators
    if (offset + 2 < line.length) {
      const char3 = line.charCodeAt(offset + 2)
      if ((char1 === 61 && char2 === 61 && char3 === 61) // ===
        || (char1 === 33 && char2 === 61 && char3 === 61) // !==
        || (char1 === 62 && char2 === 62 && char3 === 62) // >>>
        || (char1 === 46 && char2 === 46 && char3 === 46)) { // ...
        return offset + 3
      }
    }

    // Check 2-char operators
    if ((char1 === 43 && char2 === 43) // ++
      || (char1 === 45 && char2 === 45) // --
      || (char1 === 61 && char2 === 61) // ==
      || (char1 === 33 && char2 === 61) // !=
      || (char1 === 60 && char2 === 61) // <=
      || (char1 === 62 && char2 === 61) // >=
      || (char1 === 38 && char2 === 38) // &&
      || (char1 === 124 && char2 === 124) // ||
      || (char1 === 61 && char2 === 62) // =>
      || (char1 === 60 && char2 === 60) // <<
      || (char1 === 62 && char2 === 62)) { // >>
      return offset + 2
    }

    return offset + 1
  }
}
