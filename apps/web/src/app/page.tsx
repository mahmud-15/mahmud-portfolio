import { sanityClient } from '@/lib/sanity/client'
import { homePageQuery } from '@/lib/sanity/queries'

export const revalidate = 60

export default async function HomePage() {
  const page = await sanityClient.fetch(homePageQuery)

  return (
    <main>
      {/* Hero section — replace with real Hero component */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          {page?.hero?.headline ?? 'Welcome'}
        </h1>
        {page?.hero?.subheadline && (
          <p className="mt-4 max-w-2xl text-xl text-gray-600">{page.hero.subheadline}</p>
        )}
        {page?.hero?.ctaText && (
          <a
            href={page.hero.ctaLink ?? '#'}
            className="mt-8 inline-block rounded-lg bg-brand-600 px-8 py-3 text-white transition hover:bg-brand-500"
          >
            {page.hero.ctaText}
          </a>
        )}
      </section>
    </main>
  )
}
