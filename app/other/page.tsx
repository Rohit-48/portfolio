import type { Metadata } from 'next'
import Gallery from '../components/Gallery'
import { RetroWindow } from '../components/retro/RetroWindow'
import { otherImages } from '@/data/other'
import { getUploadedGallery } from '@/lib/gallery'

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    "Screenshots of Rohit's desktop setup, Neovim config, terminal and other things worth pinning to the board.",
  alternates: { canonical: '/other' },
}

export default async function Other() {
  const uploads = await getUploadedGallery()
  const items = [...otherImages, ...uploads].map(
    ({ src, alt, title, description, category, span }) => ({
      src,
      alt,
      title,
      description,
      category,
      span,
    }),
  )

  return (
    <>
      <Gallery items={items} />
      <section
        aria-labelledby="captions-heading"
        className="mx-auto w-full max-w-5xl pb-12"
      >
        <RetroWindow
          title="captions.txt"
          bar="bg-sun"
          bodyClassName="p-5 md:p-6"
        >
          <h2
            id="captions-heading"
            className="font-display text-2xl font-extrabold tracking-tight uppercase"
          >
            What&apos;s on the board
          </h2>
          <p className="text-ink/75 mt-3 text-sm leading-relaxed md:text-base">
            A corkboard of the tools I live in every day. My machine runs NixOS,
            so the whole setup is declared in config files and rebuilds the same
            way every time. Most of my coding happens in a terminal: Neovim for
            editing and small command-line tools for everything else. Click any
            photo above to see it full size.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {items.map((item) => (
              <li key={item.src} className="border-ink/20 border-l-4 pl-3">
                <h3 className="font-mono text-sm font-bold">
                  {item.title}{' '}
                  <span className="text-ink/50 font-normal">
                    · {item.category}
                  </span>
                </h3>
                <p className="text-ink/70 text-sm">{item.description}</p>
              </li>
            ))}
          </ul>
        </RetroWindow>
      </section>
    </>
  )
}
