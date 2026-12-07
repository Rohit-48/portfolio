import { Fragment, type ReactNode } from 'react'
import { homeReadme } from '@/lib/content/home'
import { RetroWindow } from '../retro/RetroWindow'
import { Sticker } from '../retro/Sticker'
import { Reveal } from '../anim/Reveal'
import { cn } from '@/lib/utils'

/** Words that get a highlighter-marker swipe, with their colour. */
const marks: [string, string][] = [
  ['web engineer', 'bg-sun'],
  ['React, Next.js and TypeScript', 'bg-cyan'],
  ['Rust', 'bg-orange'],
  ['yeet/ui', 'bg-pink'],
  ['Kanso UI', 'bg-lime'],
  ['Jujutsu Chronicle', 'bg-lilac'],
  ['DevHub', 'bg-mint'],
  ['open to work', 'bg-lime'],
]

function highlight(text: string): ReactNode[] {
  const pattern = new RegExp(
    // whole words only, so "web engineer" doesn't mark "web engineering"
    `(?<!\\w)(${marks.map(([w]) => w.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|')})(?!\\w)`,
  )
  return text.split(pattern).map((part, i) => {
    const tone = marks.find(([w]) => w === part)?.[1]
    if (!tone) return <Fragment key={i}>{part}</Fragment>
    return (
      <mark
        key={i}
        className={cn(
          'text-ink rounded-[3px] box-decoration-clone px-1 font-semibold',
          tone,
        )}
      >
        {part}
      </mark>
    )
  })
}

const factStyles = [
  'bg-sun -rotate-2',
  'bg-pink rotate-1',
  'bg-cyan -rotate-1',
  'bg-lime rotate-2',
]

/** Plain-text intro: what Rohit does, in a "readme.md" window. */
export function Readme() {
  return (
    <section aria-labelledby="readme-heading" className="mt-16 md:mt-28">
      <Reveal y={40} rotate={1}>
        <RetroWindow
          title="readme.md"
          bar="bg-lilac"
          bodyClassName="grid gap-8 p-5 sm:p-6 md:grid-cols-[1.4fr_1fr] md:p-8"
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="readme-heading"
                className="font-display text-4xl leading-none font-extrabold tracking-tight uppercase md:text-5xl"
              >
                About{' '}
                <span
                  data-sound-hover="boing"
                  className="border-ink bg-pink shadow-hard-sm inline-block -rotate-3 rounded-lg border-[3px] px-2 transition-transform duration-300 hover:rotate-3"
                >
                  me
                </span>
              </h2>
              <Sticker tone="bg-sun" className="rotate-6">
                hi there ✦
              </Sticker>
            </div>
            {homeReadme.paragraphs.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="text-ink/80 mt-5 text-sm leading-loose md:text-base"
              >
                {highlight(p)}
              </p>
            ))}
          </div>

          <dl className="grid content-start gap-4 sm:grid-cols-2 md:grid-cols-1">
            {homeReadme.facts.map((f, i) => (
              <div
                key={f.label}
                data-sound-hover="pop"
                className={cn(
                  'border-ink shadow-hard-sm hover:shadow-hard rounded-xl border-[3px] px-4 py-3 transition-transform duration-300 hover:scale-105 hover:rotate-0',
                  factStyles[i % factStyles.length],
                )}
              >
                <dt className="font-pixel text-ink/70 text-[10px] uppercase">
                  {f.label}
                </dt>
                <dd className="font-display mt-1 text-base leading-tight font-bold md:text-lg">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </RetroWindow>
      </Reveal>
    </section>
  )
}
