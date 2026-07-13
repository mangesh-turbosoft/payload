import type { Block } from 'payload'

export const GalleryBlock: Block = {
  slug: 'gallery',
  labels: {
    singular: 'Gallery Section',
    plural: 'Gallery Sections',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Gallery Items',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Gallery Item Title',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Gallery Image',
          required: true,
        },
        {
          name: 'link',
          type: 'text',
          label: 'Gallery Link',
          defaultValue: '/gallery',
        },
      ],
    },
  ],
}
