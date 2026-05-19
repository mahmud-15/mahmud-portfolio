import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { sanityClient } from '@/lib/sanity/client'
import { siteSettingsQuery } from '@/lib/sanity/queries'
import type { SiteSettings } from '@portfolio/shared'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export async function generateMetadata(): Promise<Metadata> {
  const settings = await sanityClient.fetch<SiteSettings>(siteSettingsQuery)
  return {
    title: { default: settings?.siteName ?? 'Portfolio', template: `%s | ${settings?.siteName ?? 'Portfolio'}` },
    description: settings?.tagline,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
