import type { Block } from 'payload'

export const PricingBlock: Block = {
  slug: 'pricing',
  labels: {
    singular: 'Pricing Section',
    plural: 'Pricing Sections',
  },
  fields: [
    {
      name: 'plans',
      type: 'array',
      label: 'Pricing Plans',
      fields: [
        {
          name: 'duration',
          type: 'text',
          label: 'Duration (e.g., "6 month")',
          required: true,
        },
        {
          name: 'price',
          type: 'text',
          label: 'Price',
          required: true,
        },
        {
          name: 'priceUnit',
          type: 'text',
          label: 'Price Unit (e.g., "/m (Single class)")',
          defaultValue: '/m',
        },
        {
          name: 'features',
          type: 'array',
          label: 'Features',
          fields: [
            {
              name: 'text',
              type: 'text',
              label: 'Feature',
              required: true,
            },
          ],
        },
        {
          name: 'buttonText',
          type: 'text',
          label: 'Button Text',
          defaultValue: 'Join Now',
        },
        {
          name: 'buttonLink',
          type: 'text',
          label: 'Button Link',
          defaultValue: '#',
        },
      ],
    },
  ],
}
