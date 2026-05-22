import type { Metadata } from 'next'
import { siteData, experience, skills, stats } from '@/lib/staticData'
import Experience from '@/components/sections/Experience'
import Skills from '@/components/sections/Skills'
import CTA from '@/components/sections/CTA'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">About Me</p>
              <h1 className="text-5xl font-bold leading-tight">
                Hi, I'm Abdullah<span className="text-blue-400">.</span>
              </h1>
              <p className="mt-4 text-lg text-blue-200">{siteData.title}</p>
              <p className="mt-6 leading-relaxed text-gray-300">
                I've spent the last 5+ years obsessing over one thing: helping companies turn sales dysfunction into
                consistent, scalable revenue. I've worked with SaaS startups, digital agencies, and e-commerce
                brands — from first $1M ARR to $10M+ pipelines.
              </p>
              <p className="mt-4 leading-relaxed text-gray-300">
                I'm not a typical consultant who hands you a 50-page deck and disappears. I embed, I build, and I
                stay until the numbers move.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="flex h-64 w-64 items-center justify-center rounded-3xl bg-blue-500/20 border border-blue-500/30 text-8xl">
                👨‍💼
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fast facts */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-bold text-blue-600">{s.prefix}{s.number}{s.suffix}</div>
                <div className="mt-2 text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Experience />
      <Skills />
      <CTA />
    </main>
  )
}
