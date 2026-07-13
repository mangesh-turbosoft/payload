import type { CollectionConfig } from 'payload'
import { allBlocks } from '../blocks'

const migratePageData = (doc: any) => {
  if (doc.layout && doc.layout.length > 0) {
    return doc
  }

  const layout: any[] = []

  // 1. Hero Block
  layout.push({
    blockType: 'hero',
    title: doc.heroTitle || 'Gym Trainer',
    subtitle: doc.heroSubtitle || doc.subtitle || 'Hi This is Zacson',
    ctaText: doc.ctaText || 'My Courses',
    ctaLink: doc.ctaLink || '/courses',
    backgroundImage: doc.heroImage || null,
  })

  // 2. Training Categories
  layout.push({
    blockType: 'trainingCategories',
    categories: (doc.trainingCategories || []).map((cat: any) => ({
      title: cat.title,
      description: cat.description,
      image: cat.image,
      link: cat.link,
    })),
  })

  // 3. Services
  layout.push({
    blockType: 'services',
    title: doc.servicesTitle || 'What I Offer',
    services: (doc.servicesArray || []).map((serv: any) => ({
      title: serv.title,
      description: serv.description,
      icon: serv.icon,
    })),
  })

  // 4. Gallery
  layout.push({
    blockType: 'gallery',
    items: (doc.galleryItems || []).map((item: any) => ({
      title: item.title,
      image: item.image,
      link: item.link,
    })),
  })

  // 5. Pricing
  layout.push({
    blockType: 'pricing',
    plans: (doc.pricingPlans || []).map((plan: any) => ({
      duration: plan.duration,
      price: plan.price,
      priceUnit: plan.priceUnit,
      features: plan.features,
      buttonText: plan.buttonText,
      buttonLink: plan.buttonLink,
    })),
  })

  // 6. About Me
  layout.push({
    blockType: 'aboutMe',
    title: doc.aboutTitle || 'About Me',
    description: doc.aboutDescription || null,
    additionalText: doc.aboutAdditionalText || null,
    image: doc.aboutImage || null,
    buttonText: doc.aboutButtonText || 'My Courses',
    buttonLink: doc.aboutButtonLink || '/courses',
  })

  // 7. Blog
  layout.push({
    blockType: 'blog',
    posts: (doc.blogPosts || []).map((post: any) => ({
      title: post.title,
      category: post.category,
      image: post.image,
      link: post.link,
    })),
  })

  // 8. Video
  layout.push({
    blockType: 'video',
    videoUrl: doc.videoUrl || 'https://www.youtube.com/watch?v=up68UAfH0d0',
    backgroundImage: doc.videoBgImage || null,
  })

  // 9. Contact Info
  layout.push({
    blockType: 'contactInfo',
    contactInfo: (doc.contactInfo || []).map((info: any) => ({
      title: info.title,
      icon: info.icon,
      details: info.details,
    })),
  })

  doc.layout = layout
  return doc
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  hooks: {
    afterRead: [
      ({ doc }) => {
        return migratePageData(doc)
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Page Settings',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Title',
              required: true,
            },
            {
              name: 'slug',
              type: 'text',
              label: 'Slug',
              required: true,
              unique: true,
            },
          ],
        },
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Flexible Rows Layout',
              blocks: allBlocks,
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seo',
              type: 'group',
              label: 'SEO Metadata',
              fields: [
                {
                  name: 'metaTitle',
                  type: 'text',
                  label: 'Meta Title',
                },
                {
                  name: 'metaDescription',
                  type: 'textarea',
                  label: 'Meta Description',
                },
                {
                  name: 'ogImage',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Open Graph Image',
                },
                {
                  name: 'noIndex',
                  type: 'checkbox',
                  label: 'Disable Search Engine Indexing (noindex)',
                  defaultValue: false,
                },
                {
                  name: 'canonicalUrl',
                  type: 'text',
                  label: 'Canonical URL Override',
                },
                {
                  name: 'structuredData',
                  type: 'json',
                  label: 'Structured Data (JSON-LD)',
                },
              ],
            },
          ],
        },
      ],
    },
    // Hidden legacy fields for background data migration
    { name: 'heroTitle', type: 'text', admin: { hidden: true } },
    { name: 'heroSubtitle', type: 'textarea', admin: { hidden: true } },
    { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { hidden: true } },
    { name: 'aboutTitle', type: 'text', admin: { hidden: true } },
    { name: 'aboutContent', type: 'textarea', admin: { hidden: true } },
    {
      name: 'services',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'icon', type: 'text' },
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },
    { name: 'contactTitle', type: 'text', admin: { hidden: true } },
    { name: 'contactDescription', type: 'textarea', admin: { hidden: true } },
    { name: 'companyName', type: 'text', admin: { hidden: true } },
    { name: 'address', type: 'text', admin: { hidden: true } },
    { name: 'email', type: 'text', admin: { hidden: true } },
    { name: 'phone', type: 'text', admin: { hidden: true } },
    { name: 'subtitle', type: 'text', admin: { hidden: true } },
    { name: 'ctaText', type: 'text', admin: { hidden: true } },
    { name: 'ctaLink', type: 'text', admin: { hidden: true } },
    {
      name: 'trainingCategories',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'link', type: 'text' },
      ],
    },
    { name: 'servicesTitle', type: 'text', admin: { hidden: true } },
    {
      name: 'servicesArray',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'icon', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'galleryItems',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'link', type: 'text' },
      ],
    },
    {
      name: 'pricingPlans',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'duration', type: 'text' },
        { name: 'price', type: 'text' },
        { name: 'priceUnit', type: 'text' },
        {
          name: 'features',
          type: 'array',
          fields: [{ name: 'text', type: 'text' }],
        },
        { name: 'buttonText', type: 'text' },
        { name: 'buttonLink', type: 'text' },
      ],
    },
    { name: 'aboutDescription', type: 'richText', admin: { hidden: true } },
    { name: 'aboutAdditionalText', type: 'richText', admin: { hidden: true } },
    { name: 'aboutImage', type: 'upload', relationTo: 'media', admin: { hidden: true } },
    { name: 'aboutButtonText', type: 'text', admin: { hidden: true } },
    { name: 'aboutButtonLink', type: 'text', admin: { hidden: true } },
    {
      name: 'blogPosts',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'category', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'link', type: 'text' },
      ],
    },
    { name: 'videoUrl', type: 'text', admin: { hidden: true } },
    { name: 'videoBgImage', type: 'upload', relationTo: 'media', admin: { hidden: true } },
    {
      name: 'contactInfo',
      type: 'array',
      admin: { hidden: true },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'icon', type: 'upload', relationTo: 'media' },
        {
          name: 'details',
          type: 'array',
          fields: [{ name: 'text', type: 'text' }],
        },
      ],
    },
  ],
}
