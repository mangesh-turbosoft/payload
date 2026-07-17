import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import type { Metadata } from 'next'

import config from '@/payload.config'
import RenderBlocks from '@/components/RenderBlocks'
import './styles.css'
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  // Find page with slug 'home'
  const page = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: 'home',
      },
    },
    limit: 1,
  })

  let homepage = page.docs[0]
  if (!homepage) {
    const fallback = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: '/',
        },
      },
      limit: 1,
    })
    homepage = fallback.docs[0]
  }
  if (!homepage) {
    const first = await payload.find({
      collection: 'pages',
      limit: 1,
    })
    homepage = first.docs[0]
  }

  if (!homepage) {
    return {
      title: 'Home | Zacson Gym Trainer',
    }
  }

  const seo = homepage.seo || {}
  return {
    title: seo.metaTitle || homepage.title || 'Home | Zacson Gym Trainer',
    description: seo.metaDescription || undefined,
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: seo.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph:
      typeof seo.ogImage === 'object' && seo.ogImage !== null && seo.ogImage.url
        ? {
            images: [
              {
                url: seo.ogImage.url,
                alt: seo.ogImage.alt || seo.metaTitle || homepage.title,
              },
            ],
          }
        : undefined,
  }
}

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  // Find page with slug 'home'
  const page = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: 'home',
      },
    },
    limit: 1,
  })

  let homepage = page.docs[0]
  if (!homepage) {
    const fallback = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: '/',
        },
      },
      limit: 1,
    })
    homepage = fallback.docs[0]
  }
  if (!homepage) {
    const first = await payload.find({
      collection: 'pages',
      limit: 1,
    })
    homepage = first.docs[0]
  }

  return (
    <div style={{ scrollBehavior: 'smooth' }}>
      {homepage?.seo?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homepage.seo.structuredData) }}
        />
      )}

      <RenderBlocks blocks={homepage?.layout} />
    </div>
  )
}
