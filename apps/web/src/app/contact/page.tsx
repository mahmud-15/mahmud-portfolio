'use client'
import type { Metadata } from 'next'
import { useState } from 'react'
import { siteData } from '@/lib/staticData'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', projectType: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const field = (label: string, key: keyof typeof form, type = 'text', required = true) => (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">{label}{required && <span className="text-red-500"> *</span>}</label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        required={required}
        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
      />
    </div>
  )

  return (
    <main className="pt-20">
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">Let's Talk</p>
          <h1 className="text-5xl font-bold">Get In Touch</h1>
          <p className="mt-4 text-lg text-gray-300">No fluff, no hard sell — just a conversation about your sales goals.</p>
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            {/* Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Let's Build Something Great</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Whether you need a full sales overhaul or just want a second opinion on your outreach — I'm here for it.
                Fill out the form and I'll respond within 24 hours.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  { icon: '📧', label: 'Email', value: siteData.email, href: `mailto:${siteData.email}` },
                  { icon: '📅', label: 'Book a call', value: 'calendly.com/your-link', href: siteData.calendly },
                  { icon: '💬', label: 'WhatsApp', value: siteData.whatsapp, href: `https://wa.me/${siteData.whatsapp.replace(/\D/g, '')}` },
                ].map((c) => (
                  <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:shadow-md">
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-400">{c.label}</div>
                      <div className="font-medium text-gray-900">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="rounded-2xl bg-white p-8 shadow-sm">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="text-5xl">✅</div>
                  <h3 className="mt-4 text-2xl font-bold text-gray-900">Message Sent!</h3>
                  <p className="mt-2 text-gray-500">I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {field('Your Name', 'name')}
                    {field('Email Address', 'email', 'email')}
                  </div>
                  {field('Subject', 'subject')}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Project Type</label>
                    <select value={form.projectType} onChange={(e) => setForm({ ...form, projectType: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">
                      <option value="">Select...</option>
                      {['Sales Strategy', 'Team Building', 'Cold Outreach', 'Revenue Operations', 'Other'].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Budget Range</label>
                    <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">
                      <option value="">Select...</option>
                      {['< $1,000', '$1,000 – $5,000', '$5,000 – $10,000', '$10,000+'].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">Message <span className="text-red-500">*</span></label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full rounded-lg bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Message →'}
                  </button>
                  {status === 'error' && <p className="text-center text-sm text-red-500">Something went wrong. Please try again.</p>}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
