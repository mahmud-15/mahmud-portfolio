import Link from 'next/link'
import Image from 'next/image'

interface Post {
  id: string; slug: string; title: string; excerpt: string
  category: string; publishedAt: string; coverImage?: string
}
interface Props { data: Post[] }

const catColors: Record<string, string> = {
  'Cold Outreach':  'bg-sky-100 text-sky-700',
  'Sales Strategy': 'bg-blue-100 text-blue-700',
  'Leadership':     'bg-violet-100 text-violet-700',
  'B2B Growth':     'bg-green-100 text-green-700',
  'Case Study':     'bg-orange-100 text-orange-700',
  'Personal':       'bg-pink-100 text-pink-700',
}

export default function BlogPreview({ data }: Props) {
  const posts = (data as any[]).filter((p) => p.status === 'published' || !p.status).slice(0, 3)

  return (
    <section id="blog" className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="section-label">Insights</span>
            <h2 className="section-title">Latest Writing</h2>
          </div>
          <Link href="/blog" className="btn-outline text-sm">View All Posts →</Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {posts.map((post) => (
            <Link href={`/blog/${post.slug}`} key={post.id} className="group card flex flex-col overflow-hidden">

              {post.coverImage ? (
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400" />
              )}

              <div className="flex flex-1 flex-col p-7">
                <div className="mb-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${catColors[post.category] ?? 'bg-slate-100 text-slate-600'}`}>
                    {post.category}
                  </span>
                </div>
                <h3 className="flex-1 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500 line-clamp-3">{post.excerpt}</p>
                <div className="mt-6 border-t border-slate-100 pt-5 text-xs text-slate-400">
                  {post.publishedAt}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="btn-primary"
          >
            View All Blog Posts
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  )
}
