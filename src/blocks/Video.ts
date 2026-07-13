import type { Block } from 'payload'

export const VideoBlock: Block = {
  slug: 'video',
  labels: {
    singular: 'Video Section',
    plural: 'Video Sections',
  },
  fields: [
    {
      name: 'videoUrl',
      type: 'text',
      label: 'Video URL',
      defaultValue: 'https://www.youtube.com/watch?v=up68UAfH0d0',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Video Background Image',
    },
  ],
}
