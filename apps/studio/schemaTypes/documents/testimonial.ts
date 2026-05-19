import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'authorName', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'company', type: 'string' }),
    defineField({ name: 'photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'quote', type: 'portableTextBody', validation: (r) => r.required() }),
    defineField({
      name: 'rating',
      type: 'number',
      options: { list: [1, 2, 3, 4, 5] },
      validation: (r) => r.required().min(1).max(5),
    }),
    defineField({ name: 'videoUrl', title: 'Video Testimonial URL', type: 'url' }),
    defineField({
      name: 'source',
      type: 'string',
      options: { list: ['fiverr', 'linkedin', 'upwork', 'direct'], layout: 'radio' },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'date', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'approved', type: 'boolean', initialValue: true }),
  ],
  preview: {
    select: { title: 'authorName', subtitle: 'company', media: 'photo' },
    prepare({ title, subtitle, media }) {
      return { title, subtitle, media }
    },
  },
})
