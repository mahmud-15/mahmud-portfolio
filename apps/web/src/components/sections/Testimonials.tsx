'use client'
import Image from 'next/image'

interface T { id: string; name: string; role: string; company: string; photo: string; quote: string; rating: number; source: string }
interface Props { data: T[] }

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-3.5 w-3.5 ${i < n ? 'text-amber-400' : 'text-white/10'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Card({ t }: { t: T }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/4 p-7 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <Stars n={t.rating} />
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">{t.source}</span>
      </div>
      <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">
        <span className="text-2xl text-blue-500/50 mr-1 leading-none">"</span>
        {t.quote}
      </blockquote>
      <div className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-blue-600/30">
          {t.photo ? (
            <Image src={t.photo} alt={t.name} fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-black text-white">
              {t.name[0]}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-white">{t.name}</p>
          <p className="text-xs text-slate-500">{t.role}, {t.company}</p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials({ data }: Props) {
  const doubled = [...data, ...data]

  return (
    <section id="testimonials" style={{ background: 'linear-gradient(160deg,#050c1a 0%,#0f172a 100%)' }} className="overflow-hidden py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-16 grid gap-8 sm:grid-cols-2 items-end">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Client Love</span>
            </div>
            <h2 className="text-4xl font-black text-white sm:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              What Clients Say
            </h2>
          </div>
          <div className="flex gap-6 sm:justify-end">
            <div className="text-center">
              <p className="text-4xl font-black text-white">4.9</p>
              <Stars n={5} />
              <p className="mt-1 text-xs text-slate-500">Average rating</p>
            </div>
            <div className="w-px bg-white/10" />
            <div className="text-center">
              <p className="text-4xl font-black text-white">200+</p>
              <p className="mt-2 text-xs text-slate-500">Happy clients</p>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative space-y-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050c1a] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050c1a] to-transparent" />

          <div className="scroll-wrap overflow-hidden">
            <div className="scroll-l flex gap-4" style={{ width: 'max-content', ['--speed' as any]: '36s' }}>
              {doubled.map((t, i) => (
                <div key={i} className="w-[340px] shrink-0"><Card t={t} /></div>
              ))}
            </div>
          </div>

          <div className="scroll-wrap overflow-hidden">
            <div className="scroll-r flex gap-4" style={{ width: 'max-content', ['--speed' as any]: '44s' }}>
              {[...doubled].reverse().map((t, i) => (
                <div key={i} className="w-[340px] shrink-0"><Card t={t} /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
