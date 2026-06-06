'use client'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface Props {
  data: { headline: string; subheadline: string; tagline: string; ctaPrimary: string; ctaSecondary: string; profileImage: string }
  site: { availabilityMessage: string }
  socialLinks: { linkedin?: string; facebook?: string; whatsapp?: string; twitter?: string }
}

const HERO_SOCIALS = [
  { key: 'linkedin', label: 'LinkedIn', color: 'hover:bg-[#0077b5]', icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
  { key: 'facebook', label: 'Facebook', color: 'hover:bg-[#1877f2]', icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
  { key: 'whatsapp', label: 'WhatsApp', color: 'hover:bg-[#25d366]', icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> },
  { key: 'twitter', label: 'Twitter/X', color: 'hover:bg-slate-700', icon: <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
]

export default function Hero({ data, site, socialLinks }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin()
    const ctx = gsap.context(() => {
      gsap.from('[data-h]', {
        y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      })
      gsap.from('[data-hp]', {
        scale: 0.88, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden" style={{ background: 'linear-gradient(135deg,#050c1a 0%,#0f172a 55%,#0c1d3a 100%)' }}>

      {/* Grid texture */}
      <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Glow blobs */}
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[500px] w-[500px] rounded-full bg-blue-700/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-28">
        <div className="grid w-full gap-16 lg:grid-cols-2 lg:items-center">

          {/* Left */}
          <div>
            <div data-h className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              <span className="text-xs font-semibold text-green-400">{site.availabilityMessage}</span>
            </div>

            <h1 data-h className="text-5xl font-black leading-[1.05] text-white sm:text-6xl lg:text-[4.5rem]">
              {data.headline}
            </h1>

            <p data-h className="mt-4 text-xl font-semibold text-blue-400">{data.subheadline}</p>

            <p data-h className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">{data.tagline}</p>

            {/* Tech labels */}
            <div data-h className="mt-6 flex flex-wrap gap-2">
              {['SaaS Sales', 'Enterprise Deals', 'Sales Strategy', 'Revenue Growth', 'CRM Optimization'].map(tag => (
                <span key={tag} className="rounded-full border border-blue-500/20 bg-blue-500/8 px-3 py-1 text-xs font-medium text-blue-300">
                  {tag}
                </span>
              ))}
            </div>

            <div data-h className="mt-10 flex flex-wrap gap-4">
              <button onClick={() => scrollTo('contact')} className="btn-primary text-base">
                {data.ctaPrimary}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <button onClick={() => scrollTo('services')} className="btn-white text-base">
                {data.ctaSecondary}
              </button>
            </div>

            <div data-h className="mt-10 flex items-center gap-4">
              <span className="text-xs font-medium uppercase tracking-widest text-slate-600">Follow me</span>
              <div className="h-px w-6 bg-slate-700" />
              {HERO_SOCIALS.map(s => {
                const href = (socialLinks as any)[s.key] || '#'
                return (
                  <a key={s.key} href={href} target={href !== '#' ? '_blank' : undefined} rel="noreferrer"
                    aria-label={s.label}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-200 hover:text-white hover:scale-110 ${s.color}`}>
                    {s.icon}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right — profile */}
          <div data-hp className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Rings */}
              <div className="absolute -inset-6 rounded-full border border-blue-500/15 animate-[spin_25s_linear_infinite]" />
              <div className="absolute -inset-12 rounded-full border border-blue-400/8 animate-[spin_35s_linear_infinite_reverse]" />

              {/* Photo */}
              <div className="relative h-72 w-72 overflow-hidden rounded-full border-[3px] border-blue-600/50 shadow-2xl shadow-blue-900/60 sm:h-80 sm:w-80">
                {data.profileImage ? (
                  <Image src={data.profileImage} alt="Profile" fill className="object-cover object-top" priority />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-800/40 to-slate-800">
                    <span className="text-[7rem] leading-none">👨‍💼</span>
                  </div>
                )}
              </div>

              {/* Floating stat cards */}
              <div className="absolute -left-6 top-10 animate-[float_5s_ease-in-out_infinite] rounded-2xl bg-white px-4 py-3 shadow-xl">
                <p className="text-xl font-black text-slate-900">$10M+</p>
                <p className="text-xs text-slate-500">Software Deals Closed</p>
              </div>
              <div className="absolute -right-4 bottom-10 animate-[float_5s_ease-in-out_2s_infinite] rounded-2xl bg-blue-600 px-4 py-3 text-white shadow-xl">
                <p className="text-xl font-black">50+</p>
                <p className="text-xs text-blue-200">SaaS Companies</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute inset-x-0 bottom-0">
        <svg viewBox="0 0 1440 72" className="w-full fill-white" preserveAspectRatio="none" height="50">
          <path d="M0,36 C480,72 960,0 1440,36 L1440,72 L0,72 Z" />
        </svg>
      </div>
    </section>
  )
}
