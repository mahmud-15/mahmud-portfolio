import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'category',
      type: 'string',
      options: { list: ['sales', 'leadership', 'tools'], layout: 'radio' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'proficiency', type: 'number', options: { list: [1, 2, 3, 4, 5] }, validation: (r) => r.required() }),
    defineField({ name: 'icon', type: 'string', description: 'Emoji or icon identifier' }),
    defineField({ name: 'yearsOfExperience', type: 'number' }),
    defineField({ name: 'order', type: 'number' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'category' },
  },
  orderings: [{ title: 'Display Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
})
