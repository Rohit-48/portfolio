import { SITE, absoluteUrl } from '@/lib/site'

const PERSON_ID = `${SITE.url}/#person`
const WEBSITE_ID = `${SITE.url}/#website`
const SERVICE_ID = `${SITE.url}/#service`

/**
 * Site-wide schema.org graph: the Person behind the site, the WebSite, and
 * the freelance web-engineering service (an Organization subtype) with its
 * contact point and region. No phone number or street address is published.
 */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE.person,
        alternateName: SITE.alternateName,
        url: SITE.url,
        image: absoluteUrl('/images/profile/avatar.png'),
        description: SITE.description,
        jobTitle: SITE.jobTitle,
        email: `mailto:${SITE.email}`,
        knowsAbout: [...SITE.knowsAbout],
        sameAs: [...SITE.sameAs],
        address: {
          '@type': 'PostalAddress',
          addressRegion: SITE.region,
          addressCountry: SITE.country,
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE.name,
        alternateName: SITE.alternateName,
        url: SITE.url,
        description: SITE.description,
        inLanguage: 'en',
        author: { '@id': PERSON_ID },
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'ProfessionalService',
        '@id': SERVICE_ID,
        name: `${SITE.person} — Web Engineering`,
        url: SITE.url,
        description: SITE.description,
        image: absoluteUrl('/images/profile/avatar.png'),
        founder: { '@id': PERSON_ID },
        knowsAbout: [...SITE.knowsAbout],
        keywords: SITE.knowsAbout.join(', '),
        areaServed: 'Worldwide',
        sameAs: [...SITE.sameAs],
        address: {
          '@type': 'PostalAddress',
          addressRegion: SITE.region,
          addressCountry: SITE.country,
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'business inquiries',
            email: SITE.email,
            url: absoluteUrl('/contact'),
            availableLanguage: 'English',
          },
        ],
      },
    ],
  }
}

/** schema.org BlogPosting for a single post. */
export function postJsonLd(post: {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    keywords: post.tags.join(', '),
    url: absoluteUrl(`/blogs/${post.slug}`),
    mainEntityOfPage: absoluteUrl(`/blogs/${post.slug}`),
    author: {
      '@id': PERSON_ID,
      '@type': 'Person',
      name: SITE.person,
      url: SITE.url,
    },
    publisher: { '@id': PERSON_ID },
  }
}

/** Serialise for a <script type="application/ld+json"> tag (no `</script>` breakout). */
export const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, '\\u003c')
