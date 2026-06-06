'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Exp { id: string; role: string; company: string; startDate: string; endDate: string; current: boolean; description: string; achievements: string[]; skills: string[] }
interface Props { data: Exp[] }

export default function Experience({ data }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.from('[data-e]', {
        x: -40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={ref} className="bg-white py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <span className="tag">Career</span>
          <h2 className="h-section mt-4">Work Experience</h2>
          <p className="sub-section mx-auto max-w-xl">A track record of building teams, closing deals, and growing revenue.</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-7 top-0 h-full w-0.5 bg-gradient-to-b from-blue-500 via-blue-200 to-transparent sm:left-9" />

          <div className="space-y-8">
            {data.map((e, i) => (
              <div data-e key={e.id} className="relative flex gap-8 sm:gap-10">

                {/* Dot */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-white bg-white shadow-md ring-2 ring-blue-100 sm:h-18 sm:w-18">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white sm:h-9 sm:w-9 ${i === 0 ? 'bg-blue-600' : 'bg-slate-400'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{e.role}</h3>
                      <p className="font-semibold text-blue-600">{e.company}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${e.current ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                      {e.startDate} — {e.current ? 'Present' : e.endDate}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-500">{e.description}</p>

                  <ul className="mt-4 space-y-2">
                    {e.achievements.map(a => (
                      <li key={a} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {a}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.skills.map(s => (
                      <span key={s} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
