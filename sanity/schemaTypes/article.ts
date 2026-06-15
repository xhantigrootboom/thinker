import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'article',
  title: 'Editorial Articles',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Headline',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'issueCode',
      title: 'Issue Code (e.g., N°01)',
      type: 'string',
      initialValue: 'N°01',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Editorial Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication Date',
      type: 'datetime',
    }),
    defineField({
      name: 'body',
      title: 'Content Body',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true } }
      ],
    }),
  ],
})