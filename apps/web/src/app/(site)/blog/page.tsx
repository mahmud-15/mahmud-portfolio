import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getContent } from '@/lib/content'


export const metadata: Metadata = { title: 'Blog' }
export const dynamic = 'force-dynamic'

const catColors: Record<string, string> = {
  'Cold Outreach':  'bg-sky-100 text-sky-700',
  'Sales Strategy': 'bg-blue-100 text-blue-700',
  'Leadership':     'bg-violet-100 text-violet-700',
  'B2B Growth':     'bg-green-100 text-green-700',
  'Case Study':     'bg-orange-100 text-orange-700',
  'Personal':       'bg-pink-100 text-pink-700',
}

export default async function BlogPage() {
  const posts = ((await getContent()).blog as any[]).filter((p) => p.status === 'published' || !p.status)

  return (
    <main className="pt-20">
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }} className="py-24 text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <span className="section-label text-blue-400">Insights</span>
          <h1 className="mt-2 text-5xl font-bold">Sales Playbook</h1>
          <p className="mt-4 text-lg text-slate-300">Practical frameworks, tactics, and lessons from the trenches.</p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          {posts.length === 0 ? (
            <p className="text-center text-slate-400">No posts published yet.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post: any) => (
                <Link href={`/blog/${post.slug}`} key={post.id} className="group card flex flex-col overflow-hidden">

                  {/* Banner image or thin gradient strip */}
                  {post.coverImage ? (
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image src={post.coverImage} alt={post.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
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
                    <h2 className="flex-1 text-lg font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-500 line-clamp-3">{post.excerpt}</p>

                    <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-400">
                      {post.publishedAt}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
