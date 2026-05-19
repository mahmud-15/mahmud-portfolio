import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    defineField({ name: 'calendlyLink', type: 'url', title: 'Calendly Link' }),
    defineField({ name: 'whatsapp', type: 'string', title: 'WhatsApp Number' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'address', type: 'string' }),
    defineField({ name: 'responseTime', type: 'string', title: 'Response Time Message', description: 'e.g. "Usually responds within 2 hours"' }),
    defineField({ name: 'seo', type: 'seoFields' }),
  ],
  preview: { prepare: () => ({ title: 'Contact Page' }) },
})
