'use client'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm]   = useState({ name: '', email: '', subject: '', projectType: '', budget: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus(res.ok ? 'sent' : 'error')
    } catch { setStatus('error') }
  }

  const cls = 'w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100'

  return (
    <main className="pt-20">
      <section className="bg-gradient-to-br from-gray-950 to-blue-950 py-24 text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-5xl font-bold">Get In Touch</h1>
          <p className="mt-4 text-lg text-gray-300">No fluff — just a conversation about your sales goals.</p>
        </div>
      </section>
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-2xl px-6">
          {status === 'sent' ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">✅</div>
              <h2 className="text-2xl font-bold">Message Sent!</h2>
              <p className="mt-2 text-gray-500">I'll reply within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-8 shadow-sm">
              <div className="grid gap-5 sm:grid-cols-2">
                <div><label className="mb-1.5 block text-sm font-medium text-gray-700">Name *</label><input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} className={cls} /></div>
                <div><label className="mb-1.5 block text-sm font-medium text-gray-700">Email *</label><input required type="email" value={form.email} onChange={e => setForm({...form,email:e.target.value})} className={cls} /></div>
              </div>
              <div><label className="mb-1.5 block text-sm font-medium text-gray-700">Message *</label><textarea required rows={5} value={form.message} onChange={e => setForm({...form,message:e.target.value})} className={cls} /></div>
              <button type="submit" disabled={status==='sending'} className="btn-primary w-full justify-center py-4 disabled:opacity-60">
                {status==='sending' ? 'Sending…' : 'Send Message →'}
              </button>
              {status==='error' && <p className="text-center text-sm text-red-500">Something went wrong.</p>}
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
