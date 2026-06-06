import { useEffect, useState } from 'react'
import { useContent } from '../../hooks/useContent'
import SaveBar from '../../components/ui/SaveBar'
import { Field } from '../../components/ui/Field'

type Service = { id: string; icon: string; title: string; short: string; deliverables: string[] }
const blank = (): Service => ({ id: Date.now().toString(), icon: '🎯', title: '', short: '', deliverables: [''] })

export default function ServicesEditor() {
  const { data, loading, saving, saved, save } = useContent<Service[]>('services')
  const [items, setItems] = useState<Service[]>([])
  const [editing, setEditing] = useState<Service | null>(null)

  useEffect(() => { if (data) setItems(data) }, [data])
  if (loading) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function openNew() { setEditing(blank()) }
  function openEdit(s: Service) { setEditing({ ...s, deliverables: [...s.deliverables] }) }

  function saveItem(s: Service) {
    const next = items.find((i) => i.id === s.id)
      ? items.map((i) => (i.id === s.id ? s : i))
      : [...items, s]
    setItems(next)
    save(next)
    setEditing(null)
  }

  function remove(id: string) {
    if (!confirm('Delete this service?')) return
    const next = items.filter((i) => i.id !== id)
    setItems(next)
    save(next)
  }

  if (editing) return <ServiceForm item={editing} onSave={saveItem} onCancel={() => setEditing(null)} saving={saving} />

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Services</h1>
          <p className="mt-1 text-gray-400">{items.length} services</p>
        </div>
        <button onClick={openNew} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition">+ New Service</button>
      </div>

      <SaveBar saving={saving} saved={saved} onSave={() => save(items)} />

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((s) => (
          <div key={s.id} className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="font-semibold text-white">{s.title}</div>
                  <div className="mt-0.5 text-sm text-gray-400 line-clamp-2">{s.short}</div>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => openEdit(s)} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:bg-white/5 transition">Edit</button>
                <button onClick={() => remove(s.id)} className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10 transition">Delete</button>
              </div>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.deliverables.map((d) => (
                <span key={d} className="rounded-full bg-blue-500/10 px-2.5 py-0.5 text-xs text-blue-400">{d}</span>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function ServiceForm({ item, onSave, onCancel, saving }: { item: Service; onSave: (s: Service) => void; onCancel: () => void; saving: boolean }) {
  const [form, setForm] = useState(item)
  const set = (k: keyof Service) => (v: string) => setForm((p) => ({ ...p, [k]: v }))

  function setDeliverable(i: number, v: string) {
    setForm((p) => { const d = [...p.deliverables]; d[i] = v; return { ...p, deliverables: d } })
  }

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <button onClick={onCancel} className="text-sm text-gray-400 hover:text-white transition">← Back</button>
        <h1 className="text-2xl font-bold">{item.title ? 'Edit' : 'New'} Service</h1>
      </div>
      <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="grid grid-cols-2 gap-5">
          <Field label="Icon (emoji)" value={form.icon} onChange={set('icon')} placeholder="🎯" />
          <Field label="Title" value={form.title} onChange={set('title')} placeholder="Software Sales Strategy" />
        </div>
        <Field label="Short Description" value={form.short} onChange={set('short')} multiline rows={2} placeholder="End-to-end sales systems..." />
        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Deliverables</label>
            <button onClick={() => setForm((p) => ({ ...p, deliverables: [...p.deliverables, ''] }))}
              className="rounded-lg bg-blue-600/20 px-3 py-1 text-xs font-semibold text-blue-400 hover:bg-blue-600/40 transition">+ Add</button>
          </div>
          <div className="space-y-2">
            {form.deliverables.map((d, i) => (
              <div key={i} className="flex gap-2">
                <input value={d} onChange={(e) => setDeliverable(i, e.target.value)} placeholder={`Deliverable ${i + 1}`}
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
                <button onClick={() => setForm((p) => ({ ...p, deliverables: p.deliverables.filter((_, idx) => idx !== i) }))}
                  className="rounded-lg border border-red-500/30 px-2 text-red-400 hover:bg-red-500/10 transition">✕</button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
          <button onClick={onCancel} className="rounded-lg border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5 transition">Cancel</button>
          <button onClick={() => onSave(form)} disabled={saving} className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 transition">
            {saving ? 'Saving…' : 'Save Service'}
          </button>
        </div>
      </div>
    </div>
  )
}
