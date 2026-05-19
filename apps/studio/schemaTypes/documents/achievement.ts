import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'achievement',
  title: 'Achievement',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'issuingOrg', title: 'Issuing Organization', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'date', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'link', type: 'url' }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: ['award', 'certification', 'recognition'], layout: 'radio' },
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'issuingOrg', media: 'image' },
  },
  orderings: [{ title: 'Newest', name: 'newest', by: [{ field: 'date', direction: 'desc' }] }],
})
