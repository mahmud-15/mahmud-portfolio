'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
})

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

interface SocialLinks {
  linkedin?: string; facebook?: string; whatsapp?: string
  twitter?: string; fiverr?: string; upwork?: string; youtube?: string
}

interface Props {
  data: {
    headline: string; subheadline: string; tagline: string
    ctaPrimary: string; ctaSecondary: string
    profileImage: string; backgroundImage: string
  }
  site: { availability: string; availabilityMessage: string }
  socialLinks: SocialLinks
}

// Map each key → { label, hoverColor, svg }
const SOCIAL_CONFIG: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  linkedin: {
    label: 'LinkedIn', color: 'hover:bg-[#0077b5] hover:border-[#0077b5]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  facebook: {
    label: 'Facebook', color: 'hover:bg-[#1877f2] hover:border-[#1877f2]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>,
  },
  whatsapp: {
    label: 'WhatsApp', color: 'hover:bg-[#25d366] hover:border-[#25d366]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  },
  twitter: {
    label: 'Twitter / X', color: 'hover:bg-slate-700 hover:border-slate-500',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  fiverr: {
    label: 'Fiverr', color: 'hover:bg-[#1dbf73] hover:border-[#1dbf73]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-1.Entry-6c.agent 0 0-.agents.997-.997V9.2c0-.55.448-.997.997-.997h1.606V6.34h-1.662C18.971 6.34 17.5 7.662 17.5 9.34v2.543H16v1.875h1.5V21h2.009v-7.242h1.5v-1.875zM10.5 14.756c0 1.045-.791 1.858-1.862 1.858-1.07 0-1.638-.72-1.638-1.858V9h-2V15c0 2.037 1.237 3.305 3.298 3.305 1.016 0 1.9-.4 2.452-1.148V18h1.75V9H10.5v5.756zM4 7.005a1.001 1.001 0 1 0 .002-2.002A1.001 1.001 0 0 0 4 7.005zM3 9v9h2V9H3z"/></svg>,
  },
  upwork: {
    label: 'Upwork', color: 'hover:bg-[#6fda44] hover:border-[#6fda44]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z"/></svg>,
  },
  youtube: {
    label: 'YouTube', color: 'hover:bg-[#ff0000] hover:border-[#ff0000]',
    icon: <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  },
}

// These 4 always show in the hero — links come from admin, default to '#' until set
const HERO_SOCIALS: Array<keyof SocialLinks> = ['linkedin', 'facebook', 'whatsapp', 'twitter']

export default function Hero({ data, site, socialLinks }: Props) {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f1f3d 100%)' }}>

      {/* Dot grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[600px] w-[600px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-blue-400/10 blur-[100px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-28">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">

          {/* Left: text */}
          <div>
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
                {site.availabilityMessage}
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} className="mt-6 text-5xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl">
              {data.headline.includes("Abdullah") ? (
                <>
                  {data.headline.split("Abdullah")[0]}
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Abdullah
                  </span>
                  {data.headline.split("Abdullah")[1]}
                </>
              ) : data.headline}
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="mt-4 text-xl font-medium text-blue-300">
              {data.subheadline}
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="mt-5 max-w-lg text-base leading-relaxed text-slate-400">
              {data.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-wrap gap-4">
              <button onClick={() => scrollTo('contact')} className="btn-primary text-base shadow-lg shadow-blue-900/40">
                {data.ctaPrimary}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <button onClick={() => scrollTo('work')} className="btn-outline-white text-base">
                {data.ctaSecondary}
              </button>
            </motion.div>

            {/* Social icons — always visible; links set from admin panel */}
            <motion.div {...fadeUp(0.5)} className="mt-6 flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-slate-600 mr-1">Find me on</span>
              {HERO_SOCIALS.map((key) => {
                const cfg = SOCIAL_CONFIG[key as string]
                const href = socialLinks[key] || '#'
                return (
                  <a
                    key={key}
                    href={href}
                    target={href !== '#' ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={cfg.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-200 hover:text-white hover:scale-110 ${cfg.color}`}
                  >
                    {cfg.icon}
                  </a>
                )
              })}
            </motion.div>
          </div>

          {/* Right: profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full border border-blue-500/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-8 rounded-full border border-blue-400/10 animate-[spin_30s_linear_infinite_reverse]" />

              <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-blue-600/40 shadow-2xl shadow-blue-900/50 sm:h-80 sm:w-80">
                {data.profileImage ? (
                  <Image src={data.profileImage} alt="Profile" fill className="object-cover" priority />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600/30 to-slate-700/30">
                    <span className="select-none text-[8rem] leading-none">👨‍💼</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
              </div>

              <div className="absolute -left-8 top-8 animate-float rounded-2xl bg-white px-4 py-3 shadow-xl">
                <div className="text-xl font-bold text-slate-900">$10M+</div>
                <div className="text-xs text-slate-500">Revenue Generated</div>
              </div>
              <div className="absolute -right-6 bottom-12 animate-float rounded-2xl bg-blue-600 px-4 py-3 text-white shadow-xl" style={{ animationDelay: '2s' }}>
                <div className="text-xl font-bold">200+</div>
                <div className="text-xs text-blue-200">Happy Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full fill-white" preserveAspectRatio="none" height="60">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  )
}
