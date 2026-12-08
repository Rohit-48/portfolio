import { SITE } from '@/lib/site'
import { social } from '@/data/social'

/**
 * Copy for the trust pages (About, Contact, Privacy). Rendered as HTML by the
 * app/ pages and as Markdown for agents, so both always say the same thing.
 */
export type PageLink = { label: string; href: string; note?: string }
export type PageSection = {
  heading: string
  paragraphs?: string[]
  links?: PageLink[]
}
export type TrustPage = {
  slug: 'about' | 'contact' | 'privacy'
  title: string
  description: string
  intro: string
  sections: PageSection[]
  updated?: string
}

const otherLinks: PageLink[] = social
  .filter((s) => s.href.startsWith('http') && s.label !== 'Book a Call')
  .map((s) => ({ label: s.label, href: s.href, note: s.tag }))

export const aboutPage: TrustPage = {
  slug: 'about',
  title: 'About',
  description:
    'Who Rohit is, what Rohit builds, and the tools behind it: a web engineer and CS student in India.',
  intro:
    "Hi, I'm Rohit, a web engineer and computer science student based in India. I build full-stack web apps, UI component libraries and small developer tools, and I care a lot about clean code, fast interfaces and good developer experience.",
  sections: [
    {
      heading: 'What I build',
      paragraphs: [
        'Most of my work sits on the web: React and Next.js front ends written in TypeScript, backed by Node.js, Hono or Express APIs. I also enjoy systems work in Rust, from terminal tools such as DevHub, a keyboard-driven workspace manager, to peer-to-peer file sharing in Neurolink.',
        'Lately I have been focused on UI component libraries. yeet/ui is a loud, GSAP-animated library for plain HTML, and Kanso UI is a set of minimal, accessible React components you copy into your own app.',
      ],
    },
    {
      heading: 'How I work',
      paragraphs: [
        'I like small, well-named pieces of code, interfaces that respect reduced-motion and keyboard users, and tooling that stays out of the way. My daily setup is NixOS and Neovim, and I write about both on this site.',
      ],
    },
    {
      heading: 'Right now',
      paragraphs: [
        'I am open to work on web engineering projects and roles. If you have something in mind, the contact page lists the fastest ways to reach me.',
      ],
      links: [
        { label: 'Projects', href: '/projects' },
        { label: 'Blog', href: '/blogs' },
        { label: 'Contact', href: '/contact' },
        { label: 'Resume (PDF)', href: '/documents/myResume.pdf' },
      ],
    },
  ],
}

export const contactPage: TrustPage = {
  slug: 'contact',
  title: 'Contact',
  description:
    'How to reach Rohit for web engineering work, collaboration or questions: email, a booked call, or social profiles.',
  intro:
    'The best way to reach me is email: I read everything that lands in my inbox. For a quick chat about a project, role or collaboration, you can book a short call instead.',
  sections: [
    {
      heading: 'Direct',
      links: [
        {
          label: 'Email',
          href: `mailto:${SITE.email}`,
          note: SITE.email,
        },
        {
          label: 'Book a call',
          href: SITE.bookingUrl,
          note: '15 minutes on cal.com',
        },
      ],
    },
    {
      heading: 'What to include',
      paragraphs: [
        'Tell me a little about what you are building, the rough timeline, and how you found me. For roles, a link to the job description helps. I am based in India, so my working hours follow Indian Standard Time (UTC+5:30).',
      ],
    },
    {
      heading: 'Elsewhere',
      paragraphs: [
        'You can also find my code, writing and other work on these profiles:',
      ],
      links: otherLinks,
    },
  ],
}

export const privacyPage: TrustPage = {
  slug: 'privacy',
  title: 'Privacy',
  description:
    'What this website collects (very little), why, and who processes it.',
  updated: '2026-12-05',
  intro:
    'This is a personal portfolio. It has no accounts, no sign-up forms, no advertising and no tracking cookies. This page explains the small amount of data that is processed when you visit.',
  sections: [
    {
      heading: 'Analytics',
      paragraphs: [
        'The site uses Vercel Web Analytics to count page views. It does not use cookies and does not build a profile of you across sites. It records anonymised data such as the page visited, referrer, browser, device type and country.',
      ],
    },
    {
      heading: 'Hosting and logs',
      paragraphs: [
        'The site is hosted on Vercel. Like any web host, Vercel processes your IP address and request details to deliver pages and keep the service secure, and may keep short-lived server logs.',
      ],
    },
    {
      heading: 'Third-party content',
      paragraphs: [
        'The "now playing" card shows the track I last listened to on Spotify. Your browser asks this site\'s own server, which fetches the data from Spotify, so your browser does not contact Spotify for it. Fonts are self-hosted. Links to other sites such as GitHub or cal.com follow those sites\' own privacy policies once you click them.',
      ],
    },
    {
      heading: 'Contact and your rights',
      paragraphs: [
        'If you email me, I use your message and address only to reply and do not share them. You can ask me to delete our correspondence at any time.',
      ],
      links: [
        { label: 'Email', href: `mailto:${SITE.email}`, note: SITE.email },
      ],
    },
  ],
}

export const trustPages = [aboutPage, contactPage, privacyPage] as const

/** Plain-text length of a page's copy (used to keep pages substantive). */
export function pageTextLength(page: TrustPage) {
  return [
    page.intro,
    ...page.sections.flatMap((s) => [
      s.heading,
      ...(s.paragraphs ?? []),
      ...(s.links ?? []).map((l) => `${l.label} ${l.note ?? ''}`),
    ]),
  ].join(' ').length
}
