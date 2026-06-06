'use client'
import { useEffect, useState } from 'react'
import { useAdminContent } from '@/hooks/useAdminContent'
import SaveBar from '@/components/admin/SaveBar'
import { Field } from '@/components/admin/Field'
import ImageUploader from '@/components/admin/ImageUploader'

export default function HeroEditor() {
  const { data: heroData, loading: heroLoading, saving: heroSaving, saved: heroSaved, save: saveHero } = useAdminContent<any>('hero')
  const { data: siteData, loading: siteLoading, saving: siteSaving, saved: siteSaved, save: saveSite } = useAdminContent<any>('site')
  const [hero, setHero] = useState<any>(null)
  const [site, setSite] = useState<any>(null)

  const setH = (k: string) => (v: string) => setHero((p: any) => ({ ...p, [k]: v }))
  const setS = (k: string) => (v: string) => setSite((p: any) => ({ ...p, [k]: v }))

  useEffect(() => { if (heroData) setHero(heroData) }, [heroData])
  useEffect(() => { if (siteData) setSite(siteData) }, [siteData])

  if (heroLoading || siteLoading || !hero || !site) {
    return <div className="text-gray-400 py-12 text-center">Loading…</div>
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Hero Section</h1>
        <p className="mt-1 text-gray-400">The first thing visitors see — make it count.</p>
      </div>

      <div className="mb-6 rounded-xl border border-blue-500/30 bg-blue-500/10 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Site Logo</h2>
            <p className="mt-0.5 text-xs text-blue-300">
              Appears in the top navbar and footer across the whole site.
            </p>
          </div>
          <SaveBar saving={siteSaving} saved={siteSaved} onSave={() => saveSite(site)} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-sm font-semibold text-gray-300">Text Logo</h3>
            <Field label="Logo Text" value={site.logoText} onChange={setS('logoText')} placeholder="Abdullah"
              hint='Shown as "Abdullah." — a blue dot is added automatically' />
            <div className="rounded-lg bg-slate-900 px-4 py-3">
              <p className="mb-2 text-xs text-gray-600">Preview</p>
              <div className="flex items-center gap-6">
                <div className="rounded bg-slate-800 px-3 py-2">
                  <span className="text-xl font-bold text-white">{site.logoText || 'Abdullah'}<span className="text-blue-500">.</span></span>
                  <p className="mt-0.5 text-xs text-gray-600">On dark bg</p>
                </div>
                <div className="rounded bg-white px-3 py-2">
                  <span className="text-xl font-bold text-slate-900">{site.logoText || 'Abdullah'}<span className="text-blue-600">.</span></span>
                  <p className="mt-0.5 text-xs text-gray-400">On white bg</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-5">
            <div>
              <h3 className="text-sm font-semibold text-gray-300">Image Logo</h3>
              <p className="mt-0.5 text-xs text-gray-500">If uploaded, replaces the text logo everywhere.</p>
            </div>
            <ImageUploader value={site.logoImage} onChange={setS('logoImage')} label="Logo Image"
              recommendedSize={{ width: 200, height: 60, format: 'PNG (transparent bg)', note: 'Displayed at 36px height' }} />
            {site.logoImage && (
              <button onClick={() => setS('logoImage')('')}
                className="w-full rounded-lg border border-red-500/30 py-2 text-xs text-red-400 hover:bg-red-500/10 transition">
                Remove image — revert to text logo
              </button>
            )}
          </div>
        </div>
      </div>

      <SaveBar saving={heroSaving} saved={heroSaved} onSave={() => saveHero(hero)} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Hero Text</h2>
          <Field label="Headline" value={hero.headline} onChange={setH('headline')} placeholder="Hi, I'm Abdullah" />
          <Field label="Subheadline" value={hero.subheadline} onChange={setH('subheadline')} placeholder="Software Sales Consultant..." />
          <Field label="Tagline" value={hero.tagline} onChange={setH('tagline')} multiline rows={3} placeholder="I help software companies close enterprise deals..." />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Primary CTA Button" value={hero.ctaPrimary} onChange={setH('ctaPrimary')} placeholder="Hire Me" />
            <Field label="Secondary CTA Button" value={hero.ctaSecondary} onChange={setH('ctaSecondary')} placeholder="See Services" />
          </div>
        </div>

        <div className="space-y-6 rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Hero Images</h2>
          <ImageUploader value={hero.profileImage} onChange={setH('profileImage')} label="Profile Photo"
            recommendedSize={{ width: 500, height: 500, format: 'JPG / PNG', note: 'Square image · cropped into a circle' }} />
          <ImageUploader value={hero.backgroundImage} onChange={setH('backgroundImage')} label="Background Image (optional)"
            recommendedSize={{ width: 1920, height: 1080, format: 'JPG', note: 'Shown behind the dark gradient overlay' }} />
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/10 p-5 text-sm text-blue-300">
        💡 After saving, refresh the website to see changes live.
      </div>
    </div>
  )
}
