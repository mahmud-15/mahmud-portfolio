import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      fields: [
        { name: 'headline', type: 'string', title: 'Headline', validation: (r: any) => r.required() },
        { name: 'subheadline', type: 'text', title: 'Subheadline', rows: 2 },
        { name: 'ctaText', type: 'string', title: 'CTA Button Text' },
        { name: 'ctaLink', type: 'string', title: 'CTA Button Link' },
        { name: 'backgroundImage', type: 'image', title: 'Background Image', options: { hotspot: true } },
        { name: 'introVideoUrl', type: 'url', title: 'Intro Video URL' },
      ],
    }),
    defineField({
      name: 'stats',
      title: 'Stat Counters',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string' },
          { name: 'number', type: 'string', description: 'e.g. "10"' },
          { name: 'suffix', type: 'string', description: 'e.g. "M+"' },
          { name: 'prefix', type: 'string', description: 'e.g. "$"' },
        ],
        preview: { select: { title: 'label', subtitle: 'number' } },
      }],
    }),
    defineField({
      name: 'clientLogos',
      title: 'Client Logo Wall',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', type: 'string' },
          { name: 'logo', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }] },
          { name: 'link', type: 'url' },
        ],
        preview: { select: { title: 'name', media: 'logo' } },
      }],
    }),
    defineField({
      name: 'featuredCaseStudies',
      title: 'Featured Case Studies (pick 3)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'caseStudy' }] }],
      validation: (r) => r.max(3),
    }),
    defineField({
      name: 'featuredTestimonials',
      title: 'Featured Testimonials',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'testimonial' }] }],
      validation: (r) => r.max(6),
    }),
    defineField({
      name: 'sectionVisibility',
      title: 'Section Visibility',
      type: 'object',
      fields: [
        { name: 'stats', type: 'boolean', title: 'Show Stats', initialValue: true },
        { name: 'clientLogos', type: 'boolean', title: 'Show Client Logos', initialValue: true },
        { name: 'caseStudies', type: 'boolean', title: 'Show Case Studies', initialValue: true },
        { name: 'testimonials', type: 'boolean', title: 'Show Testimonials', initialValue: true },
      ],
    }),
    defineField({ name: 'seo', type: 'seoFields' }),
  ],
  preview: { prepare: () => ({ title: 'Home Page' }) },
})
