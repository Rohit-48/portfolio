import { expect, test } from 'bun:test'
import { pageTextLength, trustPages } from '@/lib/content/pages'
import { homeReadme } from '@/lib/content/home'
import { SITE } from '@/lib/site'

test.each(trustPages.map((p) => [p.slug, p] as const))(
  '/%s has at least 500 characters of copy',
  (_slug, page) => {
    expect(pageTextLength(page)).toBeGreaterThanOrEqual(500)
  },
)

test('homepage readme has at least 500 characters', () => {
  expect(homeReadme.paragraphs.join(' ').length).toBeGreaterThanOrEqual(500)
})

test('every knowsAbout term appears in visible homepage copy', () => {
  const copy = [
    ...homeReadme.paragraphs,
    ...homeReadme.facts.map((f) => f.value),
  ]
    .join(' ')
    .toLowerCase()
  for (const term of SITE.knowsAbout) expect(copy).toContain(term.toLowerCase())
})

test('contact and privacy pages link the email address', () => {
  for (const page of trustPages.filter((p) => p.slug !== 'about')) {
    const hrefs = page.sections.flatMap((s) => s.links ?? []).map((l) => l.href)
    expect(hrefs).toContain(`mailto:${SITE.email}`)
  }
})
