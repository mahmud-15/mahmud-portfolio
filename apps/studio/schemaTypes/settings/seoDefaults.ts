import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'seoDefaults',
  title: 'SEO Defaults',
  type: 'document',
  fields: [
    defineField({ name: 'titleTemplate', type: 'string', description: 'Use %s for page title. e.g. "%s | Abdullah Al Mahmud"' }),
    defineField({ name: 'defaultDescription', type: 'text', rows: 3 }),
    defineField({ name: 'defaultOgImage', type: 'image' }),
    defineField({ name: 'gscVerification', title: 'Google Search Console Verification Code', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'SEO Defaults' }) },
})
