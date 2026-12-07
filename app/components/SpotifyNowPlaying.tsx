'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap'
import { RetroWindow } from './retro/RetroWindow'
import Image from 'next/image'
import { SiSpotify } from 'react-icons/si'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SpotifyData {
  isPlaying: boolean
  title?: string
  artist?: string
  album?: string
  albumImageUrl?: string
  songUrl?: string
  progress_ms?: number
  duration_ms?: number
}

// Format milliseconds to mm:ss
const formatTime = (ms: number) => {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

const barColors = ['bg-pink', 'bg-lime', 'bg-cyan', 'bg-sun', 'bg-lilac']

function SoundBars({ seed, colorful }: { seed: number; colorful?: boolean }) {
  const heights = useMemo(() => {
    const baseSeed = seed || 1
    return Array.from({ length: 5 }, (_, index) => {
      const value = Math.sin(baseSeed * (index + 1) * 999) * 10000
      return 40 + (Math.abs(Math.floor(value)) % 60)
    })
  }, [seed])

  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            'animate-soundwave w-[3px] rounded-full',
            colorful ? barColors[i] : 'bg-ink',
          )}
          style={{ height: `${h}%`, animationDelay: `${i * 120}ms` }}
        />
      ))}
    </span>
  )
}

const notes = [
  {
    char: '♪',
    className: 'text-hotpink left-1 top-6',
    delay: '0s',
    drift: '-14px',
  },
  {
    char: '♫',
    className: 'text-blue left-8 -top-1',
    delay: '0.9s',
    drift: '10px',
  },
  {
    char: '♪',
    className: 'text-orange left-16 top-3',
    delay: '1.8s',
    drift: '18px',
  },
]

/** Record + tonearm. The record spins and the arm drops on while playing. */
function Turntable({
  data,
  isPlaying,
  discRef,
}: {
  data: SpotifyData | null
  isPlaying: boolean
  discRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div className="relative h-32 w-32 shrink-0 sm:h-36 sm:w-36">
      {/* floating notes */}
      {isPlaying &&
        notes.map((n, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={cn(
              'note-float pointer-events-none absolute z-10 text-xl font-bold opacity-0',
              n.className,
            )}
            style={
              {
                animationDelay: n.delay,
                '--drift': n.drift,
              } as React.CSSProperties
            }
          >
            {n.char}
          </span>
        ))}

      {/* record */}
      <div
        ref={discRef}
        className="border-ink shadow-hard relative h-full w-full rounded-full border-[3px] bg-[repeating-radial-gradient(circle,#141414_0_2px,#2b2b2b_2px_4px)]"
      >
        {/* shine */}
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,transparent_0deg,rgb(255_255_255/0.14)_40deg,transparent_80deg,transparent_180deg,rgb(255_255_255/0.1)_220deg,transparent_260deg)]" />
        {/* center label: album art */}
        <span className="border-ink bg-pink absolute top-1/2 left-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2">
          {data?.albumImageUrl ? (
            <Image
              src={data.albumImageUrl}
              alt={data.album || 'Album art'}
              fill
              sizes="80px"
              className="object-cover"
            />
          ) : (
            <span className="grid h-full w-full place-items-center">
              <SiSpotify className="text-ink h-6 w-6" />
            </span>
          )}
        </span>
      </div>
      {/* spindle */}
      <span className="border-ink bg-cream absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" />

      {/* tonearm: pivot at top-right, swings onto the record while playing */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute -top-2 -right-3 h-24 w-6 origin-[50%_10px] transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:h-28',
          isPlaying ? 'rotate-[28deg]' : 'rotate-[-6deg]',
        )}
      >
        <span className="border-ink bg-sun absolute top-0 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-[3px]" />
        <span className="bg-ink absolute top-4 left-1/2 h-[calc(100%-1.75rem)] w-1.5 -translate-x-1/2 rounded-full" />
        <span className="border-ink bg-hotpink absolute bottom-0 left-1/2 h-4 w-3 -translate-x-1/2 rounded-sm border-2" />
      </span>
    </div>
  )
}

