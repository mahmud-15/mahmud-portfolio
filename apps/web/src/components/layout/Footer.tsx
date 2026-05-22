import Link from 'next/link'
import { getContent } from '@/lib/content'

const SOCIALS = [
  {
    key: 'linkedin', label: 'LinkedIn', color: 'hover:text-[#0077b5]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    key: 'facebook', label: 'Facebook', color: 'hover:text-[#1877f2]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  },
  {
    key: 'whatsapp', label: 'WhatsApp', color: 'hover:text-[#25d366]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  },
  {
    key: 'twitter', label: 'Twitter / X', color: 'hover:text-white',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
]

const NAV = [
  { label: 'Home',      href: '/#home' },
  { label: 'About',     href: '/#about' },
  { label: 'Services',  href: '/#services' },
  { label: 'Work',      href: '/#work' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Contact',   href: '/#contact' },
]

export default function Footer() {
  const c      = getContent()
  const site   = c.site   as { name: string; tagline: string; email: string; logoText: string; logoImage: string }
  const social = c.socialLinks as Record<string, string>
  const year   = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden" style={{ background: '#060d1a' }}>

      {/* Top wave divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Subtle glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-blue-600/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">

        {/* ── Main grid ── */}
        <div className="grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-12">

          {/* Brand */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block text-2xl font-bold text-white">
              {site.logoText || site.name.split(' ')[0]}
              <span className="text-blue-500">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              {site.tagline}
            </p>

            {/* Social icons */}
            <div className="mt-7 flex gap-3">
              {SOCIALS.map((s) => {
                const href = social[s.key]
                if (!href) return null
                return (
                  <a
                    key={s.key}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/5 ${s.color}`}
                  >
                    {s.icon}
                  </a>
                )
              })}
              {/* If no social links set, show LinkedIn as fallback */}
              {!SOCIALS.some(s => social[s.key]) && (
                <a
                  href="https://www.linkedin.com/in/iam-mahmud/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/5 hover:text-[#0077b5]"
                >
                  {SOCIALS[0].icon}
                </a>
              )}
            </div>
          </div>

          {/* Nav */}
          <div className="lg:col-span-3">
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-600">Navigation</h4>
            <ul className="space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-white">
                    <span className="h-px w-4 bg-slate-700 transition-all group-hover:w-6 group-hover:bg-blue-500" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-600">Get In Touch</h4>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-start gap-3 text-sm text-slate-500 transition-colors hover:text-white">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {site.email}
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/iam-mahmud/" target="_blank" rel="noreferrer"
                  className="group flex items-start gap-3 text-sm text-slate-500 transition-colors hover:text-white">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  linkedin.com/in/iam-mahmud
                </a>
              </li>
            </ul>

            {/* CTA */}
            <a
              href="/#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600/10 border border-blue-500/20 px-5 py-3 text-sm font-semibold text-blue-400 transition-all hover:bg-blue-600/20 hover:border-blue-400/40 hover:text-blue-300"
            >
              Start a Project
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-8">
          <p className="text-xs text-slate-700">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            Open to new projects
          </div>
        </div>
      </div>
    </footer>
  )
}
