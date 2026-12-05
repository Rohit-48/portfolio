import { renderMarkdown } from '@/lib/agent/markdown'
import { MARKDOWN_CONTENT_TYPE } from '@/lib/agent/negotiate'

/**
 * Markdown twin of every page. proxy.ts rewrites requests that send
 * `Accept: text/markdown` here; the original URL stays the same for the client.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path?: string[] }> },
) {
  const { path = [] } = await params
  const { status, body } = await renderMarkdown(`/${path.join('/')}`)
  return new Response(body, {
    status,
    headers: {
      'Content-Type': MARKDOWN_CONTENT_TYPE,
      Vary: 'Accept',
      'Cache-Control':
        status === 200
          ? 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
          : 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
