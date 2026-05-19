import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'integrationSettings',
  title: 'Integrations',
  type: 'document',
  fields: [
    defineField({ name: 'gaId', title: 'Google Analytics ID', type: 'string', description: 'e.g. G-XXXXXXXXXX' }),
    defineField({ name: 'metaPixelId', title: 'Meta Pixel ID', type: 'string' }),
    defineField({ name: 'hotjarId', title: 'Hotjar ID', type: 'string' }),
    defineField({ name: 'calendlyUrl', title: 'Calendly URL', type: 'url' }),
    defineField({ name: 'whatsappNumber', title: 'WhatsApp Business Number', type: 'string', description: 'Include country code, e.g. +8801XXXXXXXXX' }),
  ],
  preview: { prepare: () => ({ title: 'Integrations' }) },
})
