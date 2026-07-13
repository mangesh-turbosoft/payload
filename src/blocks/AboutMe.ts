import type { Block } from 'payload'

export const AboutMeBlock: Block = {
  slug: 'aboutMe',
  labels: {
    singular: 'About Me Section',
    plural: 'About Me Sections',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      defaultValue: 'About Me',
    },
    {
      name: 'description',
      type: 'richText',
      label: 'About Description',
    },
    {
      name: 'additionalText',
      type: 'richText',
      label: 'About Additional Text',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'About Section Image',
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Button Text',
      defaultValue: 'My Courses',
    },
    {
      name: 'buttonLink',
      type: 'text',
      label: 'Button Link',
      defaultValue: '/courses',
    },
  ],
}
