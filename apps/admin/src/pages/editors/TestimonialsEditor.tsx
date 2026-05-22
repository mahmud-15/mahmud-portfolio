import { useEffect, useState } from 'react'
import { useContent } from '../../hooks/useContent'
import SaveBar from '../../components/ui/SaveBar'
import { Field, Select } from '../../components/ui/Field'
import ImageUploader from '../../components/ui/ImageUploader'

type T = { id: string; name: string; role: string; company: string; photo: string; quote: string; rating: number; source: string }
const blank = (): T => ({ id: Date.now().toString(), name: '', role: '', company: '', photo: '', quote: '', rating: 5, source: 'Direct' })

export default function TestimonialsEditor() {
  const { data, loading, saving, saved, save } = useContent<T[]>('testimonials')
  const [items, setItems] = useState<T[]>([])
  const [editing, setEditing] = useState<T | null>(null)

  useEffect(() => { if (data) setItems(data) }, [data])
  if (loading) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function saveItem(t: T) {
    const next = items.find((i) => i.id === t.id) ? items.map((i) => (i.id === t.id ? t : i)) : [...items, t]
    setItems(next); save(next); setEditing(null)
  }

  function remove(id: string) {
    if (!confirm('Delete?')) return
    const next = items.filter((i) => i.id !== id); setItems(next); save(next)
  }

  if (editing) return <TestimonialForm item={editing} onSave={saveItem} onCancel={() => setEditing(null)} saving={saving} />

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div><h1 className="text-3xl font-bold">Testimonials</h1><p className="mt-1 text-gray-400">{items.length} testimonials</p></div>
        <button onClick={() => setEditing(blank())} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition">+ Add Testimonial</button>
      </div>
      <SaveBar saving={saving} saved={saved} onSave={() => save(items)} />
      <div className="space-y-3">
        {items.map((t) => (
          <div key={t.id} className="flex items-start justify-between rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-lg font-bold text-white">
                {t.photo ? <img src={t.photo} className="h-full w-full rounded-full object-cover" /> : t.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-white">{t.name} <span className="text-gray-500 text-sm font-normal">— {t.role}, {t.company}</span></div>
                <div className="mt-1 text-sm text-gray-400 line-clamp-2">"{t.quote}"</div>
                <div className="mt-2 flex gap-2">
                  <span className="text-yellow-400 text-xs">{'★'.repeat(t.rating)}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-gray-400">{t.source}</span>
                </div>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => setEditing(t)} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:bg-white/5 transition">Edit</button>
              <button onClick={() => remove(t.id)} className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10 transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TestimonialForm({ item, onSave, onCancel, saving }: { item: T; onSave: (t: T) => void; onCancel: () => void; saving: boolean }) {
  const [form, setForm] = useState(item)
  const set = (k: keyof T) => (v: string) => setForm((p) => ({ ...p, [k]: v }))

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <button onClick={onCancel} className="text-sm text-gray-400 hover:text-white transition">← Back</button>
        <h1 className="text-2xl font-bold">{item.name ? 'Edit' : 'New'} Testimonial</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Name" value={form.name} onChange={set('name')} />
            <Field label="Role" value={form.role} onChange={set('role')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Company" value={form.company} onChange={set('company')} />
            <Select label="Source" value={form.source} onChange={set('source')} options={['Direct', 'LinkedIn', 'Fiverr', 'Upwork']} />
          </div>
          <Field label="Quote" value={form.quote} onChange={set('quote')} multiline rows={5} />
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400">Rating</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => setForm((p) => ({ ...p, rating: n }))}
                  className={`rounded-lg px-3 py-2 text-sm transition ${form.rating >= n ? 'bg-yellow-500 text-white' : 'border border-white/10 text-gray-400 hover:border-yellow-500'}`}>
                  ★
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <ImageUploader
            value={form.photo}
            onChange={set('photo')}
            label="Client Photo"
            recommendedSize={{
              width: 200,
              height: 200,
              format: 'JPG / PNG',
              note: 'Square · cropped into a circle avatar',
            }}
          />
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-3">
        <button onClick={onCancel} className="rounded-lg border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5 transition">Cancel</button>
        <button onClick={() => onSave(form)} disabled={saving} className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 transition">
          {saving ? 'Saving…' : 'Save Testimonial'}
        </button>
      </div>
    </div>
  )
}
