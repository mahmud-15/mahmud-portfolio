'use client'
import Image from 'next/image'

interface Stat  { prefix: string; number: string; suffix: string; label: string }
interface Fact  { label: string; value: string }
interface Props {
  data: { heading: string; bio1: string; bio2: string; image: string; facts: Fact[] }
  stats: Stat[]
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function About({ data, stats }: Props) {
  return (
    <section id="about" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left: image */}
          <div className="relative flex justify-center">
            {/* Background blob */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[480px] w-[480px] rounded-full bg-primary-50" />
            </div>
            <div className="relative z-10">
              <div className="h-[520px] w-[420px] overflow-hidden rounded-3xl shadow-2xl shadow-blue-100">
                {data.image ? (
                  <Image
                    src={data.image}
                    alt="About"
                    fill
                    className="object-cover object-top"
                    sizes="420px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50">
                    <span className="select-none text-[12rem] leading-none">🧑‍💼</span>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-blue-600 px-6 py-4 text-center text-white shadow-xl">
                <div className="text-3xl font-bold">5+</div>
                <div className="mt-0.5 text-xs font-medium text-blue-200">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div>
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              {data.heading.includes("Predictable") ? (
                <>
                  {data.heading.split("Predictable")[0]}
                  <span className="text-blue-600">Predictable{data.heading.split("Predictable")[1]}</span>
                </>
              ) : data.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-500">{data.bio1}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-500">{data.bio2}</p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {data.facts.map((f) => (
                <div key={f.label} className="flex items-start gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{f.label}</span>
                    <p className="text-sm font-medium text-slate-700">{f.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 divide-x divide-slate-100 rounded-2xl border border-slate-100 bg-slate-50">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label} className="py-5 text-center">
                  <div className="text-2xl font-bold text-blue-600">{s.prefix}{s.number}{s.suffix}</div>
                  <div className="mt-1 text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={() => scrollTo('contact')} className="btn-primary">Let's Work Together</button>
              <button onClick={() => scrollTo('experience')} className="btn-outline">My Experience ↓</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
