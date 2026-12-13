import type { Grammar } from '../types'

/**
 * Stack trace grammar covering JavaScript/TypeScript, Node/Bun, Python, PHP,
 * Ruby, JVM/Kotlin/Java, Go, Rust, and Apple/C/Swift native crash stacks.
 */
export const stacktraceGrammar: Grammar = {
  name: 'Stacktrace',
  scopeName: 'text.stacktrace',
  fastPaths: false,
  keywords: {
    at: 'keyword.control.frame.stacktrace',
    in: 'keyword.control.frame.stacktrace',
    from: 'keyword.control.frame.stacktrace',
    line: 'keyword.control.frame.stacktrace',
    File: 'keyword.control.frame.stacktrace',
  },
  patterns: [
    { include: '#cause' },
    { include: '#exception-header' },
    { include: '#vendor-frame' },
    { include: '#js-frame' },
    { include: '#python-frame' },
    { include: '#firefox-frame' },
    { include: '#locations' },
    { include: '#hex-offsets' },
    { include: '#strings' },
  ],
  repository: {
    'cause': {
      patterns: [
        {
          match: '^(\\s*Caused by:\\s*)([A-Za-z0-9_$.]+)(:)?',
          captures: {
            1: { name: 'keyword.control.cause.stacktrace' },
            2: { name: 'entity.name.type.exception.stacktrace' },
            3: { name: 'punctuation.separator.stacktrace' },
          },
        },
      ],
    },
    'exception-header': {
      patterns: [
        {
          match: '^([A-Z][A-Za-z0-9_$.]*(?:Error|Exception|Fault|Panic|Trap|Rejection)|SIG[A-Z0-9]+|EXC_[A-Z_]+|EXCEPTION_[A-Z_]+)(:)?',
          captures: {
            1: { name: 'entity.name.type.exception.stacktrace' },
            2: { name: 'punctuation.separator.stacktrace' },
          },
        },
      ],
    },
    'vendor-frame': {
      patterns: [
        {
          name: 'comment.line.vendor.stacktrace',
          match: '^\\s*at\\s+.*(?:node_modules|node:internal|[\\\\/]vendor[\\\\/]|\\.pantry[\\\\/]|[\\\\/]\\.next[\\\\/]server|libsystem_|CoreFoundation|Foundation\\.framework).*$',
        },
      ],
    },
    'js-frame': {
      patterns: [
        {
          match: '^(\\s*)(at)(\\s+)([^\\s(]+)(\\s*)(\\()([^):]+)(:\\d+(?::\\d+)?)(\\))',
          captures: {
            2: { name: 'keyword.control.frame.stacktrace' },
            4: { name: 'entity.name.function.stacktrace' },
            6: { name: 'punctuation.definition.parameters.begin.stacktrace' },
            7: { name: 'string.unquoted.path.stacktrace' },
            8: { name: 'constant.numeric.location.stacktrace' },
            9: { name: 'punctuation.definition.parameters.end.stacktrace' },
          },
        },
        {
          match: '^(\\s*)(at)(\\s+)([^\\s:]+)(:\\d+(?::\\d+)?)',
          captures: {
            2: { name: 'keyword.control.frame.stacktrace' },
            4: { name: 'string.unquoted.path.stacktrace' },
            5: { name: 'constant.numeric.location.stacktrace' },
          },
        },
      ],
    },
    'python-frame': {
      patterns: [
        {
          match: '^(\\s*)(File)(\\s+)("[^"]+")(,\\s*)(line)(\\s+)(\\d+)(,\\s*)(in)(\\s+)(.+)$',
          captures: {
            2: { name: 'keyword.control.frame.stacktrace' },
            4: { name: 'string.quoted.double.path.stacktrace' },
            6: { name: 'keyword.control.frame.stacktrace' },
            8: { name: 'constant.numeric.line.stacktrace' },
            10: { name: 'keyword.control.frame.stacktrace' },
            12: { name: 'entity.name.function.stacktrace' },
          },
        },
      ],
    },
    'firefox-frame': {
      patterns: [
        {
          match: '^(\\s*)([^@\\s]+)(@)([^\\s:]+)(:\\d+(?::\\d+)?)',
          captures: {
            2: { name: 'entity.name.function.stacktrace' },
            3: { name: 'keyword.operator.at.stacktrace' },
            4: { name: 'string.unquoted.path.stacktrace' },
            5: { name: 'constant.numeric.location.stacktrace' },
          },
        },
      ],
    },
    'locations': {
      patterns: [
        {
          name: 'constant.numeric.location.stacktrace',
          match: ':\\d+(?::\\d+)?\\b',
        },
      ],
    },
    'hex-offsets': {
      patterns: [
        {
          name: 'constant.numeric.hex.stacktrace',
          match: '\\b0x[0-9a-fA-F]+\\b',
        },
      ],
    },
    'strings': {
      patterns: [
        {
          name: 'string.quoted.double.stacktrace',
          match: '"[^"]*"',
        },
        {
          name: 'string.quoted.single.stacktrace',
          match: '\'[^\']*\'',
        },
      ],
    },
  },
}
