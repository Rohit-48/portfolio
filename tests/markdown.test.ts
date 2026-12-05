import { describe, expect, test } from 'bun:test'
import { renderMarkdown } from '@/lib/agent/markdown'
import { getAllPosts } from '@/lib/posts'
import { SITE } from '@/lib/site'

describe('renderMarkdown', () => {
  test('homepage: one H1, summary and contact', async () => {
    const { status, body } = await renderMarkdown('/')
    expect(status).toBe(200)
    expect(body.match(/^# /gm)).toHaveLength(1)
    expect(body).toContain(SITE.description)
    expect(body).toContain('## Featured projects')
    expect(body).toContain(`mailto:${SITE.email}`)
    expect(body.length).toBeGreaterThan(500)
  })

  test.each([
    '/projects',
    '/blogs',
    '/other',
    '/about',
    '/contact',
    '/privacy',
  ])('%s renders with one H1', async (path) => {
    const { status, body } = await renderMarkdown(path)
    expect(status).toBe(200)
    expect(body.match(/^# /gm)).toHaveLength(1)
  })

  test('trailing slash is the same page', async () => {
    expect(await renderMarkdown('/about/')).toEqual(
      await renderMarkdown('/about'),
    )
  })

  test('every blog post renders its own Markdown', async () => {
    const posts = await getAllPosts()
    expect(posts.length).toBeGreaterThan(0)
    for (const post of posts) {
      const { status, body } = await renderMarkdown(`/blogs/${post.slug}`)
      expect(status).toBe(200)
      expect(body.startsWith(`# ${post.title}`)).toBe(true)
    }
  })

  test.each([
    '/nope',
    '/blogs/does-not-exist',
    '/blogs/../etc/passwd',
    '/about/x',
  ])('%s → 404 Markdown that points to discovery files', async (path) => {
    const { status, body } = await renderMarkdown(path)
    expect(status).toBe(404)
    expect(body.length).toBeGreaterThanOrEqual(20)
    expect(body).toContain(`${SITE.url}/sitemap.xml`)
    expect(body).toContain(`${SITE.url}/llms.txt`)
  })
})
