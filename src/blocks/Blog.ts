import type { Block } from 'payload'

export const BlogBlock: Block = {
  slug: 'blog',
  labels: {
    singular: 'Blog Section',
    plural: 'Blog Sections',
  },
  fields: [
    {
      name: 'posts',
      type: 'array',
      label: 'Blog Posts',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Post Title',
          required: true,
        },
        {
          name: 'category',
          type: 'text',
          label: 'Post Category',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Post Image',
        },
        {
          name: 'link',
          type: 'text',
          label: 'Post Link',
          defaultValue: '/blog',
        },
      ],
    },
  ],
}
