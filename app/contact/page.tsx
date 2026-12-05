import type { Metadata } from 'next'
import { TrustPageView } from '../components/TrustPageView'
import { contactPage as page } from '@/lib/content/pages'

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: '/contact' },
}

export default function Page() {
  return <TrustPageView page={page} index="02" />
}
