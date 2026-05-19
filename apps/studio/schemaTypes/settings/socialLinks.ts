import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'socialLinks',
  title: 'Social Links',
  type: 'document',
  fields: [
    defineField({ name: 'linkedin', type: 'url' }),
    defineField({ name: 'fiverr', type: 'url' }),
    defineField({ name: 'upwork', type: 'url' }),
    defineField({ name: 'twitter', type: 'url' }),
    defineField({ name: 'youtube', type: 'url' }),
    defineField({ name: 'instagram', type: 'url' }),
    defineField({ name: 'whatsapp', type: 'string', title: 'WhatsApp Number (with country code)' }),
  ],
  preview: { prepare: () => ({ title: 'Social Links' }) },
})
