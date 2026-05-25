'use client'
import { useEffect, useState } from 'react'
import { useAdminContent } from '@/hooks/useAdminContent'
import SaveBar from '@/components/admin/SaveBar'
import { Field } from '@/components/admin/Field'

type Exp = { id: string; role: string; company: string; startDate: string; endDate: string; current: boolean; description: string; achievements: string[]; skills: string[] }
const blank = (): Exp => ({ id: Date.now().toString(), role: '', company: '', startDate: '', endDate: '', current: false, description: '', achievements: [''], skills: [] })

export default function ExperienceEditor() {
  const { data, loading, saving, saved, save } = useAdminContent<Exp[]>('experience')
  const [items, setItems] = useState<Exp[]>([])
  const [editing, setEditing] = useState<Exp | null>(null)

  useEffect(() => { if (data) setItems(data) }, [data])
  if (loading) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function saveItem(e: Exp) {
    const next = items.find((i) => i.id === e.id) ? items.map((i) => (i.id === e.id ? e : i)) : [...items, e]
    setItems(next); save(next); setEditing(null)
  }

  function remove(id: string) {
    if (!confirm('Delete?')) return
    const next = items.filter((i) => i.id !== id); setItems(next); save(next)
  }

  if (editing) return <ExpForm item={editing} onSave={saveItem} onCancel={() => setEditing(null)} saving={saving} />

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div><h1 className="text-3xl font-bold">Experience</h1><p className="mt-1 text-gray-400">{items.length} entries</p></div>
        <button onClick={() => setEditing(blank())} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition">+ Add Position</button>
      </div>
      <SaveBar saving={saving} saved={saved} onSave={() => save(items)} />
      <div className="space-y-3">
        {items.map((e, i) => (
          <div key={e.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white ${i === 0 ? 'bg-blue-600' : 'bg-slate-600'}`}>{String(i + 1).padStart(2, '0')}</div>
              <div>
                <div className="font-semibold text-white">{e.role}</div>
                <div className="text-sm text-gray-400">{e.company} · {e.startDate} — {e.current ? 'Present' : e.endDate}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setEditing(e)} className="rounded-lg border border-white/10 px-3 py-1.5 text-xs hover:bg-white/5 transition">Edit</button>
              <button onClick={() => remove(e.id)} className="rounded-lg border border-red-500/30 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/10 transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ExpForm({ item, onSave, onCancel, saving }: { item: Exp; onSave: (e: Exp) => void; onCancel: () => void; saving: boolean }) {
  const [form, setForm] = useState(item)
  const set = (k: keyof Exp) => (v: any) => setForm((p) => ({ ...p, [k]: v }))

  return (
    <div>
      <div className="mb-6 flex items-center gap-4">
        <button onClick={onCancel} className="text-sm text-gray-400 hover:text-white">← Back</button>
        <h1 className="text-2xl font-bold">{item.role ? 'Edit' : 'New'} Position</h1>
      </div>
      <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="grid grid-cols-2 gap-4">
          <Field label="Job Title" value={form.role} onChange={set('role')} />
          <Field label="Company" value={form.company} onChange={set('company')} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Field label="Start Year" value={form.startDate} onChange={set('startDate')} placeholder="2021" />
          <Field label="End Year" value={form.endDate} onChange={set('endDate')} placeholder="2023" />
          <div className="flex items-end pb-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.current} onChange={(e) => setForm((p) => ({ ...p, current: e.target.checked }))} className="h-4 w-4 rounded" />
              <span className="text-sm text-gray-300">Current Role</span>
            </label>
          </div>
        </div>
        <Field label="Description" value={form.description} onChange={set('description')} multiline rows={3} />
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Key Achievements</label>
            <button onClick={() => setForm((p) => ({ ...p, achievements: [...p.achievements, ''] }))} className="rounded-lg bg-blue-600/20 px-3 py-1 text-xs text-blue-400 hover:bg-blue-600/40 transition">+ Add</button>
          </div>
          {form.achievements.map((a, i) => (
            <div key={i} className="mb-2 flex gap-2">
              <input value={a} onChange={(e) => { const arr = [...form.achievements]; arr[i] = e.target.value; setForm((p) => ({ ...p, achievements: arr })) }}
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
              <button onClick={() => setForm((p) => ({ ...p, achievements: p.achievements.filter((_, idx) => idx !== i) }))} className="rounded-lg border border-red-500/30 px-2 text-red-400 hover:bg-red-500/10">✕</button>
            </div>
          ))}
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400">Skills (comma-separated)</label>
          <input value={form.skills.join(', ')} onChange={(e) => setForm((p) => ({ ...p, skills: e.target.value.split(',').map((s) => s.trim()) }))}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none" />
        </div>
        <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
          <button onClick={onCancel} className="rounded-lg border border-white/10 px-5 py-2.5 text-sm hover:bg-white/5">Cancel</button>
          <button onClick={() => onSave(form)} disabled={saving} className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50">
            {saving ? 'Saving…' : 'Save Position'}
          </button>
        </div>
      </div>
    </div>
  )
}
