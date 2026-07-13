import type { Block } from 'payload'

export const ContactInfoBlock: Block = {
  slug: 'contactInfo',
  labels: {
    singular: 'Contact Info Section',
    plural: 'Contact Info Sections',
  },
  fields: [
    {
      name: 'contactInfo',
      type: 'array',
      label: 'Contact Information List',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Contact Type (e.g., "Location", "Phone")',
          required: true,
        },
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          label: 'Contact Icon',
        },
        {
          name: 'details',
          type: 'array',
          label: 'Contact Details',
          fields: [
            {
              name: 'text',
              type: 'text',
              label: 'Detail Text',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
