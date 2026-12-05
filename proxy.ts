import { NextResponse, type NextRequest } from 'next/server'
import { prefersMarkdown } from '@/lib/agent/negotiate'

/**
 * Markdown content negotiation (https://acceptmarkdown.com).
 *
 * - `Accept: text/markdown` → rewrite to the Markdown twin of the same path
 *   (200 for real pages, 404 with a Markdown body for unknown paths).
 * - Anything else → the normal HTML page, with `Vary: Accept` so caches keep
 *   the two representations apart.
 */
export function proxy(request: NextRequest) {
  if (prefersMarkdown(request.headers.get('accept'))) {
    const url = request.nextUrl.clone()
    url.pathname = `/api/markdown${request.nextUrl.pathname === '/' ? '' : request.nextUrl.pathname}`
    return NextResponse.rewrite(url)
  }
  // Best effort: Next's page renderer currently replaces Vary on HTML
  // responses. Caches still stay correct because the Markdown variant is
  // served from a different internal path (/api/markdown/...).
  const response = NextResponse.next()
  response.headers.append('Vary', 'Accept')
  return response
}

export const config = {
  // pages only: skip Next internals, API routes and any path with a file extension
  matcher: ['/((?!_next/|api/|.*\\.[^/]+$).*)'],
}
