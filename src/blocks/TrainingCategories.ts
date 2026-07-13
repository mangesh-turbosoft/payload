import type { Block } from 'payload'

export const TrainingCategoriesBlock: Block = {
  slug: 'trainingCategories',
  labels: {
    singular: 'Training Categories Section',
    plural: 'Training Categories Sections',
  },
  fields: [
    {
      name: 'categories',
      type: 'array',
      label: 'Categories',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Category Image',
        },
        {
          name: 'link',
          type: 'text',
          label: 'Link',
          defaultValue: '/courses',
        },
      ],
    },
  ],
}
