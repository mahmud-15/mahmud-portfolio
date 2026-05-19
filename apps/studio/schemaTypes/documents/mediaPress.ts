import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'mediaPress',
  title: 'Media & Press',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'outlet', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'outletLogo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'date', type: 'date', validation: (r) => r.required() }),
    defineField({
      name: 'type',
      type: 'string',
      options: { list: ['podcast', 'article', 'interview', 'speaking'], layout: 'radio' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'link', type: 'url' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'embedCode', type: 'text', title: 'Embed Code (iframe)', rows: 4 }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'outlet', media: 'outletLogo' },
  },
  orderings: [{ title: 'Newest', name: 'newest', by: [{ field: 'date', direction: 'desc' }] }],
})
