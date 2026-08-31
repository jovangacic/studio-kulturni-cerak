import { defineField, defineType } from 'sanity'

export const archiveDocumentType = defineType({
  name: 'archiveDocument',
  title: 'Arhivski dokument',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Naslov',
      type: 'string',
      validation: (rule) => rule.required()
    },
    {
      name: 'titleEn',
      title: 'Title (EN)',
      type: 'string',
      validation: (rule) => rule.required()
    },
    {
      name: 'docType',
      title: 'Tip dokumenta',
      type: 'string',
      options: {
        list: [
          { title: 'Urbanistički plan', value: 'URBAN_PLAN' },
          { title: 'Građevinski plan', value: 'BLUEPRINT' },
          { title: 'Izveštaj', value: 'REPORT' },
          { title: 'Pismo', value: 'LETTER' },
          { title: 'Fotografija', value: 'PHOTO' },
          { title: 'Mapa', value: 'MAP' }
        ],
        layout: 'radio'
      },
      validation: (rule) => rule.required()
    },
    {
      name: 'year',
      title: 'Godina',
      type: 'number',
    validation: (rule) => rule.required()
    },
    {
      name: 'source',
      title: 'Izvor / Autor',
      type: 'string'
    },
    {
      name: 'summary',
      title: 'Kratak opis',
      type: 'text'
    },
    {
      name: 'summaryEn',
      title: 'Summary (EN)',
      type: 'text'
    },
    {
      name: 'file',
      title: 'Glavni fajl',
      type: 'file',
      options: {
        accept: '.pdf,image/*'
      },
      validation: (rule) => rule.required()
    },
    {
      name: 'images',
      title: 'Dodatne slike',
      type: 'array',
      of: [{ type: 'image' }]
    },
    {
      name: 'collection',
      title: 'Kolekcija',
      type: 'reference',
      to: [{ type: 'archiveCollection' }]
    },
    {
      name: 'tags',
      title: 'Oznake',
      type: 'array',
      of: [{ type: 'string' }]
    }
  ]
})
