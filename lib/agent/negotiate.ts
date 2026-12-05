/**
 * Content negotiation for agents (https://acceptmarkdown.com).
 *
 * Returns true when the Accept header asks for Markdown at least as strongly
 * as HTML. Browsers never list text/markdown, so they always get HTML; a bare
 * `*\/*` (curl's default) also gets HTML.
 */
const MARKDOWN_TYPES = new Set(['text/markdown', 'text/x-markdown'])
const HTML_TYPES = new Set(['text/html', 'application/xhtml+xml'])

function parseAccept(header: string) {
  return header
    .split(',')
    .map((part) => {
      const [rawType, ...params] = part.trim().split(';')
      let q = 1
      for (const p of params) {
        const [k, v] = p.trim().split('=')
        if (k?.trim().toLowerCase() === 'q') {
          const n = Number(v)
          q = Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : 0
        }
      }
      return { type: rawType.trim().toLowerCase(), q }
    })
    .filter((e) => e.type)
}

export function prefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false
  let md = 0
  let html = 0
  for (const { type, q } of parseAccept(accept)) {
    if (MARKDOWN_TYPES.has(type)) md = Math.max(md, q)
    else if (HTML_TYPES.has(type)) html = Math.max(html, q)
  }
  return md > 0 && md >= html
}

export const MARKDOWN_CONTENT_TYPE = 'text/markdown; charset=utf-8'
