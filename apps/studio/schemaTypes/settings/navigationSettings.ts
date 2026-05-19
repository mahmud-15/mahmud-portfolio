import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'navigationSettings',
  title: 'Navigation',
  type: 'document',
  fields: [
    defineField({
      name: 'headerItems',
      title: 'Header Menu',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', validation: (r: any) => r.required() },
          { name: 'link', type: 'string', validation: (r: any) => r.required() },
          { name: 'external', type: 'boolean', title: 'Open in new tab', initialValue: false },
        ],
        preview: { select: { title: 'label', subtitle: 'link' } },
      }],
    }),
    defineField({
      name: 'ctaButton',
      title: 'Header CTA Button',
      type: 'object',
      fields: [
        { name: 'text', type: 'string' },
        { name: 'link', type: 'string' },
      ],
    }),
    defineField({
      name: 'footerColumns',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', type: 'string' },
          {
            name: 'links',
            type: 'array',
            of: [{
              type: 'object',
              fields: [
                { name: 'label', type: 'string' },
                { name: 'link', type: 'string' },
              ],
            }],
          },
        ],
        preview: { select: { title: 'title' } },
      }],
    }),
  ],
  preview: { prepare: () => ({ title: 'Navigation' }) },
})
