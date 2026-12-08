export type YouTubeVideo = {
  id: string
  title: string
  published: string
  views: number | null
  url: string
  thumbnail: string
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")

/** Parse the public channel Atom feed (youtube.com/feeds/videos.xml). */
export function parseYouTubeFeed(xml: string, limit = 6): YouTubeVideo[] {
  const entries = xml.split('<entry>').slice(1)
  const videos: YouTubeVideo[] = []
  for (const entry of entries) {
    const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]
    const title = entry.match(/<title>([^<]*)<\/title>/)?.[1]
    if (!id || title === undefined) continue
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? ''
    const views = entry.match(/<media:statistics views="(\d+)"/)?.[1]
    videos.push({
      id,
      title: decode(title),
      published,
      views: views ? Number(views) : null,
      url: `https://www.youtube.com/watch?v=${id}`,
      thumbnail: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
    })
    if (videos.length >= limit) break
  }
  return videos
}

/** Latest uploads, cached for an hour. Returns [] if YouTube is unreachable. */
export async function getLatestVideos(
  channelId: string,
  limit = 6,
): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: 3600 } },
    )
    if (!res.ok) {
      console.error('YouTube feed failed', res.status)
      return []
    }
    return parseYouTubeFeed(await res.text(), limit)
  } catch (err) {
    console.error('YouTube feed error', err)
    return []
  }
}
