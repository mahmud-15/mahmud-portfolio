import type { Image, Slug, Reference } from 'sanity'

// ─── Primitives ───────────────────────────────────────────────────────────────

export interface SanityDocument {
  _id: string
  _type: string
  _createdAt: string
  _updatedAt: string
  _rev: string
}

export interface SanityImage extends Image {
  alt?: string
  caption?: string
}

// ─── Site Settings ────────────────────────────────────────────────────────────

export interface SiteSettings extends SanityDocument {
  _type: 'siteSettings'
  siteName: string
  tagline: string
  logoLight?: SanityImage
  logoDark?: SanityImage
  defaultOgImage?: SanityImage
  availabilityStatus: 'open' | 'booked' | 'limited'
  availabilityMessage?: string
  announcementBar?: {
    enabled: boolean
    message: string
    link?: string
    bgColor?: string
  }
}

export interface SocialLinks extends SanityDocument {
  _type: 'socialLinks'
  linkedin?: string
  fiverr?: string
  upwork?: string
  twitter?: string
  youtube?: string
  instagram?: string
  whatsapp?: string
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export interface HomePage extends SanityDocument {
  _type: 'homePage'
  hero: {
    headline: string
    subheadline: string
    ctaText: string
    ctaLink: string
    backgroundImage?: SanityImage
    introVideoUrl?: string
  }
  stats: Array<{ label: string; number: string; suffix?: string }>
  clientLogos: Array<{ name: string; logo: SanityImage; link?: string }>
  featuredCaseStudies: Reference[]
  featuredTestimonials: Reference[]
  sectionVisibility: {
    stats: boolean
    clientLogos: boolean
    caseStudies: boolean
    testimonials: boolean
  }
}

// ─── About Page ───────────────────────────────────────────────────────────────

export interface AboutPage extends SanityDocument {
  _type: 'aboutPage'
  bio: unknown // PortableText
  photo?: SanityImage
  missionStatement: string
  fastFacts: Array<{ key: string; value: string }>
  resumePdf?: { asset: Reference }
}

// ─── Experience ───────────────────────────────────────────────────────────────

export interface Experience extends SanityDocument {
  _type: 'experience'
  role: string
  company: string
  companyLogo?: SanityImage
  startDate: string
  endDate?: string
  current: boolean
  description: unknown // PortableText
  achievements: string[]
  skills: string[]
  location?: string
  order: number
}

// ─── Service ──────────────────────────────────────────────────────────────────

export interface Service extends SanityDocument {
  _type: 'service'
  title: string
  icon?: string
  shortDescription: string
  description: unknown // PortableText
  pricing?: string
  deliverables: string[]
  ctaText?: string
  ctaLink?: string
  active: boolean
  order: number
}

// ─── Case Study ───────────────────────────────────────────────────────────────

export interface CaseStudy extends SanityDocument {
  _type: 'caseStudy'
  title: string
  slug: Slug
  coverImage: SanityImage
  client: { name: string; logo?: SanityImage }
  industry: string
  serviceType: Reference[]
  challenge: unknown // PortableText
  strategy: unknown // PortableText
  execution: unknown // PortableText
  results: unknown // PortableText
  metrics: Array<{ label: string; value: string; prefix?: string; suffix?: string }>
  gallery: SanityImage[]
  videoUrl?: string
  testimonial?: Reference
  tags: string[]
  publishedAt: string
  featured: boolean
  seo: SeoFields
}

// ─── Testimonial ──────────────────────────────────────────────────────────────

export interface Testimonial extends SanityDocument {
  _type: 'testimonial'
  authorName: string
  role: string
  company: string
  photo?: SanityImage
  quote: unknown // PortableText
  rating: 1 | 2 | 3 | 4 | 5
  videoUrl?: string
  source: 'fiverr' | 'linkedin' | 'upwork' | 'direct'
  date: string
  featured: boolean
  approved: boolean
}

// ─── Blog Post ────────────────────────────────────────────────────────────────

export interface BlogPost extends SanityDocument {
  _type: 'blogPost'
  title: string
  slug: Slug
  coverImage: SanityImage
  excerpt: string
  body: unknown // PortableText
  category: string
  tags: string[]
  publishedAt: string
  readingTime?: number
  relatedPosts: Reference[]
  status: 'draft' | 'published' | 'scheduled'
  scheduledAt?: string
  seo: SeoFields
}

// ─── Skill ────────────────────────────────────────────────────────────────────

export interface Skill extends SanityDocument {
  _type: 'skill'
  name: string
  category: 'sales' | 'leadership' | 'tools'
  proficiency: 1 | 2 | 3 | 4 | 5
  icon?: string
  yearsOfExperience?: number
  order: number
}

// ─── Achievement ──────────────────────────────────────────────────────────────

export interface Achievement extends SanityDocument {
  _type: 'achievement'
  title: string
  issuingOrg: string
  date: string
  description?: string
  image?: SanityImage
  link?: string
  category: 'award' | 'certification' | 'recognition'
}

// ─── Resource ─────────────────────────────────────────────────────────────────

export interface Resource extends SanityDocument {
  _type: 'resource'
  title: string
  description: string
  coverImage?: SanityImage
  file: { asset: Reference }
  emailGated: boolean
  downloadCount: number
  category: string
  featured: boolean
}

// ─── Media / Press ────────────────────────────────────────────────────────────

export interface MediaPress extends SanityDocument {
  _type: 'mediaPress'
  title: string
  outlet: string
  outletLogo?: SanityImage
  date: string
  type: 'podcast' | 'article' | 'interview' | 'speaking'
  link?: string
  description?: string
  embedCode?: string
}

// ─── Form Submission ──────────────────────────────────────────────────────────

export interface FormSubmission extends SanityDocument {
  _type: 'formSubmission'
  name: string
  email: string
  subject?: string
  message: string
  projectType?: string
  budget?: string
  status: 'new' | 'read' | 'replied' | 'archived'
  notes?: string
  submittedAt: string
}

// ─── Shared ───────────────────────────────────────────────────────────────────

export interface SeoFields {
  metaTitle?: string
  metaDescription?: string
  ogImage?: SanityImage
  noIndex?: boolean
}
