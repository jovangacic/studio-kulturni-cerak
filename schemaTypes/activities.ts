import {defineField, defineType} from 'sanity'

export const activityType = defineType({
  name: 'activity',
  title: 'Aktivnost',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Naslov',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titleEn',
      title: 'Title (EN)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Tip',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Događaj', value: 'EVENT' },
          { title: 'Akcija', value: 'ACTION' },
          { title: 'Edukacija', value: 'EDUCATION' },
          { title: 'Brendiranje', value: 'BRANDING' },
          { title: 'Mediji', value: 'MEDIA' },
          { title: 'Gostovanje', value: 'GUEST_APPEARANCE' },
          { title: 'Nagrada', value: 'AWARD' },
          { title: 'Ostalo', value: 'OTHER' },
        ],
        layout: 'grid',
      },
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Podnaslov',
      type: 'string',
    }),
    defineField({
      name: 'subtitleEn',
      title: 'Subtitle (EN)',
      type: 'string',
    }),
    defineField({
      name: 'scheduledAt',
      title: 'Datum održavanja',
      type: 'array',
      of: [{ type: 'datetime' }],
    }),
    defineField({
      name: 'schedule',
      title: 'Termin',
      type: 'object',
      fields: [
        {
          name: 'from',
          title: 'Od',
          type: 'datetime',
          validation: (rule) => rule.required(),
        },
        {
          name: 'to',
          title: 'Do',
          type: 'datetime',
          validation: (rule) =>
            rule.required().min(rule.valueOfField('from')),
        },
      ],
    }),
    defineField({
      name: 'coverImage',
      title: 'Naslovna slika',
      type: 'image',
    }),
    defineField({
      name: 'coverVideo',
      title: 'Naslovni video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
    }),
    defineField({
      name: 'content',
      title: 'Sadržaj',
      type: 'array',
      of: [
        { type: 'block' }, //text
        {
          type: 'image',   //inline images
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
            },
          ],
        },
      ],
    },),
    defineField({
      name: 'contentEn',
      title: 'Content (EN)',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Galerija',
      type: 'array',
      of: [{ type: 'image' }],
    }),
     defineField({
            name: 'url',
            title: 'URL',
            type: 'url',
    }),
    defineField({
      name: 'attachments',
      title: 'Prilozi',
      type: 'array',
      of: [{ type: 'file' }],
    }),
  ],
})