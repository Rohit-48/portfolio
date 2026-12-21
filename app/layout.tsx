import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Silkscreen, Space_Grotesk, Space_Mono } from 'next/font/google'
import './globals.css'
import { Container } from './components/Container'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ScrollProgress } from './components/anim/ScrollProgress'
import { Cursor } from './components/anim/Cursor'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { JsonLd } from './components/JsonLd'
import { SoundEffects } from './components/SoundEffects'
import { AskRohit } from './components/chat/AskRohit'
import { chatEnabled } from '@/lib/chat/enabled'
import { siteJsonLd } from '@/lib/agent/jsonld'
import { SITE } from '@/lib/site'

// Chillax by Indian Type Foundry, from Fontshare (ITF Free Font License), self-hosted
const chillax = localFont({
  variable: '--font-chillax',
  display: 'swap',
  src: [
    { path: './fonts/chillax/Chillax-400.woff2', weight: '400' },
    { path: './fonts/chillax/Chillax-500.woff2', weight: '500' },
    { path: './fonts/chillax/Chillax-600.woff2', weight: '600' },
    { path: './fonts/chillax/Chillax-700.woff2', weight: '700' },
  ],
})

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

const spaceMono = Space_Mono({
  variable: '--font-space-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
})

const silkscreen = Silkscreen({
  variable: '--font-silkscreen',
  subsets: ['latin'],
  weight: '400',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Rohit | Web Engineer & Developer',
    template: '%s | Rohit',
  },
  description:
    'Web Engineer crafting pixel-perfect, retro-futuristic digital experiences. Specializing in React, Next.js, TypeScript, and modern web technologies.',
  keywords: [
    ...SITE.knowsAbout,
    'Web Engineer',
    'Portfolio',
    'Rohit',
    'rohitvince',
  ],
  authors: [{ name: 'Rohit' }],
  creator: 'Rohit',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rohitvince.in',
    title: 'Rohit | Web Engineer & Developer',
    description:
      'Web Engineer crafting pixel-perfect, retro-futuristic digital experiences.',
    siteName: "Rohit's Portfolio",
    images: [
      {
        url: 'https://rohitvince.in/images/profile/avatar.png',
        width: 1200,
        height: 630,
        alt: 'Rohit - Web Engineer & Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rohit | Web Engineer & Developer',
    description:
      'Web Engineer crafting pixel-perfect, retro-futuristic digital experiences.',
    creator: '@rohitcpp',
    images: 'https://rohitvince.in/images/profile/avatar.png',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#fff4e0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // font variables live on <html> so Tailwind's :root theme tokens
    // (--font-sans, --font-display, ...) can resolve them
    <html
      lang="en"
      className={`${chillax.variable} ${spaceGrotesk.variable} ${spaceMono.variable} ${silkscreen.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* flag JS early so [data-reveal] content can start hidden without a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <JsonLd data={siteJsonLd()} />
      </head>
      <body
        className={`retro-grid min-h-screen overflow-x-hidden font-sans antialiased`}
        suppressHydrationWarning
      >
        <div className="grain" aria-hidden="true" />
        <ScrollProgress />
        <Cursor />
        <SoundEffects />
        <Navbar />
        <Container>
          <main className="pt-24 sm:pt-28">{children}</main>
        </Container>
        <Footer />
        {chatEnabled() && <AskRohit />}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
