'use client'
import { useEffect, useState } from 'react'
import { useAdminContent } from '@/hooks/useAdminContent'
import SaveBar from '@/components/admin/SaveBar'
import { Field } from '@/components/admin/Field'
import ImageUploader from '@/components/admin/ImageUploader'

type Stat = { prefix: string; number: string; suffix: string; label: string }

export default function AboutEditor() {
  const { data, loading, saving, saved, save } = useAdminContent<any>('about')
  const { data: statsData, loading: statsLoading, saving: statsSaving, saved: statsSaved, save: saveStats } = useAdminContent<Stat[]>('stats')
  const [form, setForm] = useState<any>(null)
  const [stats, setStats] = useState<Stat[]>([])
  const set = (k: string) => (v: string) => setForm((p: any) => ({ ...p, [k]: v }))

  useEffect(() => { if (data) setForm(data) }, [data])
  useEffect(() => { if (statsData) setStats(statsData) }, [statsData])

  if (loading || statsLoading || !form) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function setFact(i: number, key: string, val: string) {
    setForm((p: any) => { const facts = [...p.facts]; facts[i] = { ...facts[i], [key]: val }; return { ...p, facts } })
  }
  function addFact() { setForm((p: any) => ({ ...p, facts: [...p.facts, { label: '', value: '' }] })) }
  function removeFact(i: number) { setForm((p: any) => ({ ...p, facts: p.facts.filter((_: any, idx: number) => idx !== i) })) }
  function setStat(i: number, key: keyof Stat, val: string) {
    setStats((prev) => { const s = [...prev]; s[i] = { ...s[i], [key]: val }; return s })
  }
  function addStat() { setStats((prev) => [...prev, { prefix: '', number: '', suffix: '', label: '' }]) }
  function removeStat(i: number) { setStats((prev) => prev.filter((_, idx) => idx !== i)) }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">About Section</h1>
        <p className="mt-1 text-gray-400">Your bio, photo, key facts, and headline stats.</p>
      </div>
      <SaveBar saving={saving} saved={saved} onSave={() => save(form)} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Text Content</h2>
          <Field label="Section Heading" value={form.heading} onChange={set('heading')} />
          <Field label="Bio Paragraph 1" value={form.bio1} onChange={set('bio1')} multiline rows={4} />
          <Field label="Bio Paragraph 2" value={form.bio2} onChange={set('bio2')} multiline rows={4} />
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Quick Facts</label>
              <button onClick={addFact} className="rounded-lg bg-blue-600/20 px-3 py-1 text-xs font-semibold text-blue-400 hover:bg-blue-600/40 transition">+ Add Fact</button>
            </div>
            <div className="space-y-3">
              {form.facts.map((f: any, i: number) => (
                <div key={i} className="flex items-center gap-3">
                  <input value={f.label} onChange={(e) => setFact(i, 'label', e.target.value)} placeholder="Label"
                    className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
                  <input value={f.value} onChange={(e) => setFact(i, 'value', e.target.value)} placeholder="Value"
                    className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
                  <button onClick={() => removeFact(i)} className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/10 transition">✕</button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">About Photo</h2>
          <ImageUploader value={form.image} onChange={set('image')} label="Your Photo"
            recommendedSize={{ width: 840, height: 1040, format: 'JPG / PNG', note: 'Portrait orientation' }} />
        </div>
      </div>
      <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Headline Stats</h2>
            <p className="mt-0.5 text-xs text-gray-500">Big numbers shown in the About section.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={addStat} className="rounded-lg bg-blue-600/20 px-3 py-1.5 text-xs font-semibold text-blue-400 hover:bg-blue-600/40 transition">+ Add Stat</button>
            {statsSaved ? (
              <span className="flex items-center gap-1.5 text-xs text-green-400">✓ Saved!</span>
            ) : (
              <button onClick={() => saveStats(stats)} disabled={statsSaving}
                className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-50 transition">
                {statsSaving ? 'Saving…' : 'Save Stats'}
              </button>
            )}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wide">Stat {i + 1}</span>
                <button onClick={() => removeStat(i)} className="rounded border border-red-500/30 px-1.5 py-0.5 text-xs text-red-400 hover:bg-red-500/10 transition">✕</button>
              </div>
              <div className="mb-3 rounded-lg bg-white/5 py-3 text-center">
                <p className="text-2xl font-black text-blue-400">{s.prefix}{s.number || '0'}{s.suffix}</p>
                <p className="text-xs text-gray-500">{s.label || 'Label'}</p>
              </div>
              <div className="grid grid-cols-3 gap-1.5 mb-2">
                {(['prefix', 'number', 'suffix'] as const).map((k) => (
                  <div key={k}>
                    <label className="mb-1 block text-[10px] text-gray-600 uppercase">{k}</label>
                    <input value={s[k]} onChange={(e) => setStat(i, k, e.target.value)} placeholder={k === 'prefix' ? '$' : k === 'number' ? '10' : 'M+'}
                      className="w-full rounded border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none" />
                  </div>
                ))}
              </div>
              <div>
                <label className="mb-1 block text-[10px] text-gray-600 uppercase">Label</label>
                <input value={s.label} onChange={(e) => setStat(i, 'label', e.target.value)} placeholder="Revenue Generated"
                  className="w-full rounded border border-white/10 bg-white/5 px-2 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
