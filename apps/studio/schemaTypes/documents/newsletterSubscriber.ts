import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'newsletterSubscriber',
  title: 'Newsletter Subscriber',
  type: 'document',
  __experimental_actions: ['read', 'delete'],
  fields: [
    defineField({ name: 'email', type: 'string', readOnly: true, validation: (r) => r.required() }),
    defineField({ name: 'source', type: 'string', readOnly: true, description: 'Where they subscribed from' }),
    defineField({ name: 'subscribedAt', type: 'datetime', readOnly: true }),
    defineField({ name: 'unsubscribed', type: 'boolean', initialValue: false }),
  ],
  preview: {
    select: { title: 'email', subtitle: 'source' },
  },
  orderings: [{ title: 'Newest', name: 'newest', by: [{ field: 'subscribedAt', direction: 'desc' }] }],
})
