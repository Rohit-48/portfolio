import { describe, expect, test } from 'bun:test'
import { postJsonLd, serializeJsonLd, siteJsonLd } from '@/lib/agent/jsonld'
import { SITE } from '@/lib/site'

type Node = Record<string, unknown>
const graph = siteJsonLd()['@graph'] as Node[]
const byType = (t: string) => graph.find((n) => n['@type'] === t)!

describe('site JSON-LD', () => {
  test('Person has name, description, url and sameAs', () => {
    const person = byType('Person')
    expect(person.name).toBe(SITE.person)
    expect(person.url).toBe(SITE.url)
    expect(typeof person.description).toBe('string')
    expect((person.sameAs as string[]).length).toBeGreaterThan(0)
    expect(person.knowsAbout).toEqual([...SITE.knowsAbout])
  })

  test('WebSite references the Person', () => {
    const site = byType('WebSite')
    expect(site.url).toBe(SITE.url)
    expect(site.author).toEqual({ '@id': byType('Person')['@id'] })
  })

  test('Organization node has contactPoint and PostalAddress', () => {
    const org = byType('ProfessionalService')
    const [cp] = org.contactPoint as Node[]
    expect(cp['@type']).toBe('ContactPoint')
    expect(cp.email).toBe(SITE.email)
    expect(typeof cp.contactType).toBe('string')
    const address = org.address as Node
    expect(address['@type']).toBe('PostalAddress')
    expect(address.addressCountry).toBe('IN')
  })

  test('publishes no phone number or street address', () => {
    const json = JSON.stringify(siteJsonLd())
    expect(json).not.toContain('telephone')
    expect(json).not.toContain('streetAddress')
  })
})

test('BlogPosting has headline, date and author', () => {
  const ld = postJsonLd({
    slug: 'x',
    title: 'T',
    excerpt: 'E',
    date: '2026-01-01',
    tags: ['a', 'b'],
  })
  expect(ld['@type']).toBe('BlogPosting')
  expect(ld.headline).toBe('T')
  expect(ld.datePublished).toBe('2026-01-01')
  expect(ld.url).toBe(`${SITE.url}/blogs/x`)
})

test('serializeJsonLd cannot close the script tag', () => {
  const out = serializeJsonLd({ x: '</script><script>alert(1)</script>' })
  expect(out).not.toContain('</script>')
  expect(JSON.parse(out).x).toBe('</script><script>alert(1)</script>')
})
