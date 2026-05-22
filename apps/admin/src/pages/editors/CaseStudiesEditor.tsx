import { useEffect, useState } from 'react'
import { useContent } from '../../hooks/useContent'
import SaveBar from '../../components/ui/SaveBar'
import { Field, Select } from '../../components/ui/Field'
import ImageUploader from '../../components/ui/ImageUploader'

type Metric = { prefix: string; value: string; suffix: string; label: string }
type CS = { id: string; slug: string; title: string; client: string; industry: string; coverImage: string; summary: string; challenge: string; strategy: string; results: string; metrics: Metric[]; tags: string[]; featured: boolean }

const blank = (): CS => ({
  id: Date.now().toString(), slug: '', title: '', client: '', industry: 'SaaS', coverImage: '',
  summary: '', challenge: '', strategy: '', results: '',
  metrics: [{ prefix: '$', value: '', suffix: 'M', label: '' }],
  tags: [], featured: false,
})

export default function CaseStudiesEditor() {
  const { data, loading, saving, saved, save } = useContent<CS[]>('caseStudies')
  const [items, setItems] = useState<CS[]>([])
  const [editing, setEditing] = useState<CS | null>(null)

  useEffect(() => { if (data) setItems(data) }, [data])
  if (loading) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function saveItem(c: CS) {
    const next = items.find((i) => i.id === c.id) ? items.map((i) => (i.id === c.id ? c : i)) : [...items, c]
    setItems(next); save(next); setEditing(null)
  }

  function remove(id: string) {
    if (!confirm('Delete?')) return
    const next = items.filter((i) => i.id !== id); setItems(next); save(next)
  }

  if (editing) return <CSForm item={editing} onSave={saveItem} onCancel={() => setEditing(null)} saving={saving} />

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div><h1 className="text-3xl font-bold">Case Studies</h1><p className="mt-1 text-gray-400">{items.length} case studies</p></div>
        <button onClick={() => setEditing(blank())} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition">+ New Case Study</button>
      </div>
      <SaveBar saving={saving} saved={saved} onSave={() => save(items)} />
      <div className="space-y-3">
        {items.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-5">
            <div>
              <div className="font-semibold text-white">{c.title || 'Untitled'}</div>
              <div className="mt-0.5 text-sm text-gray-400">{c.client} · {c.industry}</div>
              <div className="mt-2 flex gap-2">
                {c.featured && <span className="rounded-full bg-yellow-500/20 px-2.5 py-0.5 text-xs text-yellow-400">Featured</span>}
                {c.tags.map((t) => <span key={t} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-gray-400">{t}</span>)}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {c.slug && (
                <a
                  href={`http://localhost:3000/work/${c.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 rounded-lg border border-green-500/30 px-3 py-1.5 text-xs text-green-400 hover:bg-green-500/10 transition"
                  title="Preview on website"
                >
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Preview
                </a>
              )}
              <button onClick={() => setEditing(c)} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:bg-white/5 transition">Edit</button>
              <button onClick={() => remove(c.id)} className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10 transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CSForm({ item, onSave, onCancel, saving }: { item: CS; onSave: (c: CS) => void; onCancel: () => void; saving: boolean }) {
  const [form, setForm] = useState(item)
  const set = (k: keyof CS) => (v: any) => setForm((p) => ({ ...p, [k]: v }))

  function setMetric(i: number, k: keyof Metric, v: string) {
    setForm((p) => { const m = [...p.metrics]; m[i] = { ...m[i], [k]: v }; return { ...p, metrics: m } })
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="text-sm text-gray-400 hover:text-white transition">← Back</button>
          <h1 className="text-2xl font-bold">{item.title ? 'Edit' : 'New'} Case Study</h1>
        </div>
        {form.slug && (
          <a
            href={`http://localhost:3000/work/${form.slug}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm font-medium text-green-400 hover:bg-green-500/20 transition"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            View on Website
          </a>
        )}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
          <Field label="Title" value={form.title} onChange={set('title')} />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Slug (URL)" value={form.slug} onChange={set('slug')} hint="e.g. saas-pipeline-rebuild" />
            <Field label="Client Name" value={form.client} onChange={set('client')} />
          </div>
          <Select label="Industry" value={form.industry} onChange={set('industry')} options={['SaaS', 'Agency', 'E-commerce', 'Healthcare', 'Finance', 'Other']} />
          <Field label="Summary" value={form.summary} onChange={set('summary')} multiline rows={3} />
          <Field label="Challenge" value={form.challenge} onChange={set('challenge')} multiline rows={3} />
          <Field label="Strategy" value={form.strategy} onChange={set('strategy')} multiline rows={3} />
          <Field label="Results" value={form.results} onChange={set('results')} multiline rows={3} />
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400">Tags (comma-separated)</label>
            <input value={form.tags.join(', ')} onChange={(e) => set('tags')(e.target.value.split(',').map((t) => t.trim()) as any)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none" />
          </div>
          <label className="flex items-center gap-3">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))} className="h-4 w-4 rounded" />
            <span className="text-sm text-gray-300">Featured on homepage</span>
          </label>
        </div>

        <div className="space-y-6 rounded-xl border border-white/10 bg-white/5 p-6">
          <ImageUploader
            value={form.coverImage}
            onChange={set('coverImage')}
            label="Cover Image"
            recommendedSize={{
              width: 1200,
              height: 630,
              format: 'JPG / PNG',
              note: 'Shown as card header background (16:9 ratio)',
            }}
          />
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Key Metrics</label>
              <button onClick={() => setForm((p) => ({ ...p, metrics: [...p.metrics, { prefix: '', value: '', suffix: '', label: '' }] }))}
                className="rounded-lg bg-blue-600/20 px-3 py-1 text-xs text-blue-400 hover:bg-blue-600/40 transition">+ Add</button>
            </div>
            <div className="space-y-3">
              {form.metrics.map((m, i) => (
                <div key={i} className="grid grid-cols-4 gap-2">
                  {(['prefix', 'value', 'suffix', 'label'] as const).map((k) => (
                    <input key={k} value={m[k]} onChange={(e) => setMetric(i, k, e.target.value)} placeholder={k}
                      className="rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-xs text-white focus:border-blue-500 focus:outline-none" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-3">
        <button onClick={onCancel} className="rounded-lg border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5 transition">Cancel</button>
        <button onClick={() => onSave(form)} disabled={saving} className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 transition">
          {saving ? 'Saving…' : 'Save Case Study'}
        </button>
      </div>
    </div>
  )
}
