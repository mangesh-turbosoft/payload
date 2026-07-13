import React from 'react'
import type { Media } from '@/payload-types'
import HeroSection from '@/components/HeroSection'
import TrainingCategories from '@/components/TrainingCategories'
import ServicesSection from '@/components/ServicesSection'
import GallerySection from '@/components/GallerySection'
import PricingPlans from '@/components/PricingPlans'
import AboutMeSection from '@/components/AboutMe'
import BlogSection from '@/components/BlogSection'
import VideoSection from '@/components/VideoSection'
import ContactInfoSection from '@/components/ContactInfoSection'
import RichContentBlock from '@/components/blocks/RichContentBlock'
import CtaBannerBlock from '@/components/blocks/CtaBannerBlock'
import SpacerBlock from '@/components/blocks/SpacerBlock'

type MediaValue = number | Media | null | undefined

function getMediaUrl(media: MediaValue) {
  return typeof media === 'object' && media !== null ? media.url || undefined : undefined
}

function getMedia(media: MediaValue) {
  const url = getMediaUrl(media)
  return url ? { url } : undefined
}

function hasChildren(value: unknown): value is { children?: unknown[] } {
  return typeof value === 'object' && value !== null && 'children' in value
}

function getText(value: unknown) {
  return typeof value === 'object' &&
    value !== null &&
    'text' in value &&
    typeof value.text === 'string'
    ? value.text
    : undefined
}

function getRichTextPlainText(richText: unknown) {
  if (
    !richText ||
    (!hasChildren(richText) &&
      !(typeof richText === 'object' && richText !== null && 'root' in richText))
  ) {
    return undefined
  }

  const root = 'root' in richText ? (richText as any).root : richText

  if (!hasChildren(root)) {
    return undefined
  }

  return root.children
    ?.flatMap((node: any) =>
      hasChildren(node) ? node.children?.map(getText).filter(Boolean) || [] : [],
    )
    .join(' ')
}

export default function RenderBlocks({ blocks }: { blocks?: any[] | null }) {
  if (!blocks || blocks.length === 0) return null

  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id || `${block.blockType}-${index}`

        switch (block.blockType) {
          case 'hero':
            return (
              <HeroSection
                key={key}
                title={block.title || undefined}
                subtitle={block.subtitle || undefined}
                ctaText={block.ctaText || undefined}
                ctaLink={block.ctaLink || undefined}
                backgroundImage={getMediaUrl(block.backgroundImage) || '/images/hero/h1_hero.png'}
              />
            )
          case 'trainingCategories':
            return (
              <TrainingCategories
                key={key}
                categories={
                  block.categories && block.categories.length > 0
                    ? block.categories.map((cat: any) => ({
                        id: cat.id || cat.title,
                        title: cat.title,
                        description: cat.description || '',
                        image: getMedia(cat.image),
                        link: cat.link || undefined,
                      }))
                    : undefined
                }
              />
            )
          case 'services':
            return (
              <ServicesSection
                key={key}
                title={block.title || undefined}
                services={
                  block.services && block.services.length > 0
                    ? block.services.map((serv: any) => ({
                        id: serv.id || serv.title,
                        title: serv.title,
                        description: serv.description || '',
                        icon: getMedia(serv.icon),
                      }))
                    : undefined
                }
              />
            )
          case 'gallery':
            return (
              <GallerySection
                key={key}
                items={
                  block.items && block.items.length > 0
                    ? block.items.map((item: any) => ({
                        id: item.id || item.title,
                        title: item.title,
                        image: getMedia(item.image),
                        link: item.link || undefined,
                      }))
                    : undefined
                }
              />
            )
          case 'pricing':
            return (
              <PricingPlans
                key={key}
                plans={
                  block.plans && block.plans.length > 0
                    ? block.plans.map((plan: any) => ({
                        id: plan.id || `${plan.duration}-${plan.price}`,
                        duration: plan.duration,
                        price: plan.price,
                        priceUnit: plan.priceUnit || undefined,
                        features: plan.features || [],
                        buttonText: plan.buttonText || undefined,
                        buttonLink: plan.buttonLink || undefined,
                      }))
                    : undefined
                }
              />
            )
          case 'aboutMe':
            return (
              <AboutMeSection
                key={key}
                title={block.title || undefined}
                description={getRichTextPlainText(block.description) || undefined}
                additionalText={getRichTextPlainText(block.additionalText) || undefined}
                image={getMedia(block.image)}
                buttonText={block.buttonText || undefined}
                buttonLink={block.buttonLink || undefined}
              />
            )
          case 'blog':
            return (
              <BlogSection
                key={key}
                posts={
                  block.posts && block.posts.length > 0
                    ? block.posts.map((post: any) => ({
                        id: post.id || post.title,
                        title: post.title,
                        category: post.category || undefined,
                        image: getMedia(post.image),
                        link: post.link || undefined,
                      }))
                    : undefined
                }
              />
            )
          case 'video':
            return (
              <VideoSection
                key={key}
                videoUrl={block.videoUrl || undefined}
                backgroundImage={getMediaUrl(block.backgroundImage) || '/images/video-bg.png'}
              />
            )
          case 'contactInfo':
            return (
              <ContactInfoSection
                key={key}
                contactInfo={
                  block.contactInfo && block.contactInfo.length > 0
                    ? block.contactInfo.map((info: any) => ({
                        title: info.title,
                        icon: getMediaUrl(info.icon),
                        details: info.details?.map((detail: any) => detail.text) || [],
                      }))
                    : undefined
                }
              />
            )
          case 'richContent':
            return <RichContentBlock key={key} content={block.content} />
          case 'ctaBanner':
            return (
              <CtaBannerBlock
                key={key}
                title={block.title}
                description={block.description}
                buttonText={block.buttonText}
                buttonLink={block.buttonLink}
                backgroundImage={block.backgroundImage}
              />
            )
          case 'spacer':
            return <SpacerBlock key={key} height={block.height} />
          default:
            return null
        }
      })}
    </>
  )
}
