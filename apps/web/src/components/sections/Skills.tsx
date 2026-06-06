'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface SkillGroup { category: string; items: string[] }
interface Props { data: SkillGroup[] }

const ICONS: Record<string, string> = { Sales: '🎯', Leadership: '👥', Tools: '⚙️' }
const COLORS: Record<string, { bg: string; pill: string }> = {
  Sales:      { bg: 'bg-blue-50',   pill: 'bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white' },
  Leadership: { bg: 'bg-violet-50', pill: 'bg-violet-100 text-violet-700 hover:bg-violet-600 hover:text-white' },
  Tools:      { bg: 'bg-emerald-50',pill: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-600 hover:text-white' },
}

export default function Skills({ data }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('[data-sk]', {
        y: 50, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={ref} className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="tag">Expertise</span>
          <h2 className="h-section mt-4">Skills & Tools</h2>
          <p className="sub-section mx-auto max-w-xl">The competencies I bring to every engagement.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {data.map(group => {
            const c = COLORS[group.category] ?? COLORS.Sales
            return (
              <div data-sk key={group.category} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
                {/* Header */}
                <div className={`flex items-center gap-4 p-6 ${c.bg}`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">
                    {ICONS[group.category] ?? '💡'}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{group.category}</h3>
                    <p className="text-sm text-slate-500">{group.items.length} skills</p>
                  </div>
                </div>

                {/* Pills */}
                <div className="flex flex-wrap gap-2 p-6">
                  {group.items.map(skill => (
                    <span key={skill} className={`cursor-default rounded-full border border-transparent px-4 py-1.5 text-sm font-medium transition-all duration-200 ${c.pill}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
