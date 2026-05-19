import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'siteName', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'logoLight', title: 'Logo (Light bg)', type: 'image' }),
    defineField({ name: 'logoDark', title: 'Logo (Dark bg)', type: 'image' }),
    defineField({ name: 'defaultOgImage', title: 'Default OG Image', type: 'image' }),
    defineField({
      name: 'availabilityStatus',
      type: 'string',
      options: { list: ['open', 'limited', 'booked'], layout: 'radio' },
      initialValue: 'open',
    }),
    defineField({ name: 'availabilityMessage', type: 'string', description: 'Shown in the site header badge' }),
    defineField({
      name: 'announcementBar',
      type: 'object',
      fields: [
        { name: 'enabled', type: 'boolean', initialValue: false },
        { name: 'message', type: 'string' },
        { name: 'link', type: 'url' },
        { name: 'bgColor', type: 'string', description: 'Hex color (e.g. #3b82f6)', initialValue: '#3b82f6' },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
})
