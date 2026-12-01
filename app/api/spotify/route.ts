import { SeverityNumber } from '@opentelemetry/api-logs'
import { after, NextResponse } from 'next/server'
import { loggerProvider, posthogLogger } from '@/instrumentation'
import { getNowPlaying, getRecentlyPlayed } from '@/lib/spotify'

export const revalidate = 30

function flushPostHogLogs() {
  if (!loggerProvider) return

  after(async () => {
    await loggerProvider.forceFlush().catch(() => {})
  })
}

export async function GET() {
  try {
    const nowPlaying = await getNowPlaying()

    if (nowPlaying.isPlaying) {
      posthogLogger?.emit({
        body: 'Spotify playback response prepared',
        severityNumber: SeverityNumber.INFO,
        attributes: { endpoint: '/api/spotify', playback_state: 'playing' },
      })
      flushPostHogLogs()
      return NextResponse.json(nowPlaying)
    }

    // If not playing, get last played track
    const recentlyPlayed = await getRecentlyPlayed()

    if (recentlyPlayed) {
      posthogLogger?.emit({
        body: 'Spotify playback response prepared',
        severityNumber: SeverityNumber.INFO,
        attributes: { endpoint: '/api/spotify', playback_state: 'recently_played' },
      })
      flushPostHogLogs()
      return NextResponse.json({
        ...recentlyPlayed,
        isPlaying: false,
      })
    }

    posthogLogger?.emit({
      body: 'Spotify playback response prepared',
      severityNumber: SeverityNumber.INFO,
      attributes: { endpoint: '/api/spotify', playback_state: 'idle' },
    })
    flushPostHogLogs()
    return NextResponse.json({ isPlaying: false })
  } catch (error) {
    console.error('Spotify API error:', error)
    posthogLogger?.emit({
      body: 'Spotify playback request failed',
      severityNumber: SeverityNumber.ERROR,
      attributes: { endpoint: '/api/spotify' },
    })
    flushPostHogLogs()
    return NextResponse.json({ isPlaying: false }, { status: 500 })
  }
}
