import Link from 'next/link'
import Image from 'next/image'

interface Metric { prefix: string; value: string; suffix: string; label: string }
interface CS { id: string; slug: string; title: string; client: string; industry: string; coverImage: string; summary: string; metrics: Metric[]; tags: string[]; featured: boolean }
interface Props { data: CS[] }

const gradients: Record<string, string> = {
  SaaS: 'from-blue-600 to-indigo-700',
  Agency: 'from-violet-600 to-purple-700',
  'E-commerce': 'from-emerald-500 to-teal-600',
}

export default function CaseStudies({ data }: Props) {
  const featured = data.filter((c) => c.featured)
  return (
    <section id="work" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="section-label">Proof of Work</span>
            <h2 className="section-title">Featured Case Studies</h2>
          </div>
          <Link href="/work" className="btn-outline">All Case Studies →</Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featured.map((c) => (
            <Link key={c.id} href={`/work/${c.slug}`} className="group card overflow-hidden">
              <div className={`relative h-40 bg-gradient-to-br ${gradients[c.industry] ?? 'from-slate-600 to-slate-800'}`}>
                {c.coverImage && (
                  <Image src={c.coverImage} alt={c.title} fill className="object-cover opacity-40" />
                )}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">{c.industry}</span>
                  <h3 className="text-lg font-bold leading-snug text-white group-hover:text-white/90">{c.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-slate-500">{c.summary}</p>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-lg font-bold text-slate-900">{m.prefix}{m.value}{m.suffix}</div>
                      <div className="text-xs text-slate-400 leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