export default function SpotifyNowPlaying() {
  const [data, setData] = useState<SpotifyData | null>(null)
  const [hasFetched, setHasFetched] = useState(false)
  const [currentProgress, setCurrentProgress] = useState(0)
  const lastFetchTime = useRef<number>(0)
  const discRef = useRef<HTMLDivElement>(null)

  const fetchNowPlaying = useCallback(async () => {
    try {
      const res = await fetch('/api/spotify')
      const json: SpotifyData = await res.json()
      setData(json)
      lastFetchTime.current = Date.now()
      setCurrentProgress(json.progress_ms ?? 0)
    } catch (error) {
      console.error('Failed to fetch Spotify data:', error)
    } finally {
      setHasFetched(true)
    }
  }, [])

  // poll every 10s, but skip while the tab is hidden
  useEffect(() => {
    fetchNowPlaying()
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') fetchNowPlaying()
    }, 10000)
    return () => clearInterval(interval)
  }, [fetchNowPlaying])

  // interpolate progress between polls (4 updates/sec is plenty for mm:ss)
  useEffect(() => {
    if (!data?.isPlaying || data.progress_ms == null || !data.duration_ms)
      return
    const { progress_ms, duration_ms } = data
    const id = setInterval(() => {
      const elapsed = Date.now() - lastFetchTime.current
      setCurrentProgress(Math.min(progress_ms + elapsed, duration_ms))
    }, 250)
    return () => clearInterval(id)
  }, [data])

  // the record spins while playing
  const isPlaying = !!data?.isPlaying
  useGSAP(
    () => {
      if (!isPlaying || !discRef.current) return
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.to(discRef.current, {
          rotate: 360,
          duration: 4,
          ease: 'none',
          repeat: -1,
        })
      })
    },
    { dependencies: [isPlaying, data?.albumImageUrl] },
  )

  if (!hasFetched) {
    return (
      <RetroWindow
        title="now_playing.mp3"
        bar="bg-mint"
        className="h-full"
        bodyClassName="p-5 md:p-6"
      >
        <div className="flex items-center gap-5">
          <span className="border-ink h-32 w-32 animate-pulse rounded-full border-[3px] bg-[repeating-radial-gradient(circle,#141414_0_2px,#2b2b2b_2px_4px)]" />
          <div className="flex flex-1 flex-col gap-2">
            <div className="bg-ink/10 h-5 w-36 animate-pulse rounded" />
            <div className="bg-ink/5 h-4 w-24 animate-pulse rounded" />
          </div>
        </div>
      </RetroWindow>
    )
  }

  const seed = (data?.title?.length ?? 1) * 31 + (data?.artist?.length ?? 1)
  const pct =
    isPlaying && data?.duration_ms
      ? Math.min((currentProgress / data.duration_ms) * 100, 100)
      : 0

  const card = (
    <RetroWindow
      title="now_playing.mp3"
      bar="bg-mint"
      className="group hover:shadow-hard-lg h-full transition-all duration-300 hover:-rotate-1"
      bodyClassName="flex flex-col p-5 md:p-6"
      actions={
        <span className="flex items-center gap-2">
          {isPlaying && <SoundBars seed={seed} />}
          <SiSpotify className="h-4 w-4" />
        </span>
      }
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            'border-ink shadow-hard-sm inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 font-mono text-[11px] font-bold tracking-wide uppercase',
            isPlaying ? 'bg-ink text-cream -rotate-2' : 'bg-paper rotate-1',
          )}
        >
          {isPlaying ? (
            <>
              <SoundBars seed={seed} colorful /> on air
            </>
          ) : (
            <>
              <span className="bg-ink/30 h-2 w-2 rounded-full" /> last spun
            </>
          )}
        </span>
        <span className="border-ink/40 font-pixel text-ink/60 rotate-3 rounded-md border-2 border-dashed px-1.5 py-0.5 text-[10px] uppercase">
          side a
        </span>
      </div>

      <div className="mt-6 flex flex-1 items-center gap-6">
        <Turntable data={data} isPlaying={isPlaying} discRef={discRef} />

        <div className="min-w-0 flex-1">
          <p className="font-display line-clamp-2 text-2xl leading-[1.05] font-extrabold uppercase md:text-3xl">
            {data?.title ?? 'Nothing playing'}
          </p>
          <p className="mt-2">
            <span className="bg-pink border-ink rounded-md border-2 [box-decoration-break:clone] px-1.5 py-0.5 text-sm leading-7 font-bold">
              {data?.artist ?? 'Spotify is offline'}
            </span>
          </p>
          {data?.album && (
            <p className="mt-2.5">
              <span className="border-ink bg-lilac font-pixel inline-block max-w-full -rotate-2 truncate rounded border-2 px-1.5 py-0.5 align-middle text-[10px] uppercase">
                💿 {data.album}
              </span>
            </p>
          )}
        </div>
      </div>

      {isPlaying && data?.duration_ms ? (
        <div className="mt-6">
          <div className="border-ink bg-cream relative h-4 rounded-full border-2">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[repeating-linear-gradient(-45deg,#1ED760_0_6px,#7af0c4_6px_12px)] transition-[width] duration-300 ease-linear"
              style={{ width: `${pct}%` }}
            />
            {/* knob */}
            <span
              className="border-ink bg-sun shadow-hard-sm absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] transition-[left] duration-300 ease-linear group-hover:scale-110"
              style={{ left: `${pct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] font-bold">
            <span className="border-ink bg-paper rounded-full border-2 px-2 tabular-nums">
              {formatTime(currentProgress)}
            </span>
            <span className="text-ink/60 inline-flex items-center gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              open in spotify <ArrowUpRight size={12} />
            </span>
            <span className="border-ink bg-paper rounded-full border-2 px-2 tabular-nums">
              {formatTime(data.duration_ms)}
            </span>
          </div>
        </div>
      ) : (
        data?.songUrl && (
          <p className="text-ink/60 mt-6 inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase">
            play it on spotify <ArrowUpRight size={12} />
          </p>
        )
      )}
    </RetroWindow>
  )

  if (data?.songUrl) {
    return (
      <a
        href={data.songUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${data.title} by ${data.artist} on Spotify`}
        className="block h-full"
      >
        {card}
      </a>
    )
  }

  return card
}
