import { defineField, defineType } from 'sanity'

export const archiveCollectionType = defineType({
    name: 'archiveCollection',
    title: 'Arhivska Kolekcija',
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
            validation: (rule) => rule.required(),
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title'
            },
            validation: (rule) => rule.required(),
        },
        {
            name: 'description',
            title: 'Opis',
            type: 'text',
            validation: (rule) => rule.required(),
        },
        {
            name: 'descriptionEn',
            title: 'Description (EN)',
            type: 'text',
            validation: (rule) => rule.required(),
        },
        {
            name: 'dateRange',
            title: 'Raspon godina',
            type: 'object',
            fields: [
                { name: 'from', type: 'number', title: 'Od godine' },
                { name: 'to', type: 'number', title: 'Do godine' }
            ]
        },
        {
            name: 'tags',
            title: 'Oznake',
            type: 'array',
            of: [{ type: 'string' }]
        }
    ]
})
