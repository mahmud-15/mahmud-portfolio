'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Metric { prefix: string; value: string; suffix: string; label: string }
interface CS { id: string; slug: string; title: string; client: string; industry: string; coverImage: string; summary: string; metrics: Metric[]; tags: string[]; featured: boolean }
interface Props { data: CS[] }

const GRAD: Record<string, string> = {
  SaaS: 'from-blue-700 to-indigo-800',
  Agency: 'from-violet-700 to-purple-800',
  'E-commerce': 'from-emerald-600 to-teal-700',
}

export default function CaseStudies({ data }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('[data-c]', {
        y: 60, opacity: 0, duration: 0.75, stagger: 0.15, ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const featured = data.filter(c => c.featured)

  return (
    <section id="work" ref={ref} style={{ background: 'linear-gradient(160deg,#050c1a 0%,#0f172a 100%)' }} className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="tag-dark">Proof of Work</span>
            <h2 className="h-section-dark mt-4">Featured Case Studies</h2>
          </div>
          <Link href="/work" className="btn-white text-sm">
            All Case Studies →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map(c => (
            <Link data-c key={c.id} href={`/work/${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/30 hover:bg-white/10">

              {/* Header */}
              <div className={`relative min-h-[140px] bg-gradient-to-br ${GRAD[c.industry] ?? 'from-slate-600 to-slate-800'} p-7`}>
                {c.coverImage && (
                  <Image src={c.coverImage} alt={c.title} fill className="object-cover opacity-20" />
                )}
                <div className="relative z-10">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">{c.industry}</span>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-white group-hover:text-blue-200 transition">{c.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{c.client}</p>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-relaxed text-slate-400">{c.summary}</p>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                  {c.metrics.map(m => (
                    <div key={m.label}>
                      <p className="text-lg font-black text-white">{m.prefix}{m.value}{m.suffix}</p>
                      <p className="text-xs text-slate-500 leading-tight">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map(t => (
                    <span key={t} className="rounded-full bg-white/10 px-3 py-0.5 text-xs text-slate-400">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
