import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { TrustPage } from '@/lib/content/pages'
import { SectionHeader } from './retro/SectionHeader'
import { RetroWindow } from './retro/RetroWindow'
import { Reveal } from './anim/Reveal'
import { formatDate } from '@/lib/utils'

const bars = ['bg-pink', 'bg-lime', 'bg-cyan', 'bg-sun']

/** Shared layout for About / Contact / Privacy. All copy is server-rendered. */
export function TrustPageView({
  page,
  index,
}: {
  page: TrustPage
  index: string
}) {
  return (
    <article className="mx-auto max-w-3xl">
      <SectionHeader as="h1" index={index} title={page.title} />
      <Reveal>
        <p className="text-ink/80 text-base leading-relaxed md:text-lg">
          {page.intro}
        </p>
        {page.updated && (
          <p className="text-ink/50 mt-2 font-mono text-xs">
            last updated:{' '}
            <time dateTime={page.updated}>{formatDate(page.updated)}</time>
          </p>
        )}
      </Reveal>

      <div className="mt-10 grid gap-6">
        {page.sections.map((section, i) => (
          <Reveal key={section.heading} delay={0.05 * i}>
            <RetroWindow
              title={`${section.heading.toLowerCase().replace(/\s+/g, '_')}.txt`}
              bar={bars[i % bars.length]}
              bodyClassName="p-5 md:p-6"
            >
              <h2 className="font-display text-2xl font-extrabold tracking-tight uppercase">
                {section.heading}
              </h2>
              {section.paragraphs?.map((p) => (
                <p
                  key={p.slice(0, 32)}
                  className="text-ink/75 mt-3 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {section.links && (
                <ul className="mt-4 flex flex-col gap-2">
                  {section.links.map((l) => {
                    const external = !l.href.startsWith('/')
                    return (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          {...(external && l.href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="group border-ink hover:bg-sun inline-flex flex-wrap items-center gap-2 rounded-lg border-2 px-3 py-1.5 font-mono text-sm font-bold transition-colors"
                        >
                          {l.label}
                          {l.note && (
                            <span className="text-ink/60 font-normal">
                              {l.note}
                            </span>
                          )}
                          <ArrowUpRight
                            size={14}
                            className="transition-transform group-hover:rotate-45"
                          />
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </RetroWindow>
          </Reveal>
        ))}
      </div>
    </article>
  )
}
