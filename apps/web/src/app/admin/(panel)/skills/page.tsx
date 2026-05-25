'use client'
import { useEffect, useState } from 'react'
import { useAdminContent } from '@/hooks/useAdminContent'
import SaveBar from '@/components/admin/SaveBar'

type SkillGroup = { category: string; items: string[] }

export default function SkillsEditor() {
  const { data, loading, saving, saved, save } = useAdminContent<SkillGroup[]>('skills')
  const [groups, setGroups] = useState<SkillGroup[]>([])

  useEffect(() => { if (data) setGroups(data) }, [data])
  if (loading) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function setItem(gi: number, si: number, val: string) {
    setGroups((prev) => { const g = prev.map((x) => ({ ...x, items: [...x.items] })); g[gi].items[si] = val; return g })
  }
  function addItem(gi: number) {
    setGroups((prev) => { const g = prev.map((x) => ({ ...x, items: [...x.items] })); g[gi].items.push(''); return g })
  }
  function removeItem(gi: number, si: number) {
    setGroups((prev) => { const g = prev.map((x) => ({ ...x, items: [...x.items] })); g[gi].items.splice(si, 1); return g })
  }
  function addGroup() { setGroups((prev) => [...prev, { category: 'New Category', items: [] }]) }
  function removeGroup(i: number) {
    if (!confirm('Remove this skill category?')) return
    setGroups((prev) => prev.filter((_, idx) => idx !== i))
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div><h1 className="text-3xl font-bold">Skills</h1><p className="mt-1 text-gray-400">Manage skill categories and items</p></div>
        <button onClick={addGroup} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition">+ Add Category</button>
      </div>
      <SaveBar saving={saving} saved={saved} onSave={() => save(groups)} />
      <div className="grid gap-6 sm:grid-cols-3">
        {groups.map((g, gi) => (
          <div key={gi} className="rounded-xl border border-white/10 bg-white/5 p-6">
            <div className="mb-4 flex items-center justify-between">
              <input value={g.category} onChange={(e) => setGroups((prev) => { const x = [...prev]; x[gi] = { ...x[gi], category: e.target.value }; return x })}
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-bold text-white focus:border-blue-500 focus:outline-none" />
              <button onClick={() => removeGroup(gi)} className="ml-2 rounded-lg border border-red-500/30 px-2 py-2 text-xs text-red-400 hover:bg-red-500/10 transition">✕</button>
            </div>
            <div className="space-y-2">
              {g.items.map((item, si) => (
                <div key={si} className="flex gap-2">
                  <input value={item} onChange={(e) => setItem(gi, si, e.target.value)}
                    className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
                  <button onClick={() => removeItem(gi, si)} className="rounded-lg border border-red-500/30 px-2 text-red-400 hover:bg-red-500/10 transition text-xs">✕</button>
                </div>
              ))}
              <button onClick={() => addItem(gi)} className="w-full rounded-lg border border-dashed border-white/10 py-2 text-xs text-gray-500 hover:border-blue-500/50 hover:text-blue-400 transition">
                + Add Skill
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
