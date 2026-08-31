import {defineField, defineType} from 'sanity'

export const initiativeNoteType = defineType({
  name: 'initiativeNote',
  title: 'Inicijative/Dopisi',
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
      name: 'link',
      title: 'Link',
      type: 'url',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Datum',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Odgovoreno', value: 'answered'},
          {title: 'Usvojeno', value: 'approved'},
          {title: 'Odbijeno', value: 'rejected'}
        ]
      },
    }),
    defineField({
      name: "category",
      title: "Kategorija",
      type: "string",
      options: {
        list: [
          { title: "Inicijativa", value: "initiative" },
          { title: "Primedba na planove", value: "planObjection" },
          { title: "Peticija", value: "petition" },
          { title: "Elaborat", value: "elaborat" },
          { title: "Prijava", value: "application" },
      ]},
     validation: (rule) => rule.required(),
    }),
    ],
})