import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({ name: 'bio', title: 'Bio', type: 'portableTextBody', validation: (r) => r.required() }),
    defineField({ name: 'photo', type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }] }),
    defineField({ name: 'missionStatement', type: 'text', rows: 3 }),
    defineField({
      name: 'fastFacts',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'key', type: 'string' },
          { name: 'value', type: 'string' },
        ],
        preview: { select: { title: 'key', subtitle: 'value' } },
      }],
    }),
    defineField({ name: 'resumePdf', title: 'Downloadable Resume (PDF)', type: 'file' }),
    defineField({ name: 'seo', type: 'seoFields' }),
  ],
  preview: { prepare: () => ({ title: 'About Page' }) },
})
