import type { Metadata } from 'next'
import Link from 'next/link'
import { caseStudies } from '@/lib/staticData'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = { title: 'Work' }

export default function WorkPage() {
  return (
    <main className="pt-20">
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">Case Studies</p>
          <h1 className="text-5xl font-bold">Work That Speaks for Itself</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Every case study is a real problem, a real solution, and real numbers.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.map((c) => (
              <Link href={`/work/${c.slug}`} key={c.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-xl">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white">
                  <div className="text-xs font-semibold uppercase tracking-widest text-blue-200">{c.industry} · {c.client}</div>
                  <h2 className="mt-3 text-xl font-bold leading-snug group-hover:text-blue-100 transition">{c.title}</h2>
                </div>
                <div className="p-8">
                  <p className="text-gray-600">{c.summary}</p>
                  <div className="mt-6 grid grid-cols-3 gap-4 border-t pt-6">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-xl font-bold text-gray-900">{m.prefix}{m.value}{m.suffix}</div>
                        <div className="text-xs text-gray-400">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <span key={t} className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-600">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  )
}
