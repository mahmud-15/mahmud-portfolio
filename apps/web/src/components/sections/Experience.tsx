'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Exp {
  id: string; role: string; company: string; startDate: string; endDate: string
  current: boolean; description: string; achievements: string[]; skills: string[]
}
interface Props { data: Exp[] }

// Different gradient per card for visual variety
const GRADIENTS = [
  'from-[#0f172a] to-[#1e3a5f]',   // dark navy → deep blue
  'from-[#1a1a2e] to-[#16213e]',   // midnight navy
  'from-[#0d1b2a] to-[#1b4332]',   // navy → forest
]

export default function Experience({ data }: Props) {
  const sectionRef  = useRef<HTMLElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const section  = sectionRef.current
    const track    = trackRef.current
    const progress = progressRef.current
    if (!section || !track || !progress) return

    const ctx = gsap.context(() => {
      const getAmount = () =>
        -(track.scrollWidth - section.offsetWidth + 96)

      gsap.to(track, {
        x: getAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.abs(getAmount())}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.style.transform = `scaleX(${self.progress})`
          },
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative flex h-screen flex-col overflow-hidden bg-[#0f172a]"
      style={{ willChange: 'transform' }}
    >
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-4 px-10 pt-12 pb-8">
        <div>
          <span className="section-label text-blue-400">Career</span>
          <h2 className="section-title text-white leading-none">Work Experience</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-slate-400">
          A track record of building teams, closing deals, and growing revenue.
        </p>
      </div>

      {/* ── Scrolling track ─────────────────────────────────────── */}
      <div className="flex-1 flex items-center overflow-visible px-10">
        <div
          ref={trackRef}
          className="flex gap-7"
          style={{ width: 'max-content' }}
        >
          {data.map((e, i) => (
            <div
              key={e.id}
              className="group relative flex shrink-0 flex-col overflow-hidden rounded-[28px] shadow-2xl"
              style={{ width: 'clamp(560px, 45vw, 720px)', height: 'clamp(580px, 80vh, 720px)' }}
            >
              {/* ── Dark gradient header ───────────────────────── */}
              <div className={`relative flex-shrink-0 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} p-10`}
                style={{ minHeight: '42%' }}>

                {/* Large number watermark */}
                <span className="pointer-events-none absolute right-8 top-6 select-none text-[7rem] font-black leading-none text-white/5">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Date badge */}
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  e.current
                    ? 'bg-green-500/20 text-green-400 ring-1 ring-green-500/30'
                    : 'bg-white/10 text-slate-300 ring-1 ring-white/10'
                }`}>
                  {e.current && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />}
                  {e.startDate} — {e.current ? 'Present' : e.endDate}
                </span>

                {/* Role + Company */}
                <div className="mt-4">
                  <h3 className="text-2xl font-bold leading-snug text-white">{e.role}</h3>
                  <p className="mt-1.5 text-base font-semibold text-blue-300">{e.company}</p>
                </div>
              </div>

              {/* ── White body ────────────────────────────────── */}
              <div className="flex flex-1 flex-col bg-white p-10">
                <p className="text-base leading-relaxed text-slate-500">{e.description}</p>

                {/* Achievements */}
                <ul className="mt-6 flex-1 space-y-3">
                  {e.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-base text-slate-700">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {a}
                    </li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
                  {e.skills.map((s) => (
                    <span key={s} className="rounded-full bg-blue-50 px-3.5 py-1.5 text-sm font-medium text-blue-700 ring-1 ring-blue-100">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 ring-2 ring-blue-500/60 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}

          {/* End card */}
          <div
            className="flex shrink-0 flex-col items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-600 to-blue-800 p-12 text-center shadow-2xl"
            style={{ width: 'clamp(360px, 26vw, 460px)', height: 'clamp(580px, 80vh, 720px)' }}
          >
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-4xl ring-1 ring-white/20">
              💼
            </div>
            <h3 className="text-2xl font-bold text-white">Want to work together?</h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-200">
              I'm currently open to new consulting engagements.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 rounded-full bg-white px-7 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 hover:shadow-lg"
            >
              Get In Touch →
            </button>
          </div>
        </div>
      </div>

      {/* ── Progress bar ────────────────────────────────────────── */}
      <div className="shrink-0 px-10 pb-8 pt-6">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            ref={progressRef}
            className="h-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Scroll to explore
          </span>
          <span>{data.length} positions</span>
        </div>
      </div>
    </section>
  )
}
