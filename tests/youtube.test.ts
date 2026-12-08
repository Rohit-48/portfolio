import { describe, expect, test } from 'bun:test'
import { parseYouTubeFeed } from '@/lib/youtube'

const entry = (id: string, title: string, views?: number) => `
  <entry>
    <id>yt:video:${id}</id>
    <yt:videoId>${id}</yt:videoId>
    <title>${title}</title>
    <published>2026-12-06T08:26:54+00:00</published>
    <media:group>
      <media:title>${title}</media:title>
      ${views === undefined ? '' : `<media:community><media:statistics views="${views}"/></media:community>`}
    </media:group>
  </entry>`

const feed = (...entries: string[]) =>
  `<?xml version="1.0"?><feed><title>rohitbruddha</title>${entries.join('')}</feed>`

describe('parseYouTubeFeed', () => {
  test('reads id, title, date, views and builds links', () => {
    const [v] = parseYouTubeFeed(feed(entry('abc123', 'Fortnite Highlights #1', 3)))
    expect(v).toEqual({
      id: 'abc123',
      title: 'Fortnite Highlights #1',
      published: '2026-12-06T08:26:54+00:00',
      views: 3,
      url: 'https://www.youtube.com/watch?v=abc123',
      thumbnail: 'https://i.ytimg.com/vi/abc123/mqdefault.jpg',
    })
  })

  test('ignores the channel title and decodes entities', () => {
    const videos = parseYouTubeFeed(feed(entry('x', 'Info, Trips &amp; Picks')))
    expect(videos).toHaveLength(1)
    expect(videos[0].title).toBe('Info, Trips & Picks')
    expect(videos[0].views).toBeNull()
  })

  test('respects the limit', () => {
    const many = Array.from({ length: 10 }, (_, i) => entry(`v${i}`, `Clip ${i}`))
    expect(parseYouTubeFeed(feed(...many), 4).map((v) => v.id)).toEqual([
      'v0',
      'v1',
      'v2',
      'v3',
    ])
  })

  test('returns [] for garbage', () => {
    expect(parseYouTubeFeed('not xml')).toEqual([])
  })
})
