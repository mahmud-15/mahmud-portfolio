import { useEffect, useState } from 'react'
import { useContent } from '../../hooks/useContent'
import SaveBar from '../../components/ui/SaveBar'
import { Field } from '../../components/ui/Field'
import ImageUploader from '../../components/ui/ImageUploader'

export default function AboutEditor() {
  const { data, loading, saving, saved, save } = useContent<any>('about')
  const [form, setForm] = useState<any>(null)
  const set = (k: string) => (v: string) => setForm((p: any) => ({ ...p, [k]: v }))

  useEffect(() => { if (data) setForm(data) }, [data])
  if (loading || !form) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  function setFact(i: number, key: string, val: string) {
    setForm((p: any) => {
      const facts = [...p.facts]
      facts[i] = { ...facts[i], [key]: val }
      return { ...p, facts }
    })
  }

  function addFact() {
    setForm((p: any) => ({ ...p, facts: [...p.facts, { label: '', value: '' }] }))
  }

  function removeFact(i: number) {
    setForm((p: any) => ({ ...p, facts: p.facts.filter((_: any, idx: number) => idx !== i) }))
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">About Section</h1>
        <p className="mt-1 text-gray-400">Your bio, photo, and key facts.</p>
      </div>

      <SaveBar saving={saving} saved={saved} onSave={() => save(form)} />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Text */}
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Text Content</h2>
          <Field label="Section Heading" value={form.heading} onChange={set('heading')} />
          <Field label="Bio Paragraph 1" value={form.bio1} onChange={set('bio1')} multiline rows={4} />
          <Field label="Bio Paragraph 2" value={form.bio2} onChange={set('bio2')} multiline rows={4} />

          {/* Facts */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Quick Facts</label>
              <button onClick={addFact} className="rounded-lg bg-blue-600/20 px-3 py-1 text-xs font-semibold text-blue-400 hover:bg-blue-600/40 transition">
                + Add Fact
              </button>
            </div>
            <div className="space-y-3">
              {form.facts.map((f: any, i: number) => (
                <div key={i} className="flex items-center gap-3">
                  <input value={f.label} onChange={(e) => setFact(i, 'label', e.target.value)} placeholder="Label (e.g. Location)"
                    className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
                  <input value={f.value} onChange={(e) => setFact(i, 'value', e.target.value)} placeholder="Value (e.g. Bangladesh)"
                    className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none" />
                  <button onClick={() => removeFact(i)} className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/10 transition">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="space-y-6 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">About Photo</h2>
          <ImageUploader
            value={form.image}
            onChange={set('image')}
            label="Your Photo"
            recommendedSize={{
              width: 840,
              height: 1040,
              format: 'JPG / PNG',
              note: 'Portrait orientation · displayed at 420×520px on website',
            }}
          />
        </div>
      </div>
    </div>
  )
}
