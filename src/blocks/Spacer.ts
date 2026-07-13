import type { Block } from 'payload'

export const SpacerBlock: Block = {
  slug: 'spacer',
  labels: {
    singular: 'Spacer Block',
    plural: 'Spacer Blocks',
  },
  fields: [
    {
      name: 'height',
      type: 'select',
      label: 'Height',
      required: true,
      defaultValue: 'medium',
      options: [
        { label: 'Small (24px)', value: 'small' },
        { label: 'Medium (48px)', value: 'medium' },
        { label: 'Large (96px)', value: 'large' },
        { label: 'Extra Large (144px)', value: 'xlarge' },
      ],
    },
  ],
}
