import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'formSubmission',
  title: 'Form Submission',
  type: 'document',
  // Readonly — created via API route, not Studio
  __experimental_actions: ['read', 'update', 'delete'],
  fields: [
    defineField({ name: 'name', type: 'string', readOnly: true }),
    defineField({ name: 'email', type: 'string', readOnly: true }),
    defineField({ name: 'subject', type: 'string', readOnly: true }),
    defineField({ name: 'message', type: 'text', readOnly: true }),
    defineField({ name: 'projectType', type: 'string', readOnly: true }),
    defineField({ name: 'budget', type: 'string', readOnly: true }),
    defineField({
      name: 'status',
      type: 'string',
      options: { list: ['new', 'read', 'replied', 'archived'], layout: 'radio' },
      initialValue: 'new',
    }),
    defineField({ name: 'notes', title: 'Internal Notes', type: 'text', rows: 4 }),
    defineField({ name: 'submittedAt', type: 'datetime', readOnly: true }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'email', status: 'status' },
    prepare({ title, subtitle, status }: any) {
      const icon = status === 'new' ? '🔴' : status === 'replied' ? '✅' : '⚪'
      return { title: `${icon} ${title}`, subtitle }
    },
  },
  orderings: [{ title: 'Newest First', name: 'newest', by: [{ field: 'submittedAt', direction: 'desc' }] }],
})
