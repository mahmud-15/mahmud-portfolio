import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({ name: 'coverImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'file', type: 'file', validation: (r) => r.required() }),
    defineField({ name: 'emailGated', title: 'Require email to download', type: 'boolean', initialValue: true }),
    defineField({ name: 'downloadCount', type: 'number', initialValue: 0, readOnly: true }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: ['Templates', 'Guides', 'Checklists', 'Scripts', 'Other'] },
    }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'coverImage' },
  },
})
