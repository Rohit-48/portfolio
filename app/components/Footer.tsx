import Link from 'next/link'
import { Marquee } from './anim/Marquee'

const links = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/llms.txt', label: 'llms.txt' },
]

const words = [
  'build cool stuff',
  'ship it',
  'stay curious',
  'rust & react',
  'touch grass',
  'open to work',
  'nix btw',
]

export function Footer() {
  return (
    <footer className="border-ink bg-ink text-cream mt-16 border-t-[3px]">
      <Marquee
        className="border-ink bg-sun text-ink border-b-[3px] py-3"
        speed={50}
      >
        {words.map((w) => (
          <span
            key={w}
            className="font-display flex items-center gap-6 px-6 text-2xl font-extrabold tracking-tight uppercase md:text-3xl"
          >
            {w}
            <span className="text-hotpink">✦</span>
          </span>
        ))}
      </Marquee>
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 font-mono text-xs md:flex-row">
        <p>
          © {new Date().getFullYear()} Rohit — handcrafted with{' '}
          <span className="text-pink">♥</span> + GSAP
        </p>
        <nav aria-label="Site">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  prefetch={l.href.endsWith('.txt') ? false : undefined}
                  className="hover:text-sun underline-offset-4 hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="font-pixel text-lime text-[11px]">
          → thanks for scrolling this far
        </p>
      </div>
    </footer>
  )
}
