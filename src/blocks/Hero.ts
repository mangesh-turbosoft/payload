import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: {
    singular: 'Hero Section',
    plural: 'Hero Sections',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
      defaultValue: 'Hi This is Zacson',
    },
    {
      name: 'ctaText',
      type: 'text',
      label: 'Call-to-Action Button Text',
      defaultValue: 'My Courses',
    },
    {
      name: 'ctaLink',
      type: 'text',
      label: 'Call-to-Action Link',
      defaultValue: '/courses',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Hero Background Image',
    },
  ],
}
