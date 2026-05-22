'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Service { id: string; icon: string; title: string; short: string; deliverables: string[] }
interface Props { data: Service[] }

// Distinct dark gradient per card — same pattern as Experience
const GRADIENTS = [
  'from-[#0f172a] to-[#1e3a5f]',
  'from-[#1a1a2e] to-[#3b1f5e]',
  'from-[#0d1b2a] to-[#1e3a5f]',
  'from-[#0f172a] to-[#1a3a2a]',
]

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Services({ data }: Props) {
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
      // How far the track needs to travel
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
            // Drive the progress bar width from scroll position
            progress.style.transform = `scaleX(${self.progress})`
          },
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative flex h-screen flex-col overflow-hidden bg-[#0f172a]"
      style={{ willChange: 'transform' }}
    >
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-4 px-10 pt-12 pb-8">
        <div>
          <span className="section-label text-blue-400">What I Offer</span>
          <h2 className="section-title leading-none text-white">Services</h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-slate-400">
          Every engagement is tailored to your sales stage,
          team size, and growth goals.
        </p>
      </div>

      {/* ── Scrolling track ─────────────────────────────────────── */}
      <div className="flex-1 flex items-center overflow-visible px-10">
        <div
          ref={trackRef}
          className="flex gap-7"
          style={{ width: 'max-content' }}
        >
          {data.map((s, i) => (
            <div
              key={s.id}
              className="group relative flex shrink-0 flex-col overflow-hidden rounded-[28px] shadow-2xl"
              style={{ width: 'clamp(560px, 45vw, 720px)', height: 'clamp(580px, 80vh, 720px)' }}
            >
              {/* ── Dark gradient header ───────────────────────── */}
              <div
                className={`relative flex-shrink-0 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} p-10`}
                style={{ minHeight: '42%' }}
              >
                {/* Large number watermark */}
                <span className="pointer-events-none absolute right-8 top-6 select-none text-[7rem] font-black leading-none text-white/5">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Icon */}
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-4xl ring-1 ring-white/20 transition-all duration-300 group-hover:bg-blue-500/40">
                  <span className="transition-transform duration-300 group-hover:scale-110">{s.icon}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold leading-snug text-white">{s.title}</h3>
              </div>

              {/* ── White body ────────────────────────────────── */}
              <div className="flex flex-1 flex-col bg-white p-10">
                <p className="text-base leading-relaxed text-slate-500">{s.short}</p>

                {/* Deliverables */}
                <ul className="mt-6 flex-1 space-y-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-base text-slate-700">
                      <svg className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 ring-2 ring-blue-500/60 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}

          {/* End CTA card */}
          <div
            className="flex shrink-0 flex-col items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-600 to-blue-800 p-12 text-center shadow-md"
            style={{ width: 'clamp(380px, 28vw, 480px)', height: 'clamp(580px, 80vh, 720px)' }}
          >
            <div className="mb-4 text-5xl">🚀</div>
            <h3 className="text-xl font-bold text-white">Ready to grow?</h3>
            <p className="mt-3 text-sm text-blue-200">
              Let's build a sales system that actually works.
            </p>
            <button
              onClick={() => scrollTo('contact')}
              className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Let's Talk →
            </button>
          </div>
        </div>
      </div>

      {/* ── Progress bar + hint ──────────────────────────────────── */}
      <div className="shrink-0 px-10 pb-8 pt-6">
        {/* Track */}
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            ref={progressRef}
            className="h-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        {/* Scroll hint */}
        <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-500">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Scroll to explore
          </span>
          <span className="text-slate-500">{data.length} services</span>
        </div>
      </div>
    </section>
  )
}
