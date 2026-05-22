'use client'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'newsletter-section' }),
      })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="newsletter" className="relative overflow-hidden bg-blue-600 py-24">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-4xl font-bold text-white sm:text-5xl">
          Get Weekly Sales Tips
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
          No fluff. Just proven tactics, frameworks, and real-world lessons from 200+ client engagements — straight to your inbox.
        </p>

        {status === 'done' ? (
          <div className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-white/20 px-8 py-5 text-white">
            <span className="text-2xl">🎉</span>
            <span className="text-lg font-semibold">You're in! Check your inbox.</span>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email address"
              className="w-full rounded-full border-2 border-white/30 bg-white/10 px-6 py-4 text-white placeholder-white/50 outline-none transition focus:border-white focus:bg-white/20 sm:w-80"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="rounded-full bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-blue-50 disabled:opacity-70 whitespace-nowrap"
            >
              {status === 'loading' ? 'Subscribing…' : 'Subscribe Free →'}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="mt-3 text-sm text-blue-200">Something went wrong — please try again.</p>
        )}

        <p className="mt-4 text-xs text-blue-200/70">No spam. Unsubscribe anytime. Joined by 1,200+ sales professionals.</p>
      </div>
    </section>
  )
}
