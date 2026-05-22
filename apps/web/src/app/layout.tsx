import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header     from '@/components/layout/Header'
import Footer     from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import ScrollToTop  from '@/components/ui/ScrollToTop'
import { getContent } from '@/lib/content'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export function generateMetadata(): Metadata {
  const site = getContent().site as { name: string; tagline: string }
  return {
    title:       { default: site.name, template: `%s | ${site.name}` },
    description: site.tagline,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getContent().site as { logoText: string; logoImage: string }
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <CustomCursor />
        <Header logoText={site.logoText} logoImage={site.logoImage} />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  )
}
