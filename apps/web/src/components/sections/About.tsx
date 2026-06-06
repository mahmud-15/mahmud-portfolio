'use client'
import Image from 'next/image'

interface Props {
  data: { heading: string; bio1: string; bio2: string; image: string; facts: { label: string; value: string }[] }
  stats: { prefix: string; number: string; suffix: string; label: string }[]
}

export default function About({ data, stats }: Props) {
  return (
    <section id="about" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Top label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="h-px w-12 bg-blue-600" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">About Me</span>
        </div>

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Image side */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl" style={{ background: 'linear-gradient(135deg,#eff6ff,#dbeafe)' }}>
              <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, #bfdbfe 0%, transparent 60%)' }} />
              <div className="relative h-[520px]">
                {data.image ? (
                  <Image src={data.image} alt="About" fill className="object-cover object-top" sizes="600px" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[9rem] leading-none">🧑‍💼</div>
                )}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-blue-600 p-6 text-white shadow-2xl shadow-blue-600/40">
              <p className="text-4xl font-black leading-none">5+</p>
              <p className="mt-1 text-xs font-semibold text-blue-200 uppercase tracking-wider">Years Experience</p>
            </div>

            {/* Decorative corner */}
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl border-2 border-blue-100" />
          </div>

          {/* Content side */}
          <div>
            <h2 className="text-4xl font-black leading-tight text-slate-900 sm:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              {data.heading}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-500">{data.bio1}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">{data.bio2}</p>

            {/* Facts grid */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {data.facts.map(f => (
                <div key={f.label} className="rounded-2xl bg-slate-50 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{f.label}</p>
                  <p className="mt-1.5 text-sm font-bold text-slate-800">{f.value}</p>
                </div>
              ))}
            </div>

            {/* Stats strip */}
            <div className="mt-10 flex gap-8 border-t border-slate-100 pt-8">
              {stats.slice(0, 3).map(s => (
                <div key={s.label}>
                  <p className="text-3xl font-black text-blue-600">{s.prefix}{s.number}{s.suffix}</p>
                  <p className="mt-1 text-xs text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary">Let's Work Together</button>
              <button onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline">View Experience ↓</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
