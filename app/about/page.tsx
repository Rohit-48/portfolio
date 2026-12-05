import type { Metadata } from 'next'
import { TrustPageView } from '../components/TrustPageView'
import { aboutPage as page } from '@/lib/content/pages'

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: '/about' },
}

export default function Page() {
  return <TrustPageView page={page} index="01" />
}
