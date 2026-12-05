import { expect, test } from 'bun:test'
import { buildLlmsTxt } from '@/lib/agent/llms'
import { SITE } from '@/lib/site'

test('llms.txt follows the llmstxt.org structure', async () => {
  const txt = await buildLlmsTxt()
  const lines = txt.split('\n')
  // H1 first, then a blockquote summary
  expect(lines[0]).toMatch(/^# \S/)
  expect(txt.match(/^# /gm)).toHaveLength(1)
  expect(lines.find((l) => l.startsWith('>'))).toBe(`> ${SITE.description}`)
  // every list item in an H2 section is a "- [name](url)" link
  const items = lines.filter((l) => l.startsWith('- ['))
  expect(items.length).toBeGreaterThan(5)
  for (const item of items)
    expect(item).toMatch(/^- \[[^\]]+\]\(https?:\/\/[^)]+\)/)
})

test('llms.txt tells agents when to use the site', async () => {
  const txt = await buildLlmsTxt()
  expect(txt).toContain('## When to use this site')
  expect(txt).toContain('Accept: text/markdown')
  expect(txt).toContain('## Optional')
})
