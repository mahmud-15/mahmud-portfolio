import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getContent } from '@/lib/content'

export const dynamic = 'force-dynamic'

interface Post {
  id: string; slug: string; title: string; excerpt: string; content: string
  category: string; publishedAt: string; status: string
  coverImage: string; uploadedAt: string
}

function getPosts(): Post[] {
  return getContent().blog as Post[]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPosts().find((p) => p.slug === params.slug)
  return { title: post?.title ?? 'Blog Post', description: post?.excerpt }
}

const catColors: Record<string, string> = {
  'Cold Outreach':  'bg-sky-100 text-sky-700',
  'Sales Strategy': 'bg-blue-100 text-blue-700',
  'Leadership':     'bg-violet-100 text-violet-700',
  'B2B Growth':     'bg-green-100 text-green-700',
  'Case Study':     'bg-orange-100 text-orange-700',
  'Personal':       'bg-pink-100 text-pink-700',
}

// Convert plain text with basic markdown to HTML elements
function renderContent(content: string) {
  if (!content?.trim()) return null

  return content.split(/\n/).reduce<React.ReactNode[]>((acc, line, i) => {
    const trimmed = line.trim()

    if (trimmed.startsWith('# ')) {
      acc.push(<h2 key={i} className="mt-8 mb-3 text-2xl font-bold text-slate-900">{trimmed.slice(2)}</h2>)
    } else if (trimmed.startsWith('## ')) {
      acc.push(<h3 key={i} className="mt-6 mb-2 text-xl font-bold text-slate-800">{trimmed.slice(3)}</h3>)
    } else if (trimmed.startsWith('### ')) {
      acc.push(<h4 key={i} className="mt-5 mb-2 text-lg font-bold text-slate-800">{trimmed.slice(4)}</h4>)
    } else if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
      acc.push(
        <li key={i} className="flex items-start gap-2.5 text-slate-600 leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
          <span dangerouslySetInnerHTML={{ __html: formatInline(trimmed.slice(2)) }} />
        </li>
      )
    } else if (trimmed === '') {
      // Blank line → paragraph break
      acc.push(<div key={i} className="mt-4" />)
    } else {
      acc.push(
        <p key={i} className="text-slate-600 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
        />
      )
    }
    return acc
  }, [])
}

// Handle **bold**, *italic*, `code` inline
function formatInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-slate-800">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-blue-700">$1</code>')
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const posts = getPosts()
  const post  = posts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const related = posts
    .filter((p) => p.slug !== post.slug && p.category === post.category && p.status === 'published')
    .slice(0, 3)

  const contentNodes = renderContent(post.content)
  const isDraft = post.status !== 'published'

  return (
    <main className="pt-20">
      {/* Draft banner */}
      {isDraft && (
        <div className="bg-yellow-500 px-6 py-2 text-center text-sm font-semibold text-yellow-900">
          ⚠️ Draft — this post is not published. Only visible by direct URL.
        </div>
      )}

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)' }} className="py-20 text-white">
        <div className="mx-auto max-w-3xl px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition mb-6">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${catColors[post.category] ?? 'bg-slate-700 text-slate-300'}`}>
              {post.category}
            </span>
            <span className="text-sm text-slate-400">{post.publishedAt}</span>
          </div>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl text-balance">{post.title}</h1>
          {post.excerpt && (
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{post.excerpt}</p>
          )}
        </div>
      </section>

      {/* Banner image */}
      {post.coverImage && (
        <div className="relative h-72 w-full overflow-hidden sm:h-96">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>
      )}

      {/* Article body */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          {contentNodes && contentNodes.length > 0 ? (
            <div className="space-y-4">{contentNodes}</div>
          ) : (
            <p className="text-slate-500 italic">No content yet. Edit this post in the admin panel to add content.</p>
          )}

          {/* Tags / back row */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-8">
            <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${catColors[post.category] ?? 'bg-slate-100 text-slate-600'}`}>
              {post.category}
            </span>
            <Link href="/blog" className="btn-outline text-sm">← All Posts</Link>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-8 text-2xl font-bold text-slate-900">More in {post.category}</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} href={`/blog/${r.slug}`} className="group card overflow-hidden flex flex-col">
                  <div className="h-1 bg-gradient-to-r from-blue-500 to-cyan-400" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-bold leading-snug text-slate-900 group-hover:text-blue-600 transition-colors">{r.title}</h3>
                    <p className="mt-2 text-sm text-slate-500 line-clamp-2 flex-1">{r.excerpt}</p>
                    <div className="mt-4 text-xs font-medium text-blue-600">{r.publishedAt} →</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-blue-950 p-10 text-center">
            <h2 className="text-2xl font-bold text-white">Want results like these for your team?</h2>
            <p className="mt-3 text-slate-400">Let's talk about your sales challenges.</p>
            <Link href="/#contact" className="btn-primary mt-6 inline-flex">
              Book a Free Strategy Call →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
