import { useEffect, useState } from 'react'
import { useContent } from '../../hooks/useContent'
import SaveBar from '../../components/ui/SaveBar'
import { Field, Select } from '../../components/ui/Field'
import ImageUploader from '../../components/ui/ImageUploader'

type Post = {
  id: string; slug: string; title: string; excerpt: string; content: string
  category: string; publishedAt: string; status: string
  coverImage: string; uploadedAt: string
}

const blank = (): Post => ({
  id: Date.now().toString(),
  slug: '', title: '', excerpt: '', content: '',
  category: 'Sales Strategy',
  publishedAt: new Date().toISOString().split('T')[0],
  status: 'draft',
  coverImage: '',
  uploadedAt: '', // set to now on first save
})

export default function BlogEditor() {
  const { data, loading, saving, saved, save } = useContent<Post[]>('blog')
  const [items, setItems] = useState<Post[]>([])
  const [editing, setEditing] = useState<Post | null>(null)

  useEffect(() => { if (data) setItems(data) }, [data])
  if (loading) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function saveItem(p: Post) {
    const isNew = !items.find((i) => i.id === p.id)
    // uploadedAt is set once when first saved — never overwritten
    const final: Post = {
      ...p,
      uploadedAt: p.uploadedAt || new Date().toISOString(),
    }
    const next = isNew
      ? [...items, final]
      : items.map((i) => (i.id === final.id ? final : i))
    setItems(next); save(next); setEditing(null)
  }

  function remove(id: string) {
    if (!confirm('Delete this post?')) return
    const next = items.filter((i) => i.id !== id)
    setItems(next); save(next)
  }

  if (editing) return <PostForm item={editing} onSave={saveItem} onCancel={() => setEditing(null)} saving={saving} />

  const statusBadge = (s: string) =>
    s === 'published' ? 'bg-green-500/20 text-green-400' :
    s === 'draft'     ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-slate-500/20 text-slate-400'

  function timeAgo(iso: string): string {
    if (!iso) return 'Not posted yet'
    const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
    if (diff < 60)   return `${diff}s ago`
    const m = Math.floor(diff / 60); if (m < 60) return `${m}m ago`
    const h = Math.floor(m / 60);    if (h < 24) return `${h}h ago`
    const d = Math.floor(h / 24);    if (d < 30) return `${d}d ago`
    const mo = Math.floor(d / 30);   if (mo < 12) return `${mo}mo ago`
    return `${Math.floor(mo / 12)}y ago`
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Blog Posts</h1>
          <p className="mt-1 text-gray-400">{items.length} posts</p>
        </div>
        <button
          onClick={() => setEditing(blank())}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition"
        >
          + New Post
        </button>
      </div>

      <SaveBar saving={saving} saved={saved} onSave={() => save(items)} />

      <div className="space-y-3">
        {items.length === 0 && (
          <div className="rounded-xl border border-dashed border-white/10 py-16 text-center text-gray-500">
            No posts yet. Click <strong className="text-gray-300">+ New Post</strong> to get started.
          </div>
        )}
        {items.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20">
            {/* Thumbnail */}
            <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-white/5">
              {p.coverImage
                ? <img src={p.coverImage} alt="" className="h-full w-full object-cover" />
                : <div className="flex h-full w-full items-center justify-center text-2xl">✍️</div>}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-white truncate">{p.title || 'Untitled'}</span>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadge(p.status)}`}>{p.status}</span>
                {!p.coverImage && (
                  <span className="shrink-0 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 text-xs text-yellow-400">No banner</span>
                )}
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-500">
                <span>{p.category}</span>
                <span>·</span>
                {/* Real-time age shown here too */}
                <span className="text-blue-400">{timeAgo(p.uploadedAt)}</span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {p.status === 'published' && p.slug && (
                <a
                  href={`http://localhost:3000/blog/${p.slug}`}
                  target="_blank" rel="noreferrer"
                  className="flex items-center gap-1 rounded-lg border border-green-500/30 px-3 py-1.5 text-xs text-green-400 hover:bg-green-500/10 transition"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  Preview
                </a>
              )}
              <button onClick={() => setEditing({ ...p, coverImage: p.coverImage ?? '', uploadedAt: p.uploadedAt ?? '' })} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:bg-white/5 transition">Edit</button>
              <button onClick={() => remove(p.id)} className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10 transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Convert any text to a URL-safe slug
function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80)
}

function PostForm({ item, onSave, onCancel, saving }: {
  item: Post; onSave: (p: Post) => void; onCancel: () => void; saving: boolean
}) {
  const [form, setForm] = useState<Post>({ ...item, coverImage: item.coverImage ?? '', uploadedAt: item.uploadedAt ?? '' })
  const [slugEdited, setSlugEdited] = useState(!!item.slug)

  function setTitle(v: string) {
    setForm((p) => ({
      ...p,
      title: v,
      // Auto-fill slug from title only if user hasn't manually edited it
      slug: slugEdited ? p.slug : toSlug(v),
    }))
  }

  function setSlug(v: string) {
    setSlugEdited(true)
    setForm((p) => ({ ...p, slug: toSlug(v) }))
  }

  const set = (k: keyof Post) => (v: any) => setForm((p) => ({ ...p, [k]: v }))

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="text-sm text-gray-400 hover:text-white transition">← Back</button>
          <h1 className="text-2xl font-bold">{item.title ? 'Edit' : 'New'} Post</h1>
        </div>
        {form.status === 'published' && form.slug && (
          <a
            href={`http://localhost:3000/blog/${form.slug}`}
            target="_blank" rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400 hover:bg-green-500/20 transition"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            View on Website
          </a>
        )}
      </div>

      {/* Upload time info banner */}
      {form.uploadedAt && (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-5 py-3 text-sm text-blue-300">
          <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>
            First posted: <strong>{new Date(form.uploadedAt).toLocaleString()}</strong>
            &nbsp;—&nbsp;Upload time is set once and never changes on re-saves.
          </span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Banner */}
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-base font-semibold text-white">Blog Banner</h2>
          <ImageUploader
            value={form.coverImage}
            onChange={set('coverImage')}
            label="Banner / Cover Image"
            recommendedSize={{ width: 1200, height: 630, format: 'JPG / PNG', note: 'Shown at top of post & on listing cards' }}
          />
          <p className="text-xs text-gray-600">Wide landscape image. Cropped 16:9 on cards, full-width on post page.</p>
        </div>

        {/* Text fields */}
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6 lg:col-span-2">
          <h2 className="text-base font-semibold text-white">Post Details</h2>
          <Field label="Title" value={form.title} onChange={setTitle} placeholder="The Cold Email Framework That Gets 35%+ Reply Rates" />

          {/* Slug with live preview */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400">
              Slug (URL) — auto-generated from title
            </label>
            <div className="flex items-center overflow-hidden rounded-lg border border-white/10 bg-white/5 focus-within:border-blue-500">
              <span className="shrink-0 pl-3 text-xs text-gray-600">yoursite.com/blog/</span>
              <input
                value={form.slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="auto-generated"
                className="flex-1 bg-transparent px-2 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>
            {form.slug && (
              <p className="mt-1 text-xs text-gray-600">
                URL: <span className="text-blue-400">localhost:3000/blog/{form.slug}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" value={form.category} onChange={set('category')} options={['Sales Strategy', 'Software Sales', 'SaaS Growth', 'Leadership', 'Revenue Operations', 'Personal']} />
            <Select label="Status" value={form.status} onChange={set('status')} options={['draft', 'published']} />
          </div>

          {form.status === 'draft' && (
            <div className="flex items-center gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-2.5 text-xs text-yellow-400">
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Draft — this post won't appear on your website until you change status to <strong className="ml-1">published</strong>.
            </div>
          )}

          <Field label="Publish Date" value={form.publishedAt} onChange={set('publishedAt')} type="date" />
          <Field label="Excerpt (shown on listing + SEO)" value={form.excerpt} onChange={set('excerpt')} multiline rows={3} placeholder="A short 1–2 sentence summary that appears on the blog listing page and in search results…" />
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400">Full Content</label>
            <textarea
              value={form.content}
              onChange={(e) => set('content')(e.target.value)}
              rows={16}
              placeholder={`Write your blog post here.\n\nLeave a blank line between paragraphs.\n\nYou can use:\n# Heading\n## Sub-heading\n**bold text**\n- bullet point`}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 font-mono text-sm text-white placeholder-gray-700 focus:border-blue-500 focus:outline-none"
            />
            <p className="mt-1.5 text-xs text-gray-600">Tip: blank line = new paragraph · # for headings · **bold** · - for bullet lists</p>
          </div>

          <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
            <button onClick={onCancel} className="rounded-lg border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5 transition">Cancel</button>
            <button
              onClick={() => {
                if (!form.slug) { alert('Please add a title first — the slug will be auto-generated.'); return }
                onSave(form)
              }}
              disabled={saving}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 transition"
            >
              {saving ? 'Saving…' : form.status === 'published' ? '🚀 Publish Post' : 'Save Draft'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
