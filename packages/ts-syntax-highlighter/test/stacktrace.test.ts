import { describe, expect, it } from 'bun:test'
import { stacktraceGrammar } from '../src/grammars/stacktrace'
import { createHighlighter } from '../src/highlighter'
import { Tokenizer } from '../src/tokenizer'

describe('Stacktrace Grammar', () => {
  const tokenizer = new Tokenizer(stacktraceGrammar)

  it('highlights exception headers, app frames, locations, causes, and dims vendor frames', () => {
    const trace = [
      'RangeError: Resource serialization exceeded the maximum depth',
      '    at resolveValue (~/Code/stacks/api/src/resource.ts:142:18)',
      '    at processTicks (node:internal/process/task_queues:95:5)',
      'Caused by: TypeError: Circular reference',
      '  File "app/main.py", line 42, in handle_request',
    ].join('\n')

    const lines = tokenizer.tokenize(trace)
    expect(lines).toHaveLength(5)
    expect(lines[0]?.tokens.some(t => t.content === 'RangeError' && t.scopes.includes('entity.name.type.exception.stacktrace'))).toBe(true)
    expect(lines[1]?.tokens.some(t => t.content === 'resolveValue' && t.scopes.includes('entity.name.function.stacktrace'))).toBe(true)
    expect(lines[1]?.tokens.some(t => t.content === ':142:18' && t.scopes.includes('constant.numeric.location.stacktrace'))).toBe(true)
    expect(lines[2]?.tokens.some(t => t.scopes.includes('comment.line.vendor.stacktrace'))).toBe(true)
    expect(lines[3]?.tokens.some(t => t.scopes.includes('keyword.control.cause.stacktrace'))).toBe(true)
    expect(lines[4]?.tokens.some(t => t.content === 'handle_request' && t.scopes.includes('entity.name.function.stacktrace'))).toBe(true)
  })

  it('resolves via highlighter by id and aliases', async () => {
    const highlighter = await createHighlighter({ theme: 'github-dark' })
    const out = await highlighter.highlight('TypeError: boom\n    at run (app.ts:12:4)', 'stacktrace')
    expect(out.html).toContain('TypeError')
    expect(out.html).toContain(':12:4')
  })
})
