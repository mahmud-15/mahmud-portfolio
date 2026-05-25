import type { Metadata } from 'next'
import { getContent } from '@/lib/content'
import Experience from '@/components/sections/Experience'
import Skills     from '@/components/sections/Skills'
import CTA        from '@/components/sections/CTA'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  const c    = getContent()
  const site = c.site   as any
  const about= c.about  as any

  return (
    <main className="pt-20">
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">About Me</p>
              <h1 className="text-5xl font-bold leading-tight">
                Hi, I'm {site.name?.split(' ')[0]}<span className="text-blue-400">.</span>
              </h1>
              <p className="mt-4 text-lg text-blue-200">{site.title}</p>
              <p className="mt-6 leading-relaxed text-gray-300">{about.bio1}</p>
              <p className="mt-4 leading-relaxed text-gray-300">{about.bio2}</p>
            </div>
            <div className="flex justify-center">
              <div className="flex h-64 w-64 items-center justify-center rounded-3xl bg-blue-500/20 border border-blue-500/30 text-8xl">
                👨‍💼
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {(c.stats as any[]).map((s: any) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-bold text-blue-600">{s.prefix}{s.number}{s.suffix}</div>
                <div className="mt-2 text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Experience data={c.experience as any[]} />
      <Skills     data={c.skills     as any[]} />
      <CTA />
    </main>
  )
}
