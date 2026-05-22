'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface SkillGroup { category: string; items: string[] }
interface Props { data: SkillGroup[] }

// Per-category colour palette
const PALETTE: Record<string, {
  accent: string      // tag border + text
  glow: string        // tag hover bg
  badge: string       // count badge
  bar: string         // animated left border
  icon: string        // emoji
  gradFrom: string    // card header gradient start
  gradTo: string      // card header gradient end
}> = {
  Sales: {
    accent:    'border-blue-500/40 text-blue-300',
    glow:      'hover:bg-blue-500/20 hover:border-blue-400 hover:text-blue-200',
    badge:     'bg-blue-500/20 text-blue-300',
    bar:       'bg-blue-500',
    icon:      '🎯',
    gradFrom:  '#1e3a5f',
    gradTo:    '#0f172a',
  },
  Leadership: {
    accent:    'border-violet-500/40 text-violet-300',
    glow:      'hover:bg-violet-500/20 hover:border-violet-400 hover:text-violet-200',
    badge:     'bg-violet-500/20 text-violet-300',
    bar:       'bg-violet-500',
    icon:      '👥',
    gradFrom:  '#2e1b4e',
    gradTo:    '#0f172a',
  },
  Tools: {
    accent:    'border-emerald-500/40 text-emerald-300',
    glow:      'hover:bg-emerald-500/20 hover:border-emerald-400 hover:text-emerald-200',
    badge:     'bg-emerald-500/20 text-emerald-300',
    bar:       'bg-emerald-500',
    icon:      '⚙️',
    gradFrom:  '#0d2b1f',
    gradTo:    '#0f172a',
  },
}

const DEFAULT_PALETTE = PALETTE.Sales

export default function Skills({ data }: Props) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {

      // Header slide-up
      gsap.from('[data-sk="header"]', {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', once: true },
      })

      // Cards stagger up
      gsap.from('[data-sk="card"]', {
        y: 70, opacity: 0, duration: 0.75, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '[data-sk="grid"]', start: 'top 78%', once: true },
      })

      // Left accent bar draws downward per card
      gsap.from('[data-sk="bar"]', {
        scaleY: 0, duration: 0.6, stagger: 0.15, delay: 0.1,
        ease: 'power2.out', transformOrigin: 'top center',
        scrollTrigger: { trigger: '[data-sk="grid"]', start: 'top 78%', once: true },
      })

      // Skill tags bounce in per card
      section.querySelectorAll<HTMLElement>('[data-sk="card"]').forEach((card) => {
        gsap.from(card.querySelectorAll('[data-sk="tag"]'), {
          scale: 0, opacity: 0, duration: 0.4,
          stagger: 0.05, delay: 0.25,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: card, start: 'top 80%', once: true },
        })
      })

      // Count numbers tick up
      section.querySelectorAll<HTMLElement>('[data-sk="count"]').forEach((el) => {
        const target = parseInt(el.dataset.target ?? '0')
        gsap.from({ val: 0 }, {
          val: target, duration: 1.2, delay: 0.3,
          ease: 'power2.out',
          roundProps: 'val',
          onUpdate() { el.textContent = String(Math.round((this as any).targets()[0].val)) },
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })

    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="overflow-hidden py-28"
      style={{ background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)' }}
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* ── Header ──────────────────────────────────────────────── */}
        <div data-sk="header" className="mb-16 text-center">
          <span className="section-label text-blue-400">Expertise</span>
          <h2 className="section-title text-white">Skills & Tools</h2>
          <p className="section-subtitle mx-auto text-slate-400">
            The competencies I bring to every engagement.
          </p>
        </div>

        {/* ── Cards grid ──────────────────────────────────────────── */}
        <div data-sk="grid" className="grid gap-6 sm:grid-cols-3">
          {data.map((group) => {
            const p = PALETTE[group.category] ?? DEFAULT_PALETTE
            return (
              <div
                key={group.category}
                data-sk="card"
                className="group relative overflow-hidden rounded-[24px] border border-white/10"
                style={{ background: `linear-gradient(160deg, ${p.gradFrom} 0%, ${p.gradTo} 100%)` }}
              >
                {/* Animated left accent bar */}
                <div
                  data-sk="bar"
                  className={`absolute left-0 top-0 h-full w-1 origin-top ${p.bar}`}
                />

                {/* Subtle glow blob */}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-10 blur-3xl"
                  style={{ background: p.bar.replace('bg-', '').includes('blue') ? '#3b82f6' : p.bar.replace('bg-', '').includes('violet') ? '#8b5cf6' : '#10b981' }}
                />

                <div className="p-8">
                  {/* Category header */}
                  <div className="mb-6 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl ring-1 ring-white/10">
                        {p.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{group.category}</h3>
                        <p className="text-xs text-slate-500">
                          <span
                            data-sk="count"
                            data-target={group.items.length}
                          >
                            0
                          </span>
                          {' '}skills
                        </p>
                      </div>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.badge}`}>
                      {group.items.length}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="mb-6 h-px bg-white/10" />

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill, si) => (
                      <span
                        key={skill}
                        data-sk="tag"
                        className={`
                          cursor-default rounded-full border bg-white/5 px-4 py-2
                          text-sm font-medium transition-all duration-200
                          ${p.accent} ${p.glow}
                          ${si === 0 ? 'ring-1 ring-white/10' : ''}
                        `}
                      >
                        {si === 0 && (
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle opacity-70" />
                        )}
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
