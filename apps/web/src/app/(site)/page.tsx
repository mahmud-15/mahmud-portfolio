import { getContent } from '@/lib/content'
import Hero           from '@/components/sections/Hero'
import About          from '@/components/sections/About'
import Services       from '@/components/sections/Services'
import Experience     from '@/components/sections/Experience'
import CaseStudies    from '@/components/sections/CaseStudies'
import Testimonials   from '@/components/sections/Testimonials'
import Skills         from '@/components/sections/Skills'
import BlogPreview    from '@/components/sections/BlogPreview'
import Newsletter     from '@/components/sections/Newsletter'
import ContactSection from '@/components/sections/ContactSection'

// Re-read content on every request so admin edits show immediately
export const dynamic = 'force-dynamic'

export default function HomePage() {
  const c = getContent()
  return (
    <main>
      <Hero         data={c.hero}         site={c.site}   socialLinks={c.socialLinks} />
      <About        data={c.about}        stats={c.stats} />
      <Services     data={c.services} />
      <Experience   data={c.experience} />
      <CaseStudies  data={c.caseStudies} />
      <Testimonials data={c.testimonials} />
      <Skills       data={c.skills} />
      <BlogPreview  data={c.blog} />
      <Newsletter />
      <ContactSection data={c.site} />
    </main>
  )
}
