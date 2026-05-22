import { useEffect, useState } from 'react'
import { useContent } from '../../hooks/useContent'
import SaveBar from '../../components/ui/SaveBar'
import { Field, Select } from '../../components/ui/Field'

export default function SiteSettingsEditor() {
  const { data: siteData, loading: siteLoading, saving: siteSaving, saved: siteSaved, save: saveSite } = useContent<any>('site')
  const { data: socialData, loading: socialLoading, saving: socialSaving, saved: socialSaved, save: saveSocial } = useContent<any>('socialLinks')
  const [site, setSite] = useState<any>(null)
  const [social, setSocial] = useState<any>(null)

  useEffect(() => { if (siteData) setSite(siteData) }, [siteData])
  useEffect(() => { if (socialData) setSocial(socialData) }, [socialData])

  if (siteLoading || socialLoading || !site || !social) return <div className="text-gray-400 py-12 text-center">Loading…</div>

  const setS = (k: string) => (v: string) => setSite((p: any) => ({ ...p, [k]: v }))
  const setSoc = (k: string) => (v: string) => setSocial((p: any) => ({ ...p, [k]: v }))

  return (
    <div>
      <div className="mb-6"><h1 className="text-3xl font-bold">Site Settings</h1><p className="mt-1 text-gray-400">Global configuration for your portfolio.</p></div>

      {/* General */}
      <div className="mb-6 rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">General</h2>
          <SaveBar saving={siteSaving} saved={siteSaved} onSave={() => saveSite(site)} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your Name" value={site.name} onChange={setS('name')} />
          <Field label="Professional Title" value={site.title} onChange={setS('title')} />
          <Field label="Email" value={site.email} onChange={setS('email')} type="email" />
          <Field label="WhatsApp Number" value={site.whatsapp} onChange={setS('whatsapp')} placeholder="+8801XXXXXXXXX" />
          <Field label="Calendly Link" value={site.calendly} onChange={setS('calendly')} />
          <Field label="Location" value={site.location} onChange={setS('location')} />
          <Select label="Availability Status" value={site.availability} onChange={setS('availability')} options={['open', 'limited', 'booked']} />
          <Field label="Availability Message (shown in header)" value={site.availabilityMessage} onChange={setS('availabilityMessage')} placeholder="Open to new projects" />
        </div>
        <div className="mt-5">
          <Field label="Tagline" value={site.tagline} onChange={setS('tagline')} multiline rows={2} />
        </div>
      </div>

      {/* Social */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="mb-1 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Social Links</h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Icons appear on the Hero section only when a URL is filled in. Leave blank to hide.
            </p>
          </div>
          <SaveBar saving={socialSaving} saved={socialSaved} onSave={() => saveSocial(social)} />
        </div>

        {/* Hero icons — the 4 shown on the website */}
        <div className="mt-5 mb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Shown on Hero Section</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { key: 'linkedin',  label: 'LinkedIn',   placeholder: 'https://linkedin.com/in/your-profile', color: 'text-[#0077b5]' },
              { key: 'facebook',  label: 'Facebook',   placeholder: 'https://facebook.com/your-profile',   color: 'text-[#1877f2]' },
              { key: 'whatsapp',  label: 'WhatsApp',   placeholder: 'https://wa.me/8801XXXXXXXXX',        color: 'text-[#25d366]' },
              { key: 'twitter',   label: 'Twitter / X', placeholder: 'https://x.com/your-handle',         color: 'text-slate-300' },
            ].map(({ key, label, placeholder, color }) => (
              <div key={key}>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  <span className={`text-base ${color}`}>●</span> {label}
                </label>
                <input
                  type="url"
                  value={social[key] ?? ''}
                  onChange={(e) => setSoc(key)(e.target.value)}
                  placeholder={placeholder}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Other platforms */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-3">Other Platforms (Footer)</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { key: 'fiverr',  label: 'Fiverr',   placeholder: 'https://fiverr.com/your-profile' },
              { key: 'upwork',  label: 'Upwork',   placeholder: 'https://upwork.com/your-profile' },
              { key: 'youtube', label: 'YouTube',  placeholder: 'https://youtube.com/@your-channel' },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-400">{label}</label>
                <input
                  type="url"
                  value={social[key] ?? ''}
                  onChange={(e) => setSoc(key)(e.target.value)}
                  placeholder={placeholder}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
