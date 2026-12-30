'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap'
import type { GalleryShot } from '@/data/stream'
import { cn } from '@/lib/utils'

type ArtCarouselProps = {
  shots: GalleryShot[]
  /** ms between auto-advances; 0 turns autoplay off */
  interval?: number
}

const FRAME_TONES = [
  'bg-pink',
  'bg-cyan',
  'bg-sun',
  'bg-lime',
  'bg-lilac',
  'bg-mint',
  'bg-orange',
]

/** shortest signed distance from `active` to `i` on a ring of `n` */
function ringOffset(i: number, active: number, n: number) {
  let d = (i - active) % n
  if (d > n / 2) d -= n
  if (d < -n / 2) d += n
  return d
}

/**
 * Coverflow-style card fan. Every card sits on top of the others in one
 * stage; GSAP moves each to its slot (x, tilt, scale, depth) whenever the
 * active index changes. Drag/swipe, arrow keys, dots and autoplay all just
 * set the index.
 */
export function ArtCarousel({ shots, interval = 4500 }: ArtCarouselProps) {
  const n = shots.length
  const root = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLLIElement | null)[]>([])
  const prevOffsets = useRef<number[] | null>(null)
  const drag = useRef<{ x: number; id: number } | null>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const go = useCallback(
    (step: number) => setActive((a) => (((a + step) % n) + n) % n),
    [n],
  )

  useGSAP(
    () => {
      const el = root.current
      if (!el) return
      const width = cards.current[0]?.offsetWidth ?? 280
      const spacing = width * 0.62
      const reduced = !window.matchMedia(MOTION_OK).matches

      const offsets = shots.map((_, i) => ringOffset(i, active, n))
      offsets.forEach((d, i) => {
        const card = cards.current[i]
        if (!card) return
        const abs = Math.abs(d)
        const vars = {
          x: d * spacing,
          y: abs * 14,
          rotation: d * 7,
          scale: 1 - Math.min(abs, 3) * 0.13,
          zIndex: 20 - abs,
          autoAlpha: abs > 2 ? 0 : 1,
          filter: `brightness(${1 - Math.min(abs, 2) * 0.18})`,
        }
        const before = prevOffsets.current?.[i]
        // first paint, reduced motion, or a card wrapping round the back of
        // the ring: snap instead of swooping across the stage.
        const snap = before === undefined || reduced || Math.abs(before - d) > 2
        if (snap) gsap.set(card, vars)
        else gsap.to(card, { ...vars, duration: 0.75, ease: 'back.out(1.4)' })
      })
      prevOffsets.current = offsets

      if (!reduced) {
        const img = cards.current[active]?.querySelector('img')
        if (img)
          gsap.fromTo(
            img,
            { scale: 1.12 },
            { scale: 1, duration: 1.1, ease: 'power2.out' },
          )
      }
    },
    { scope: root, dependencies: [active, n] },
  )

  // autoplay, paused on hover/focus and for reduced motion
  useEffect(() => {
    if (!interval || paused) return
    if (!window.matchMedia(MOTION_OK).matches) return
    const t = window.setInterval(() => {
      if (document.visibilityState === 'visible') go(1)
    }, interval)
    return () => window.clearInterval(t)
  }, [interval, paused, go])

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, id: e.pointerId }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const start = drag.current
    drag.current = null
    if (!start || start.id !== e.pointerId) return
    const dx = e.clientX - start.x
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
  }

  const current = shots[active]

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="Art gallery"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          go(1)
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          go(-1)
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="focus-visible:outline-ink rounded-lg outline-offset-4 focus-visible:outline-2"
    >
      <ul
        className="relative h-[360px] touch-pan-y overflow-hidden select-none md:h-[440px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        {shots.map((shot, i) => {
          const offset = ringOffset(i, active, n)
          return (
            <li
              key={shot.src}
              ref={(el) => {
                cards.current[i] = el
              }}
              aria-hidden={offset !== 0}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              // starts hidden off the centre so SSR doesn't flash a pile of cards
              style={{ visibility: i === 0 ? 'visible' : 'hidden' }}
              className="absolute top-4 left-1/2 -ml-[120px] w-[240px] md:-ml-[150px] md:w-[300px]"
            >
              <button
                type="button"
                tabIndex={-1}
                onClick={() => offset !== 0 && go(offset)}
                data-sound-hover="pop"
                className={cn(
                  'border-ink shadow-hard block w-full overflow-hidden rounded-xl border-[3px] p-2 text-left',
                  FRAME_TONES[i % FRAME_TONES.length],
                  offset === 0
                    ? 'cursor-grab active:cursor-grabbing'
                    : 'cursor-pointer',
                )}
              >
                <span className="border-ink relative block aspect-[4/5] overflow-hidden rounded-lg border-[3px]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    draggable={false}
                    sizes="(min-width: 768px) 300px, 240px"
                    className="object-cover"
                    priority={i === 0}
                  />
                </span>
                <span className="font-pixel mt-2 block truncate px-1 text-[10px] uppercase">
                  {String(i + 1).padStart(2, '0')} · {shot.caption}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous picture"
          data-sound-hover="pop"
          className="border-ink bg-paper shadow-hard-sm hover:bg-sun font-pixel rounded-md border-[3px] px-3 py-1.5 text-xs transition-transform active:translate-y-0.5"
        >
          ◀ prev
        </button>

        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="Choose a picture"
        >
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show picture ${i + 1}: ${shot.caption}`}
              aria-current={i === active}
              className={cn(
                'border-ink h-3 rounded-full border-2 transition-all duration-300',
                i === active ? 'bg-hotpink w-7' : 'bg-paper hover:bg-lilac w-3',
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next picture"
          data-sound-hover="pop"
          className="border-ink bg-paper shadow-hard-sm hover:bg-sun font-pixel rounded-md border-[3px] px-3 py-1.5 text-xs transition-transform active:translate-y-0.5"
        >
          next ▶
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Picture {active + 1} of {n}: {current.alt}
      </p>
    </div>
  )
}
