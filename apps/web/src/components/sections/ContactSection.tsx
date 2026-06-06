'use client'
import { useState } from 'react'

interface SiteData { email: string; whatsapp: string; calendly: string }

export default function ContactSection({ data }: { data: SiteData }) {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'sent' : 'error')
    } catch { setStatus('error') }
  }

  const inp = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:bg-white/8 focus:ring-2 focus:ring-blue-500/20'

  return (
    <section id="contact" style={{ background: 'linear-gradient(160deg,#050c1a 0%,#0f172a 100%)' }} className="py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-12 bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Get In Touch</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-4xl font-black text-white sm:text-5xl" style={{ letterSpacing: '-0.03em' }}>
              Let's Work Together
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              No hard sell, no fluff — just a real conversation about your goals.
            </p>
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">

          {/* Left info */}
          <div className="lg:col-span-2 space-y-4">
            {[
              { icon: '📧', label: 'Email', val: data.email, href: `mailto:${data.email}` },
              { icon: '📅', label: 'Book a Call', val: 'Schedule on Calendly', href: data.calendly },
              { icon: '💬', label: 'WhatsApp', val: data.whatsapp, href: `https://wa.me/${data.whatsapp?.replace(/\D/g,'')}` },
            ].map(c => (
              <a key={c.label} href={c.href} target={c.href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="group flex items-center gap-5 rounded-2xl border border-white/8 bg-white/4 p-6 transition hover:border-blue-500/30 hover:bg-blue-600/8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-xl transition group-hover:bg-blue-600/25">
                  {c.icon}
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{c.label}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{c.val}</p>
                </div>
                <svg className="ml-auto h-4 w-4 text-slate-600 transition group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}

            <div className="flex items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/8 px-6 py-4">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400 shrink-0" />
              <p className="text-sm text-green-400">Usually responds within 24 hours</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-white/8 bg-white/4 p-8 sm:p-10">
              {status === 'sent' ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/15 text-4xl">✅</div>
                  <h3 className="mt-6 text-2xl font-black text-white">Message Sent!</h3>
                  <p className="mt-2 text-slate-400">I'll get back to you within 24 hours.</p>
                  <button onClick={() => setStatus('idle')} className="btn-white mt-8">Send Another</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Your Name *</label>
                      <input required placeholder="John Smith" value={form.name} onChange={set('name')} className={inp} />
                    </div>
                    <div>
                      <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Email *</label>
                      <input required type="email" placeholder="you@company.com" value={form.email} onChange={set('email')} className={inp} />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Project Type</label>
                      <select value={form.projectType} onChange={set('projectType')} className={inp}>
                        <option value="">Select...</option>
                        {['Sales Strategy','Team Building','Cold Outreach','Revenue Operations','Other'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Budget</label>
                      <select value={form.budget} onChange={set('budget')} className={inp}>
                        <option value="">Select...</option>
                        {['< $1,000','$1,000–$5,000','$5,000–$10,000','$10,000+'].map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-slate-500">Message *</label>
                    <textarea required rows={5} placeholder="Tell me about your goals..." value={form.message} onChange={set('message')} className={inp} />
                  </div>
                  <button type="submit" disabled={status === 'sending'}
                    className="w-full rounded-xl bg-blue-600 py-4 text-sm font-bold text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/30 disabled:opacity-50">
                    {status === 'sending' ? 'Sending…' : 'Send Message →'}
                  </button>
                  {status === 'error' && <p className="text-center text-sm text-red-400">Something went wrong. Please try again.</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
