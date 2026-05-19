import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title', maxLength: 96 }, validation: (r) => r.required() }),
    defineField({ name: 'coverImage', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }] }),
    defineField({ name: 'excerpt', type: 'text', rows: 3, validation: (r) => r.required().max(300) }),
    defineField({ name: 'body', type: 'portableTextBody', validation: (r) => r.required() }),
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: ['Sales Strategy', 'Leadership', 'B2B Growth', 'Cold Outreach', 'Case Study', 'Personal'],
      },
    }),
    defineField({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({
      name: 'status',
      type: 'string',
      options: { list: ['draft', 'published', 'scheduled'], layout: 'radio' },
      initialValue: 'draft',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
    defineField({ name: 'scheduledAt', title: 'Schedule publish date', type: 'datetime' }),
    defineField({ name: 'relatedPosts', type: 'array', of: [{ type: 'reference', to: [{ type: 'blogPost' }] }], validation: (r) => r.max(3) }),
    defineField({ name: 'seo', type: 'seoFields' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'status', media: 'coverImage' },
    prepare({ title, subtitle, media }) {
      const icon = subtitle === 'published' ? '✅' : subtitle === 'scheduled' ? '🕐' : '📝'
      return { title, subtitle: `${icon} ${subtitle}`, media }
    },
  },
  orderings: [
    { title: 'Newest', name: 'newest', by: [{ field: 'publishedAt', direction: 'desc' }] },
    { title: 'Draft First', name: 'drafts', by: [{ field: 'status', direction: 'asc' }] },
  ],
})
