import { expect, test } from 'bun:test'
import { NextRequest } from 'next/server'
import { config, proxy } from '@/proxy'

const req = (path: string, accept?: string) =>
  new NextRequest(`https://rohitvince.in${path}`, {
    headers: accept ? { accept } : {},
  })

test('Markdown requests are rewritten to the Markdown route', () => {
  const home = proxy(req('/', 'text/markdown'))
  expect(home.headers.get('x-middleware-rewrite')).toBe(
    'https://rohitvince.in/api/markdown',
  )
  const post = proxy(req('/blogs/nvim-stuff', 'text/markdown'))
  expect(post.headers.get('x-middleware-rewrite')).toBe(
    'https://rohitvince.in/api/markdown/blogs/nvim-stuff',
  )
})

test('HTML requests pass through with Vary: Accept', () => {
  for (const accept of ['text/html', undefined, '*/*']) {
    const res = proxy(req('/', accept))
    expect(res.headers.get('x-middleware-rewrite')).toBeNull()
    expect(res.headers.get('x-middleware-next')).toBe('1')
    expect(res.headers.get('vary')).toContain('Accept')
  }
})

test('matcher skips internals, API routes and files', () => {
  const re = new RegExp(`^${config.matcher[0]}$`)
  for (const p of ['/', '/about', '/blogs/nvim-stuff', '/nope'])
    expect(re.test(p)).toBe(true)
  for (const p of [
    '/_next/static/x.js',
    '/api/markdown',
    '/llms.txt',
    '/sitemap.xml',
    '/favicon.png',
  ])
    expect(re.test(p)).toBe(false)
})
