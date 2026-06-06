'use client'

interface Exp { id: string; role: string; company: string; startDate: string; endDate: string; current: boolean; description: string; achievements: string[]; skills: string[] }
interface Props { data: Exp[] }

export default function Experience({ data }: Props) {
  return (
    <section id="experience" className="bg-slate-50 py-28">
      <div className="mx-auto max-w-5xl px-6">

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-12 bg-blue-600" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Career</span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="text-4xl font-black text-slate-900 sm:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              Work Experience
            </h2>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              A track record of building teams, closing deals, and growing revenue.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {data.map((e, i) => (
            <div key={e.id}
              className="group relative grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-lg sm:grid-cols-[200px_1fr]">

              {/* Left accent panel */}
              <div className={`flex flex-col justify-between p-8 ${i === 0 ? 'bg-blue-600' : 'bg-slate-900'}`}>
                <div>
                  <span className={`text-5xl font-black leading-none ${i === 0 ? 'text-blue-400/40' : 'text-white/10'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className={`mt-4 text-sm font-bold ${i === 0 ? 'text-white' : 'text-slate-300'}`}>{e.company}</p>
                </div>
                <span className={`mt-6 inline-block rounded-full px-3 py-1 text-xs font-bold w-fit ${
                  e.current
                    ? i === 0 ? 'bg-white/20 text-white' : 'bg-green-500/20 text-green-400'
                    : i === 0 ? 'bg-white/10 text-blue-200' : 'bg-white/5 text-slate-500'
                }`}>
                  {e.startDate} — {e.current ? 'Present' : e.endDate}
                </span>
              </div>

              {/* Right content panel */}
              <div className="p-8">
                <h3 className="text-xl font-black text-slate-900">{e.role}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{e.description}</p>

                <ul className="mt-5 space-y-2">
                  {e.achievements.map(a => (
                    <li key={a} className="flex items-start gap-3 text-sm text-slate-700">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {e.skills.map(s => (
                    <span key={s} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
