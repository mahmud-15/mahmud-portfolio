'use client'
import { useState } from 'react'

interface SiteData { email: string; whatsapp: string; calendly: string }

export default function ContactSection({ data }: { data: SiteData }) {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((p) => ({ ...p, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const cls = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100'

  return (
    <section id="contact" className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle mx-auto">
            No hard sell, no fluff — just a real conversation about your sales goals.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">

          {/* ── Left: info ── */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-slate-900">Ready to grow your revenue?</h3>
            <p className="mt-4 leading-relaxed text-slate-500">
              Fill out the form and I'll reply within 24 hours.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: '📧', label: 'Email',       value: data.email,                    href: `mailto:${data.email}` },
                { icon: '📅', label: 'Book a Call', value: 'Schedule on Calendly',        href: data.calendly },
                { icon: '💬', label: 'WhatsApp',    value: data.whatsapp,                 href: `https://wa.me/${data.whatsapp.replace(/\D/g, '')}` },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-xl">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-400">{c.label}</div>
                    <div className="mt-0.5 text-sm font-semibold text-slate-800">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Usually responds within 24 hours
            </div>
          </div>

          {/* ── Right: form ── */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100 sm:p-10">
              {status === 'sent' ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">✅</div>
                  <h3 className="mt-5 text-2xl font-bold text-slate-900">Message Sent!</h3>
                  <p className="mt-2 text-slate-500">I'll get back to you within 24 hours.</p>
                  <button onClick={() => setStatus('idle')} className="btn-outline mt-8">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Your Name *</label>
                      <input required placeholder="John Smith" value={form.name} onChange={set('name')} className={cls} />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Email *</label>
                      <input required type="email" placeholder="you@company.com" value={form.email} onChange={set('email')} className={cls} />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Project Type</label>
                      <select value={form.projectType} onChange={set('projectType')} className={cls}>
                        <option value="">Select...</option>
                        {['Sales Strategy', 'Team Building', 'Cold Outreach', 'Revenue Operations', 'Other'].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Budget</label>
                      <select value={form.budget} onChange={set('budget')} className={cls}>
                        <option value="">Select...</option>
                        {['< $1,000', '$1,000–$5,000', '$5,000–$10,000', '$10,000+'].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Message *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your sales challenges..."
                      value={form.message}
                      onChange={set('message')}
                      className={cls}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full justify-center py-4 text-sm disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message →'}
                  </button>

                  {status === 'error' && (
                    <p className="text-center text-sm text-red-500">Something went wrong. Please try again.</p>
                  )}
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
