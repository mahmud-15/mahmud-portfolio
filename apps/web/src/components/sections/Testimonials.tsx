'use client'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface T {
  id: string; name: string; role: string; company: string
  photo: string; quote: string; rating: number; source: string
}
interface Props { data: T[] }

const SOURCE_STYLES: Record<string, string> = {
  Direct:   'bg-blue-500/20   text-blue-300   border-blue-500/30',
  LinkedIn: 'bg-sky-500/20    text-sky-300    border-sky-500/30',
  Fiverr:   'bg-green-500/20  text-green-300  border-green-500/30',
  Upwork:   'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
}

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-4 w-4 ${i < n ? 'text-yellow-400' : 'text-white/15'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Card({ t }: { t: T }) {
  return (
    <div className="relative w-[400px] shrink-0 overflow-hidden rounded-[20px] bg-white/[0.06] p-7 backdrop-blur-sm border border-white/10 transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-xl hover:shadow-black/20">

      {/* Decorative giant quote mark */}
      <span className="pointer-events-none absolute -top-2 right-6 select-none text-[7rem] font-black leading-none text-blue-500/10">"</span>

      {/* Top row: stars + source badge */}
      <div className="flex items-center justify-between">
        <Stars n={t.rating} />
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${SOURCE_STYLES[t.source] ?? 'bg-white/10 text-slate-400 border-white/10'}`}>
          {t.source}
        </span>
      </div>

      {/* Quote */}
      <blockquote className="relative z-10 mt-5 text-sm leading-relaxed text-slate-300 line-clamp-4">
        {t.quote}
      </blockquote>

      {/* Divider */}
      <div className="my-5 h-px bg-white/10" />

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-blue-500/30">
          {t.photo ? (
            <Image src={t.photo} alt={t.name} fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-bold text-white">
              {t.name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-slate-500">{t.role} · {t.company}</div>
        </div>
      </div>
    </div>
  )
}

function MarqueeRow({ items, direction, speed }: { items: T[]; direction: 'left' | 'right'; speed: number }) {
  // Duplicate for seamless infinite loop
  const doubled = [...items, ...items]
  return (
    <div className="marquee-track overflow-hidden">
      <div
        className={direction === 'left' ? 'marquee-left' : 'marquee-right'}
        style={{ display: 'flex', gap: '20px', width: 'max-content', ['--marquee-speed' as any]: `${speed}s` }}
      >
        {doubled.map((t, i) => (
          <Card key={`${t.id}-${i}`} t={t} />
        ))}
      </div>
    </div>
  )
}

export default function Testimonials({ data }: Props) {
  const sectionRef = useRef<HTMLElement>(null)

  // Entrance animation for the header
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-tm="header"]', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
      gsap.from('[data-tm="stats"] > *', {
        y: 20, opacity: 0, duration: 0.6, stagger: 0.1,
        ease: 'power2.out', delay: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Compute average rating
  const avg = data.length
    ? (data.reduce((s, t) => s + t.rating, 0) / data.length).toFixed(1)
    : '5.0'

  // Split into two rows
  const row1 = data
  const row2 = [...data].reverse()

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="overflow-hidden py-28"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f172a 100%)' }}
    >
      {/* ── Header ──────────────────────────────────────────────── */}
      <div data-tm="header" className="mx-auto mb-4 max-w-7xl px-6 text-center">
        <span className="section-label text-blue-400">Client Love</span>
        <h2 className="section-title text-white">What Clients Say</h2>
        <p className="section-subtitle mx-auto text-slate-400">
          Don't take my word for it — here's what the people I've worked with have to say.
        </p>
      </div>

      {/* ── Stats row ───────────────────────────────────────────── */}
      <div data-tm="stats" className="mx-auto mb-14 flex max-w-7xl flex-wrap items-center justify-center gap-8 px-6">
        {/* Average rating */}
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-3">
          <div className="text-3xl font-black text-white">{avg}</div>
          <div>
            <Stars n={5} />
            <div className="mt-0.5 text-xs text-slate-500">Average rating</div>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden h-10 w-px bg-white/10 sm:block" />

        {/* Review count */}
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-3">
          <div className="text-3xl font-black text-white">200+</div>
          <div className="text-xs text-slate-500 leading-relaxed">Happy<br />Clients</div>
        </div>

      </div>

      {/* ── Marquee rows ────────────────────────────────────────── */}
      <div className="relative space-y-5">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#0f172a] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#0f172a] to-transparent" />

        {/* Row 1 → scrolls left */}
        <MarqueeRow items={row1} direction="left"  speed={35} />

        {/* Row 2 → scrolls right */}
        <MarqueeRow items={row2} direction="right" speed={42} />
      </div>

    </section>
  )
}
