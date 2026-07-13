import type { Block } from 'payload'

export const RichContentBlock: Block = {
  slug: 'richContent',
  labels: {
    singular: 'Rich Content Block',
    plural: 'Rich Content Blocks',
  },
  fields: [
    {
      name: 'content',
      type: 'richText',
      label: 'Content',
      required: true,
    },
  ],
}
