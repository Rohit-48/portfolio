import { homeReadme } from '@/lib/content/home'
import { RetroWindow } from '../retro/RetroWindow'
import { Reveal } from '../anim/Reveal'

/** Plain-text intro: what Rohit does, in a "readme.md" window. */
export function Readme() {
  return (
    <section aria-labelledby="readme-heading" className="mt-16 md:mt-28">
      <Reveal y={40} rotate={1}>
        <RetroWindow
          title="readme.md"
          bar="bg-lilac"
          bodyClassName="grid gap-6 p-5 sm:p-6 md:grid-cols-[1.4fr_1fr] md:p-8"
        >
          <div>
            <h2
              id="readme-heading"
              className="font-display text-3xl leading-none font-extrabold tracking-tight uppercase md:text-4xl"
            >
              About me
            </h2>
            {homeReadme.paragraphs.map((p) => (
              <p
                key={p.slice(0, 24)}
                className="text-ink/75 mt-4 text-sm leading-relaxed md:text-base"
              >
                {p}
              </p>
            ))}
          </div>
          <dl className="border-ink/20 grid content-start gap-3 border-t-2 border-dashed pt-5 md:border-t-0 md:border-l-2 md:pt-0 md:pl-6">
            {homeReadme.facts.map((f) => (
              <div key={f.label}>
                <dt className="font-pixel text-ink/50 text-[10px] uppercase">
                  {f.label}
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-bold">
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
