import { headers as getHeaders } from 'next/headers.js'
import { getPayload } from 'payload'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import config from '@/payload.config'
import RenderBlocks from '@/components/RenderBlocks'
import '../styles.css'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const page = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const doc = page.docs[0]

  if (!doc) {
    return {
      title: 'Page Not Found',
    }
  }

  const seo = doc.seo || {}
  return {
    title: seo.metaTitle || doc.title,
    description: seo.metaDescription || undefined,
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: seo.noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph:
      typeof seo.ogImage === 'object' && seo.ogImage !== null && seo.ogImage.url
        ? {
            images: [
              {
                url: seo.ogImage.url,
                alt: seo.ogImage.alt || seo.metaTitle || doc.title,
              },
            ],
          }
        : undefined,
  }
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  const page = await payload.find({
    collection: 'pages',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const doc = page.docs[0]

  if (!doc) {
    notFound()
  }

  return (
    <div style={{ scrollBehavior: 'smooth' }}>
      {doc.seo?.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(doc.seo.structuredData) }}
        />
      )}

      <RenderBlocks blocks={doc.layout} />
    </div>
  )
}
