'use client'

interface Service { id: string; icon: string; title: string; short: string; deliverables: string[] }
interface Props { data: Service[] }

export default function Services({ data }: Props) {
  return (
    <section id="services" style={{ background: 'linear-gradient(160deg,#050c1a 0%,#0f172a 100%)' }} className="py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-16 flex items-start justify-between gap-8 flex-wrap">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">What I Offer</span>
            </div>
            <h2 className="text-4xl font-black text-white sm:text-5xl" style={{ letterSpacing: '-0.03em' }}>Services</h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-slate-400 self-end">
            Every engagement is tailored to your sales stage, team size, and growth goals.
          </p>
        </div>

        <div className="grid gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-4 rounded-3xl overflow-hidden">
          {data.map((s, i) => (
            <div key={s.id}
              className="group relative bg-[#0a1628] p-8 transition-all duration-300 hover:bg-blue-600/10">
              {/* Top accent line */}
              <div className="mb-8 h-0.5 w-12 bg-blue-600 transition-all duration-300 group-hover:w-full" />

              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/15 text-2xl">
                  {s.icon}
                </div>
                <span className="text-5xl font-black text-white/5 leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{s.short}</p>

              <ul className="mt-6 space-y-2.5">
                {s.deliverables.map(d => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-slate-500 group-hover:text-slate-400 transition-colors">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-white text-base">
            Discuss Your Project →
          </button>
        </div>
      </div>
    </section>
  )
}
