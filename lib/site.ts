import { profile } from '@/data/profile'

/** Single source of truth for site identity, used by metadata, JSON-LD, llms.txt and Markdown. */
export const SITE = {
  url: 'https://rohitvince.in',
  name: "Rohit's Portfolio",
  alternateName: 'rohitvince',
  person: profile.name,
  jobTitle: 'Web Engineer',
  title: 'Rohit | Web Engineer & Developer',
  description:
    'Rohit is a web engineer and CS student in India building full-stack web apps, UI component libraries and developer tools with React, Next.js, TypeScript and Rust.',
  email: profile.email,
  bookingUrl: 'https://cal.com/rohitvince0',
  region: 'Maharashtra',
  country: 'IN',
  countryName: 'India',
  /** Product terms. Each also appears in visible page copy. */
  knowsAbout: [
    'Web Development',
    'React',
    'Next.js',
    'TypeScript',
    'Rust',
    'UI Component Libraries',
    'Developer Tools',
  ],
  sameAs: [
    'https://github.com/Rohit-48',
    'https://codeberg.org/giyucode',
    'https://x.com/rohitcpp',
    'https://linkedin.com/in/rohit48',
    'https://gitlab.com/giyucode',
  ],
} as const

export const absoluteUrl = (path = '/') =>
  path === '/'
    ? SITE.url
    : `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`
