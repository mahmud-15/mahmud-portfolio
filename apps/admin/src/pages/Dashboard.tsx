import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Counts {
  caseStudies: number
  blog: number
  testimonials: number
  services: number
  experience: number
  skills: number
}

const SITE_URL = 'http://localhost:3000'
const LIVE_URL = 'https://mahmud-portfolio-2026.netlify.app'

const quickLinks = [
  { label: 'Edit Hero',       href: '/hero',         icon: '🏠', color: 'bg-blue-600',   preview: `${SITE_URL}/#home` },
  { label: 'New Case Study',  href: '/case-studies',  icon: '📂', color: 'bg-indigo-600', preview: `${SITE_URL}/#work` },
  { label: 'New Blog Post',   href: '/blog',          icon: '✍️', color: 'bg-purple-600', preview: `${SITE_URL}/blog` },
  { label: 'Add Testimonial', href: '/testimonials',  icon: '💬', color: 'bg-green-600',  preview: `${SITE_URL}/#testimonials` },
]

const sections = [
  { label: 'Hero & Logo',    href: '/hero',          icon: '🏠', desc: 'Headline, profile photo, logo' },
  { label: 'About',          href: '/about',         icon: '🧑', desc: 'Bio, photo, quick facts' },
  { label: 'Services',       href: '/services',      icon: '🎯', desc: 'What you offer' },
  { label: 'Experience',     href: '/experience',    icon: '💼', desc: 'Career timeline' },
  { label: 'Case Studies',   href: '/case-studies',  icon: '📂', desc: 'Portfolio & proof of work' },
  { label: 'Testimonials',   href: '/testimonials',  icon: '💬', desc: 'Client reviews' },
  { label: 'Skills',         href: '/skills',        icon: '⚡', desc: 'Expertise & tools' },
  { label: 'Blog Posts',     href: '/blog',          icon: '✍️', desc: 'Articles & insights' },
  { label: 'Site Settings',  href: '/site-settings', icon: '⚙️', desc: 'Social links, availability' },
]

export default function Dashboard() {
  const [counts, setCounts]   = useState<Counts | null>(null)
  const [site, setSite]       = useState<{ name: string; availability: string; availabilityMessage: string } | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    fetch('/api/content')
      .then((r) => r.json())
      .then((data) => {
        setCounts({
          caseStudies: Array.isArray(data.caseStudies) ? data.caseStudies.length : 0,
          blog:        Array.isArray(data.blog)        ? data.blog.length        : 0,
          testimonials:Array.isArray(data.testimonials)? data.testimonials.length: 0,
          services:    Array.isArray(data.services)    ? data.services.length    : 0,
          experience:  Array.isArray(data.experience)  ? data.experience.length  : 0,
          skills:      Array.isArray(data.skills)      ? data.skills.reduce((acc: number, g: any) => acc + (g.items?.length ?? 0), 0) : 0,
        })
        setSite(data.site)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const statCards = counts ? [
    { label: 'Case Studies',  value: counts.caseStudies,  icon: '📂', href: '/case-studies' },
    { label: 'Blog Posts',    value: counts.blog,          icon: '✍️', href: '/blog' },
    { label: 'Testimonials',  value: counts.testimonials,  icon: '💬', href: '/testimonials' },
    { label: 'Services',      value: counts.services,      icon: '🎯', href: '/services' },
    { label: 'Experience',    value: counts.experience,    icon: '💼', href: '/experience' },
    { label: 'Skills',        value: counts.skills,        icon: '⚡', href: '/skills' },
  ] : []

  const availColor = site?.availability === 'open'
    ? 'border-green-500/30 bg-green-500/10 text-green-400'
    : site?.availability === 'limited'
    ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-400'
    : 'border-red-500/30 bg-red-500/10 text-red-400'

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back{site ? `, ${site.name.split(' ')[0]}` : ''} 👋
          </h1>
          <p className="mt-1 text-gray-400">Here's a live overview of your portfolio content.</p>
        </div>
        <div className="flex items-center gap-3">
          {site && (
            <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${availColor}`}>
              {site.availability === 'open' ? '🟢' : site.availability === 'limited' ? '🟡' : '🔴'}{' '}
              {site.availabilityMessage}
            </span>
          )}
          <a
            href={SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-400 hover:border-blue-500 hover:text-blue-400 transition"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Local Preview
          </a>
          <a
            href={LIVE_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400 hover:bg-green-500/20 transition"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Live Site
          </a>

        </div>
      </div>

      {/* Live stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-xl border border-white/10 bg-white/5 p-5 h-24" />
            ))
          : statCards.map((s) => (
              <Link
                key={s.label}
                to={s.href}
                className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-blue-500/30 hover:bg-white/10"
              >
                <div className="text-xl">{s.icon}</div>
                <div className="mt-2 text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-gray-400">{s.label}</div>
              </Link>
            ))}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {quickLinks.map((q) => (
            <Link
              key={q.href}
              to={q.href}
              className={`${q.color} group relative flex items-center gap-3 rounded-xl p-5 font-semibold text-white transition hover:opacity-90 hover:shadow-lg`}
            >
              <span className="text-2xl">{q.icon}</span>
              <span className="text-sm">{q.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* All sections grid */}
      <div className="mb-8">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">All Sections</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <Link
              key={s.href}
              to={s.href}
              className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-blue-500/30 hover:bg-white/10"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-xl">
                {s.icon}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-white truncate">{s.label}</div>
                <div className="text-xs text-gray-500 truncate">{s.desc}</div>
              </div>
              <svg className="ml-auto h-4 w-4 shrink-0 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Website sections map */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">Live Website Sections</h2>
        <div className="flex flex-wrap gap-2">
          {[
            ['Home',         `${SITE_URL}/#home`],
            ['About',        `${SITE_URL}/#about`],
            ['Services',     `${SITE_URL}/#services`],
            ['Experience',   `${SITE_URL}/#experience`],
            ['Case Studies', `${SITE_URL}/#work`],
            ['Testimonials', `${SITE_URL}/#testimonials`],
            ['Skills',       `${SITE_URL}/#skills`],
            ['Blog',         `${SITE_URL}/#blog`],
            ['Contact',      `${SITE_URL}/#contact`],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-400 hover:border-blue-500/50 hover:text-blue-400 transition"
            >
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
