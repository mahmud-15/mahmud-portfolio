import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getContent } from '@/lib/content'
import CTA from '@/components/sections/CTA'

export const dynamic = 'force-dynamic'

function getStudies() { return getContent().caseStudies as any[] }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getStudies().find((c) => c.slug === params.slug)
  return { title: study?.title ?? 'Case Study' }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getStudies().find((c) => c.slug === params.slug)
  if (!study) notFound()

  return (
    <main className="pt-20">
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6">
          <Link href="/work" className="mb-6 inline-block text-sm text-blue-400 hover:underline">← Back to Work</Link>
          <div className="text-sm font-semibold uppercase tracking-widest text-blue-400">{study.industry} · {study.client}</div>
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{study.title}</h1>
          <div className="mt-8 grid grid-cols-3 gap-6 sm:gap-12">
            {study.metrics?.map((m: any) => (
              <div key={m.label}>
                <div className="text-3xl font-bold">{m.prefix}{m.value}{m.suffix}</div>
                <div className="mt-1 text-sm text-gray-400">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="prose prose-lg max-w-none">
            <h2>The Challenge</h2><p>{study.challenge || study.summary}</p>
            <h2>The Strategy</h2><p>{study.strategy || 'Strategic approach tailored to the client\'s specific needs.'}</p>
            <h2>The Results</h2><p>{study.results || 'Measurable outcomes that exceeded expectations.'}</p>
            <ul>{study.metrics?.map((m: any) => <li key={m.label}><strong>{m.prefix}{m.value}{m.suffix}</strong> — {m.label}</li>)}</ul>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {study.tags?.map((t: string) => (
              <span key={t} className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600">{t}</span>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  )
}
