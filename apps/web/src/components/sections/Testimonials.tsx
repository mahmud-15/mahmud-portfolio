'use client'
import Image from 'next/image'

interface T { id: string; name: string; role: string; company: string; photo: string; quote: string; rating: number; source: string }
interface Props { data: T[] }

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`h-4 w-4 ${i < n ? 'text-amber-400' : 'text-white/15'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Card({ t, big }: { t: T; big?: boolean }) {
  return (
    <div className={`glass flex flex-col ${big ? 'p-8' : 'p-6'}`}>
      <div className="flex items-center justify-between">
        <Stars n={t.rating} />
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-slate-400">{t.source}</span>
      </div>
      <blockquote className={`relative mt-4 flex-1 leading-relaxed text-slate-300 ${big ? 'text-base' : 'text-sm'}`}>
        <span className="text-3xl leading-none text-blue-500/40 mr-1">"</span>
        {t.quote}
        <span className="text-3xl leading-none text-blue-500/40 ml-1">"</span>
      </blockquote>
      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
          {t.photo ? (
            <Image src={t.photo} alt={t.name} fill className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 text-sm font-bold text-white">
              {t.name[0]}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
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
        <div className="mb-14 text-center">
          <span className="tag-dark">Client Love</span>
          <h2 className="h-section-dark mt-4">What Clients Say</h2>
          <p className="sub-section-dark mx-auto max-w-xl">Don't take my word for it — here's what the people I've worked with have to say.</p>
        </div>

        {/* Stats */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4">
            <div>
              <p className="text-3xl font-black text-white">4.9</p>
              <Stars n={5} />
              <p className="mt-1 text-xs text-slate-500">Average rating</p>
            </div>
          </div>
          <div className="h-10 w-px bg-white/10 hidden sm:block" />
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4">
            <p className="text-3xl font-black text-white">200+</p>
            <p className="text-xs text-slate-500 leading-relaxed">Happy<br />Clients</p>
          </div>
        </div>

        {/* Marquee rows */}
        <div className="relative space-y-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-[#050c1a] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-[#050c1a] to-transparent" />

          <div className="scroll-wrap overflow-hidden">
            <div className="scroll-l flex gap-4" style={{ width: 'max-content', ['--speed' as any]: '36s' }}>
              {doubled.map((t, i) => (
                <div key={i} className="w-[340px] shrink-0"><Card t={t} /></div>
              ))}
            </div>
          </div>

          <div className="scroll-wrap overflow-hidden">
            <div className="scroll-r flex gap-4" style={{ width: 'max-content', ['--speed' as any]: '42s' }}>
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
