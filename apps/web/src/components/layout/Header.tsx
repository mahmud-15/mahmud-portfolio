'use client'
import { useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

const navLinks = [
  { label: 'Home',       id: 'home' },
  { label: 'About',      id: 'about' },
  { label: 'Services',   id: 'services' },
  { label: 'Experience', id: 'experience' },
  { label: 'Work',       id: 'work' },
  { label: 'Blog',       id: 'blog' },
  { label: 'Contact',    id: 'contact' },
]

interface HeaderProps {
  logoText: string
  logoImage: string
}

export default function Header({ logoText, logoImage }: HeaderProps) {
  const pathname = usePathname()
  const isHome = pathname === '/'

  const [scrolled, setScrolled]         = useState(false)
  const [scrollProgress, setProgress]   = useState(0)
  const [activeSection, setActive]      = useState('home')
  const [mobileOpen, setMobileOpen]     = useState(false)

  /* ── Scroll listener ────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const max     = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollY > 60)
      setProgress(max > 0 ? (scrollY / max) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Section observer (only on home) ─────────────────── */
  useEffect(() => {
    if (!isHome) return
    const targets = navLinks.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [isHome])

  /* ── Smooth scroll helper ────────────────────────────── */
  const scrollTo = useCallback((id: string, e: React.MouseEvent) => {
    e.preventDefault()
    setMobileOpen(false)
    if (!isHome) {
      // Navigate to home then scroll after load
      window.location.href = `/#${id}`
      return
    }
    const el = document.getElementById(id)
    if (el) {
      const offset = 80 // header height
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [isHome])

  /* ── Style helpers ───────────────────────────────────── */
  // On sub-pages: always white. On home: transparent until scrolled.
  const isWhite = !isHome || scrolled

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isWhite ? 'bg-white shadow-sm shadow-slate-100/80' : 'bg-transparent'
      }`}
    >
      {/* ── Scroll progress line ───────────────────────── */}
      {isHome && (
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 transition-none"
          style={{ width: `${scrollProgress}%` }}
        />
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => scrollTo('home', e)}
          className="flex shrink-0 items-center"
        >
          {logoImage ? (
            <Image
              src={logoImage}
              alt={logoText || 'Logo'}
              width={120}
              height={40}
              className="h-9 w-auto object-contain"
              style={{ filter: isWhite ? 'none' : 'brightness(0) invert(1)' }}
            />
          ) : (
            <span className={`text-xl font-bold transition-colors ${isWhite ? 'text-slate-900' : 'text-white'}`}>
              {logoText || 'Abdullah'}<span className="text-blue-600">.</span>
            </span>
          )}
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-0.5 md:flex">
          {navLinks.map(({ label, id }) => {
            const isActive = isHome && activeSection === id
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => scrollTo(id, e)}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isWhite
                    ? isActive
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-blue-600'
                    : isActive
                      ? 'text-white'
                      : 'text-white/70 hover:text-white'
                }`}
              >
                {label}
                {/* Active underline dot */}
                {isActive && (
                  <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-600" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right: Hire Me → LinkedIn */}
        <div className="hidden items-center md:flex">
          <a
            href="https://www.linkedin.com/in/iam-mahmud/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/30"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className={`flex flex-col gap-1.5 p-1 md:hidden ${isWhite ? 'text-slate-900' : 'text-white'}`}
        >
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`overflow-hidden transition-all duration-300 md:hidden ${mobileOpen ? 'max-h-[480px]' : 'max-h-0'}`}>
        <div className="border-t border-slate-100 bg-white px-6 pb-6 pt-4">
          {navLinks.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => scrollTo(id, e)}
              className={`flex items-center justify-between py-3 text-sm font-medium border-b border-slate-50 transition-colors ${
                activeSection === id ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              {label}
              {activeSection === id && (
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              )}
            </a>
          ))}
          <a
            href="https://www.linkedin.com/in/iam-mahmud/"
            target="_blank"
            rel="noreferrer"
            className="mt-4 block rounded-full bg-blue-600 py-3 text-center text-sm font-semibold text-white"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  )
}
