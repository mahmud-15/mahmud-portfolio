import Link from 'next/link'
import Image from 'next/image'

interface Post { id: string; slug: string; title: string; excerpt: string; category: string; publishedAt: string; coverImage?: string }
interface Props { data: Post[] }

const CAT_COLORS: Record<string, string> = {
  'Cold Outreach':  'text-sky-600 bg-sky-50',
  'Sales Strategy': 'text-blue-600 bg-blue-50',
  'Leadership':     'text-violet-600 bg-violet-50',
  'B2B Growth':     'text-green-600 bg-green-50',
  'Case Study':     'text-orange-600 bg-orange-50',
}

export default function BlogPreview({ data }: Props) {
  const posts = (data as any[]).filter(p => p.status === 'published' || !p.status).slice(0, 3)
  const [featured, ...rest] = posts

  return (
    <section id="blog" className="bg-white py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-blue-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Insights</span>
            </div>
            <h2 className="text-4xl font-black text-slate-900 sm:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              Latest Writing
            </h2>
          </div>
          <Link href="/blog" className="btn-outline text-sm">View All Posts →</Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-slate-400 text-center py-12">No posts published yet.</p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-5">

            {/* Featured post */}
            {featured && (
              <Link href={`/blog/${featured.slug}`}
                className="group lg:col-span-3 overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 flex flex-col transition hover:shadow-xl hover:-translate-y-0.5">
                {featured.coverImage ? (
                  <div className="relative h-64 overflow-hidden">
                    <Image src={featured.coverImage} alt={featured.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="h-3 bg-gradient-to-r from-blue-600 to-cyan-400" />
                )}
                <div className="flex flex-1 flex-col p-8">
                  <span className={`mb-4 self-start rounded-full px-3 py-1 text-xs font-bold ${CAT_COLORS[featured.category] ?? 'bg-slate-100 text-slate-600'}`}>
                    {featured.category}
                  </span>
                  <h3 className="flex-1 text-2xl font-black leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                    {featured.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500 line-clamp-3">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <p className="text-xs text-slate-400">{featured.publishedAt}</p>
                    <span className="text-xs font-semibold text-blue-600 group-hover:underline">Read more →</span>
                  </div>
                </div>
              </Link>
            )}

            {/* Side posts */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {rest.map(post => (
                <Link href={`/blog/${post.slug}`} key={post.id}
                  className="group flex gap-5 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 p-6 transition hover:shadow-md hover:-translate-y-0.5">
                  {post.coverImage && (
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-col justify-between min-w-0">
                    <div>
                      <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${CAT_COLORS[post.category] ?? 'bg-slate-100 text-slate-600'}`}>
                        {post.category}
                      </span>
                      <h3 className="text-sm font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">{post.publishedAt}</p>
                  </div>
                </Link>
              ))}

              <Link href="/blog"
                className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 p-6 text-sm font-semibold text-slate-400 transition hover:border-blue-300 hover:text-blue-600">
                View all posts →
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
