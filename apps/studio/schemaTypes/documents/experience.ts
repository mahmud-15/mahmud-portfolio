import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({ name: 'role', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'company', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'companyLogo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'startDate', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'endDate', type: 'date' }),
    defineField({ name: 'current', type: 'boolean', initialValue: false }),
    defineField({ name: 'description', type: 'portableTextBody' }),
    defineField({ name: 'achievements', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'skills', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'order', type: 'number' }),
  ],
  preview: {
    select: { title: 'role', subtitle: 'company', media: 'companyLogo' },
    prepare({ title, subtitle, media }) {
      return { title, subtitle, media }
    },
  },
  orderings: [{ title: 'Most Recent', name: 'recent', by: [{ field: 'startDate', direction: 'desc' }] }],
})
