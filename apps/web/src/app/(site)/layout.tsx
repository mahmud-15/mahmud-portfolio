import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollToTop from '@/components/ui/ScrollToTop'
import { getContent } from '@/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const site = (await getContent()).site as { name: string; tagline: string }
  return {
    title:       { default: site.name, template: `%s | ${site.name}` },
    description: site.tagline,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const site = (await getContent()).site as { logoText: string; logoImage: string }
  return (
    <>
      <CustomCursor />
      <Header logoText={site.logoText} logoImage={site.logoImage} />
      {children}
      <Footer />
      <ScrollToTop />
    </>
  )
}
