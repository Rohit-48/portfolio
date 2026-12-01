'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowUpRight, Hammer, Star } from 'lucide-react'
import type { Project } from '@/types/project'
import { gsap, useGSAP } from '@/lib/gsap'
import { RetroWindow } from '../retro/RetroWindow'
import { cn } from '@/lib/utils'

const tones = [
  'bg-pink',
  'bg-lime',
  'bg-cyan',
  'bg-sun',
  'bg-lilac',
  'bg-orange',
]

/**
 * Compact "file explorer" list of projects for the home page. Each row opens
 * the detail modal. On desktop pointers a screenshot preview trails the cursor.
 */
export function ProjectList({
  projects,
  onSelect,
}: {
  projects: Project[]
  onSelect: (project: Project) => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<Project | null>(null)

  useGSAP(
    (_ctx, contextSafe) => {
      const el = preview.current
      const list = root.current
      if (!el || !list) return
      const mm = gsap.matchMedia()

      mm.add(
        '(pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 })
          const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
          const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
          const rTo = gsap.quickTo(el, 'rotate', {
            duration: 0.6,
            ease: 'power3',
          })
          let lastX = 0

          const onMove = contextSafe!((e: PointerEvent) => {
            xTo(e.clientX + 150)
            yTo(e.clientY)
            // tilt toward the direction of travel
            rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6))
            lastX = e.clientX
          })
          const onEnter = contextSafe!((e: PointerEvent) => {
            gsap.set(el, { x: e.clientX + 150, y: e.clientY })
            lastX = e.clientX
            gsap.to(el, {
              scale: 1,
              autoAlpha: 1,
              duration: 0.4,
              ease: 'back.out(2)',
            })
          })
          const onLeave = contextSafe!(() => {
            gsap.to(el, {
              scale: 0,
              autoAlpha: 0,
              duration: 0.25,
              ease: 'power2.in',
            })
          })

          list.addEventListener('pointermove', onMove)
          list.addEventListener('pointerenter', onEnter)
          list.addEventListener('pointerleave', onLeave)
          return () => {
            list.removeEventListener('pointermove', onMove)
            list.removeEventListener('pointerenter', onEnter)
            list.removeEventListener('pointerleave', onLeave)
          }
        },
      )
    },
    { scope: root },
  )

  return (
    <>
      <RetroWindow
        title={`~/projects — ${projects.length} items`}
        bar="bg-pink"
        bodyClassName="p-0"
      >
        {/* column header, desktop only */}
        <div className="border-ink/15 text-ink/50 font-pixel hidden grid-cols-[2.5rem_minmax(0,1fr)_15rem_3rem_1.5rem] gap-4 border-b-2 px-4 py-2 text-[10px] uppercase md:grid">
          <span>#</span>
          <span>name</span>
          <span>stack</span>
          <span>year</span>
          <span />
        </div>

        <div ref={root}>
          <ul className="divide-ink/15 divide-y-2">
            {projects.map((project, i) => (
              <li key={project.slug}>
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  onPointerEnter={() => setActive(project)}
                  onFocus={() => setActive(project)}
                  aria-label={`Open details for ${project.title}`}
                  className="group hover:bg-cream focus-visible:bg-cream grid w-full grid-cols-[4rem_minmax(0,1fr)_1.25rem] items-center gap-3 px-3 py-3 text-left transition-colors outline-none sm:px-4 md:grid-cols-[2.5rem_minmax(0,1fr)_15rem_3rem_1.5rem] md:gap-4"
                >
                  {/* thumbnail on phones */}
                  <span className="border-ink bg-lilac relative block h-12 w-16 overflow-hidden rounded-md border-2 md:hidden">
                    <Image
                      src={project.imageUrl.trim()}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                  {/* index tile on desktop */}
                  <span
                    className={cn(
                      'border-ink font-pixel hidden h-10 w-10 place-items-center rounded-md border-2 text-xs transition-transform duration-300 group-hover:-rotate-12 md:grid',
                      tones[i % tones.length],
                    )}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="min-w-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="font-display truncate text-lg leading-tight font-extrabold tracking-tight uppercase transition-transform duration-300 group-hover:translate-x-1 md:text-2xl">
                        {project.title}
                      </span>
                      {project.pinned != null && (
                        <span className="border-ink bg-sun inline-flex shrink-0 items-center gap-1 rounded-full border-2 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                          <Star size={9} className="fill-ink" /> top
                        </span>
                      )}
                      {project.status === 'wip' && (
                        <span className="border-ink bg-paper inline-flex shrink-0 items-center gap-1 rounded-full border-2 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                          <Hammer size={9} className="hammer-swing" /> wip
                        </span>
                      )}
                    </span>
                    <span className="text-ink/60 mt-0.5 line-clamp-1 text-xs md:text-sm">
                      {project.description}
                    </span>
                  </span>

                  <span className="hidden flex-wrap gap-1 md:flex">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="border-ink/30 rounded-full border-2 px-2 py-0.5 font-mono text-[10px] font-bold"
                      >
                        {tech}
                      </span>
                    ))}
                  </span>

                  <span className="text-ink/50 hidden font-mono text-xs font-bold md:block">
                    {project.year}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-ink/40 group-hover:text-ink justify-self-end transition-transform duration-300 group-hover:rotate-45"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </RetroWindow>

      {/* cursor-following preview (desktop pointer only) */}
      <div
        ref={preview}
        aria-hidden="true"
        className="border-ink bg-paper shadow-hard-lg pointer-events-none invisible fixed top-0 left-0 z-40 hidden w-64 rounded-lg border-[3px] p-1.5 md:block"
      >
        <div className="border-ink bg-lilac relative aspect-[16/10] overflow-hidden rounded-sm border-2">
          {active && (
            <Image
              key={active.slug}
              src={active.imageUrl.trim()}
              alt=""
              fill
              sizes="256px"
              className="object-cover"
            />
          )}
        </div>
      </div>
    </>
  )
}
