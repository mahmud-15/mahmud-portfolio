'use client'
import { siteData } from '@/lib/staticData'
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function CTA() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-dark p-12 text-center sm:p-16"
          style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0f1f3d 100%)' }}>

          {/* Glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative">
            <span className="section-label text-blue-400">Let's Talk</span>
            <h2 className="mt-2 text-4xl font-bold text-white sm:text-5xl">
              Ready to Grow Your Revenue?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-400">
              Let's have a real conversation about your sales challenges and build a clear plan to fix them.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <button onClick={() => scrollTo('contact')} className="btn-primary text-base shadow-lg shadow-blue-900/50">
                Book a Free Strategy Call
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </button>
              <a
                href={`https://wa.me/${siteData.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-white text-base"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.533 5.853L0 24l6.335-1.51A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-4.964-1.342l-.357-.212-3.76.896.934-3.642-.233-.374A9.818 9.818 0 1112 21.818z"/></svg>
                WhatsApp Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
