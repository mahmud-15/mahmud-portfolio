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
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Photo */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[460px] w-[460px] rounded-full bg-blue-50" />
            </div>
            <div className="relative z-10">
              <div className="h-[480px] w-[380px] overflow-hidden rounded-[2rem] shadow-2xl shadow-blue-100/80">
                {data.image ? (
                  <Image src={data.image} alt="About" fill className="object-cover object-top" sizes="380px" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-100 to-slate-100">
                    <span className="text-[8rem] leading-none">🧑‍💼</span>
                  </div>
                )}
              </div>

              {/* Experience badge */}
              <div className="absolute -bottom-5 -right-5 rounded-2xl bg-blue-600 px-6 py-4 text-center text-white shadow-xl shadow-blue-600/30">
                <p className="text-3xl font-black">5+</p>
                <p className="text-xs font-medium text-blue-200">Years Exp.</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="tag">About Me</span>
            <h2 className="h-section mt-4">{data.heading}</h2>
            <p className="sub-section">{data.bio1}</p>
            <p className="mt-3 text-base leading-relaxed text-slate-500">{data.bio2}</p>

            {/* Facts */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {data.facts.map(f => (
                <div key={f.label} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{f.label}</p>
                    <p className="text-sm font-semibold text-slate-800">{f.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 overflow-hidden rounded-2xl border border-slate-100">
              {stats.slice(0, 3).map(s => (
                <div key={s.label} className="border-r border-slate-100 py-5 text-center last:border-r-0">
                  <p className="text-2xl font-black text-blue-600">{s.prefix}{s.number}{s.suffix}</p>
                  <p className="mt-1 text-xs text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-primary">
                Let's Work Together
              </button>
              <button onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })} className="btn-outline">
                View Experience ↓
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
