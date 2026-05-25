import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getContent } from '@/lib/content'
import CTA from '@/components/sections/CTA'

export const dynamic  = 'force-dynamic'
export const metadata: Metadata = { title: 'Work' }

const gradients: Record<string, string> = {
  SaaS:         'from-blue-600 to-indigo-700',
  Agency:       'from-violet-600 to-purple-700',
  'E-commerce': 'from-emerald-500 to-teal-600',
}

export default function WorkPage() {
  const caseStudies = getContent().caseStudies as any[]

  return (
    <main className="pt-20">
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">Case Studies</p>
          <h1 className="text-5xl font-bold">Work That Speaks for Itself</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">Real problems, real solutions, real numbers.</p>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.map((c: any) => (
              <Link href={`/work/${c.slug}`} key={c.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-xl">
                <div className={`relative h-40 bg-gradient-to-br ${gradients[c.industry] ?? 'from-slate-600 to-slate-800'}`}>
                  {c.coverImage && <Image src={c.coverImage} alt={c.title} fill className="object-cover opacity-40" />}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">{c.industry}</span>
                    <h2 className="text-lg font-bold leading-snug text-white group-hover:text-blue-100 transition">{c.title}</h2>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600">{c.summary}</p>
                  <div className="mt-5 grid grid-cols-3 gap-4 border-t pt-5">
                    {c.metrics?.map((m: any) => (
                      <div key={m.label}>
                        <div className="text-xl font-bold text-gray-900">{m.prefix}{m.value}{m.suffix}</div>
                        <div className="text-xs text-gray-400">{m.label}</div>
                      </div>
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
