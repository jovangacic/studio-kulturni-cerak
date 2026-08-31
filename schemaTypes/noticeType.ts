import { defineField, defineType } from 'sanity'

export const noticeType = defineType({
  name: 'notice',
  title: 'Obaveštenje',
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
      name: 'body',
      title: 'Sadržaj',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'bodyEn',
      title: 'Body (EN)',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Datum objave',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    {
      name: 'category',
      title: 'Kategorija',
      type: 'string',
      options: {
        list: [
          { title: 'Opšte', value: 'GENERAL' },
          { title: 'Događaj', value: 'EVENT' },
          { title: 'Održavanje', value: 'MAINTENANCE' },
          { title: 'Upozorenje / Alarm', value: 'ALERT' },
          { title: 'Javna usluga', value: 'SERVICE' }
        ],
        layout: 'radio'
      },
      initialValue: 'GENERAL'
    },
    {
      name: 'priority',
      title: 'Prioritet',
      type: 'string',
      options: {
        list: [
          { title: 'Normalan', value: 'NORMAL' },
          { title: 'Važno', value: 'IMPORTANT' },
          { title: 'Hitno', value: 'URGENT' }
        ]
      },
      initialValue: 'NORMAL'
    },

    {
      name: 'pinned',
      title: 'Prikači na vrh',
      type: 'boolean',
      initialValue: false
    },

    {
      name: 'publishFrom',
      title: 'Vidljivo od',
      type: 'datetime',
      initialValue: () => new Date().toISOString()
    },

    {
      name: 'publishUntil',
      title: 'Vidljivo do',
      type: 'datetime',
      description: 'Ostavite prazno za trajna obaveštenja'
    },

    {
      name: 'issuedBy',
      title: 'Izdato od strane',
      type: 'string',
      description: 'npr. Opština, UO, Kulturni Cerak...'
    },

    {
      name: 'attachments',
      title: 'Prilozi',
      type: 'array',
      of: [
        { type: 'file' },
        { type: 'image' }
      ]
    }
  ],

  preview: {
    select: {
      title: 'title',
      priority: 'priority',
      type: 'type'
    },
    prepare({ title, priority, type }) {
      return {
        title,
        subtitle: `${type} · ${priority}`
      }
    }
  }
})