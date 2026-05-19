import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'icon', type: 'string', description: 'Emoji or icon name' }),
    defineField({ name: 'shortDescription', type: 'text', rows: 2, validation: (r) => r.required().max(200) }),
    defineField({ name: 'description', type: 'portableTextBody' }),
    defineField({ name: 'pricing', type: 'string', description: 'e.g. "Starting at $500/mo"' }),
    defineField({ name: 'deliverables', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'ctaText', type: 'string' }),
    defineField({ name: 'ctaLink', type: 'string' }),
    defineField({ name: 'active', type: 'boolean', initialValue: true }),
    defineField({ name: 'order', type: 'number', validation: (r) => r.required() }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'pricing' },
    prepare({ title, subtitle }) {
      return { title, subtitle: subtitle ?? 'No pricing set' }
    },
  },
  orderings: [{ title: 'Display Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
})
