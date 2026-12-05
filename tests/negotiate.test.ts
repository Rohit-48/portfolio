import { describe, expect, test } from 'bun:test'
import { prefersMarkdown } from '@/lib/agent/negotiate'

describe('prefersMarkdown', () => {
  test.each([
    ['text/markdown', true],
    ['text/x-markdown', true],
    ['text/markdown, text/html;q=0.9', true],
    ['text/html;q=0.5, text/markdown;q=0.5', true],
    ['TEXT/MARKDOWN', true],
  ])('%p → markdown', (accept, expected) => {
    expect(prefersMarkdown(accept)).toBe(expected)
  })

  test.each([
    [null],
    [''],
    ['*/*'],
    ['text/html'],
    [
      'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    ],
    ['text/html, text/markdown;q=0.5'],
    ['text/markdown;q=0'],
    ['text/markdown;q=abc'],
  ])('%p → html', (accept) => {
    expect(prefersMarkdown(accept)).toBe(false)
  })
})
