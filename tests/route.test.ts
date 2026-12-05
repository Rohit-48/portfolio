import { expect, test } from 'bun:test'
import { GET } from '@/app/api/markdown/[[...path]]/route'

const call = (path: string[] | undefined) =>
  GET(new Request('https://rohitvince.in/'), {
    params: Promise.resolve(path ? { path } : {}),
  })

test('serves Markdown with the right headers', async () => {
  const res = await call(undefined)
  expect(res.status).toBe(200)
  expect(res.headers.get('content-type')).toBe('text/markdown; charset=utf-8')
  expect(res.headers.get('vary')).toBe('Accept')
  expect((await res.text()).startsWith('# ')).toBe(true)
})

test('unknown paths keep HTTP 404 with a Markdown body', async () => {
  const res = await call(['does', 'not', 'exist'])
  expect(res.status).toBe(404)
  expect(res.headers.get('content-type')).toBe('text/markdown; charset=utf-8')
  expect(await res.text()).toContain('/llms.txt')
})
