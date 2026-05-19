import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'coverImage', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }], validation: (r) => r.required() }),
    defineField({
      name: 'client',
      type: 'object',
      fields: [
        { name: 'name', type: 'string', title: 'Client Name', validation: (r: any) => r.required() },
        { name: 'logo', type: 'image', title: 'Client Logo', fields: [{ name: 'alt', type: 'string' }] },
      ],
    }),
    defineField({ name: 'industry', type: 'string', options: { list: ['SaaS', 'E-commerce', 'Real Estate', 'Healthcare', 'Finance', 'Education', 'Agency', 'Other'] } }),
    defineField({ name: 'serviceType', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }] }),
    defineField({ name: 'challenge', title: 'Challenge', type: 'portableTextBody' }),
    defineField({ name: 'strategy', title: 'Strategy', type: 'portableTextBody' }),
    defineField({ name: 'execution', title: 'Execution', type: 'portableTextBody' }),
    defineField({ name: 'results', title: 'Results', type: 'portableTextBody' }),
    defineField({
      name: 'metrics',
      title: 'Key Metrics',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', title: 'Label (e.g. Revenue Generated)' },
          { name: 'value', type: 'string', title: 'Value (e.g. 2.4)' },
          { name: 'prefix', type: 'string', title: 'Prefix (e.g. $)' },
          { name: 'suffix', type: 'string', title: 'Suffix (e.g. M)' },
        ],
        preview: { select: { title: 'label', subtitle: 'value' } },
      }],
    }),
    defineField({ name: 'gallery', type: 'array', of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }] }] }),
    defineField({ name: 'videoUrl', type: 'url', title: 'Video URL (YouTube/Vimeo)' }),
    defineField({ name: 'testimonial', type: 'reference', to: [{ type: 'testimonial' }] }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'publishedAt', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'seo', type: 'seoFields' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'client.name', media: 'coverImage' },
    prepare({ title, subtitle, media }) {
      return { title, subtitle: `Client: ${subtitle ?? 'Unknown'}`, media }
    },
  },
  orderings: [
    { title: 'Newest', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] },
    { title: 'Featured First', name: 'featured', by: [{ field: 'featured', direction: 'desc' }] },
  ],
})
