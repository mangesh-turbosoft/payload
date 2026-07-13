# Gym Template Dynamic Implementation Guide

## Overview
All sections of the gym template are now fully dynamic and connected to Payload CMS. All content can be managed from the admin dashboard.

## Collections & Fields Required

### 1. Pages Collection
Add the following fields to your `Pages` collection for the homepage:

```typescript
// Hero Section Fields
{
  name: 'heroTitle',
  type: 'text',
  defaultValue: 'Gym Trainer'
}
{
  name: 'subtitle',
  type: 'text',
  defaultValue: 'Hi This is Zacson'
}
{
  name: 'ctaText',
  type: 'text',
  defaultValue: 'My Courses'
}
{
  name: 'ctaLink',
  type: 'text',
  defaultValue: '/courses'
}

// Training Categories
{
  name: 'trainingCategories',
  type: 'array',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'description',
      type: 'textarea'
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media'
    },
    {
      name: 'link',
      type: 'text'
    }
  ]
}

// Services
{
  name: 'servicesTitle',
  type: 'text',
  defaultValue: 'What I Offer'
}
{
  name: 'services',
  type: 'array',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'description',
      type: 'textarea'
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media'
    }
  ]
}

// Gallery Items
{
  name: 'galleryItems',
  type: 'array',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true
    },
    {
      name: 'link',
      type: 'text'
    }
  ]
}

// Pricing Plans
{
  name: 'pricingPlans',
  type: 'array',
  fields: [
    {
      name: 'duration',
      type: 'text',
      required: true
    },
    {
      name: 'price',
      type: 'text',
      required: true
    },
    {
      name: 'priceUnit',
      type: 'text',
      defaultValue: '/m'
    },
    {
      name: 'features',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true
        }
      ]
    },
    {
      name: 'buttonText',
      type: 'text',
      defaultValue: 'Join Now'
    },
    {
      name: 'buttonLink',
      type: 'text'
    }
  ]
}

// About Me Section
{
  name: 'aboutTitle',
  type: 'text',
  defaultValue: 'About Me'
}
{
  name: 'aboutDescription',
  type: 'richText'
}
{
  name: 'aboutAdditionalText',
  type: 'richText'
}
{
  name: 'aboutImage',
  type: 'upload',
  relationTo: 'media'
}
{
  name: 'aboutButtonText',
  type: 'text',
  defaultValue: 'My Courses'
}
{
  name: 'aboutButtonLink',
  type: 'text',
  defaultValue: '/courses'
}

// Blog Posts
{
  name: 'blogPosts',
  type: 'array',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'category',
      type: 'text'
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media'
    },
    {
      name: 'link',
      type: 'text'
    }
  ]
}

// Video Section
{
  name: 'videoUrl',
  type: 'text',
  defaultValue: 'https://www.youtube.com/watch?v=up68UAfH0d0'
}
{
  name: 'videoBgImage',
  type: 'upload',
  relationTo: 'media'
}

// Contact Info
{
  name: 'contactInfo',
  type: 'array',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media'
    },
    {
      name: 'details',
      type: 'array',
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true
        }
      ]
    }
  ]
}
```

## Component Files Created

1. **HeroSection.tsx** - Hero section with animated title and CTA button
2. **TrainingCategories.tsx** - Personal & Group training cards
3. **ServicesSection.tsx** - What I Offer section with 3 service cards
4. **GallerySection.tsx** - Photo gallery with 6 items in responsive grid
5. **PricingPlans.tsx** - Pricing plans with features
6. **AboutMe.tsx** - About Me section with image and text
7. **BlogSection.tsx** - Blog posts display
8. **VideoSection.tsx** - YouTube video section
9. **ContactInfoSection.tsx** - Contact information with location, phone, email

## Features

✅ All sections are fully dynamic
✅ Data pulled from Payload CMS
✅ Responsive design maintained
✅ Default fallback content included
✅ Ready for animations (WOW.js)
✅ Easy to extend and customize

## How to Update Content

1. Go to `/admin` dashboard
2. Navigate to Pages collection
3. Edit your homepage
4. Update any of the above fields
5. Changes will appear immediately on the frontend

## Using the Components Elsewhere

You can import and use these components in other pages:

```tsx
import HeroSection from '@/components/HeroSection'
import PricingPlans from '@/components/PricingPlans'

export default function CustomPage() {
  return (
    <>
      <HeroSection title="Custom Title" />
      <PricingPlans />
    </>
  )
}
```

All components accept optional props and have sensible defaults.
