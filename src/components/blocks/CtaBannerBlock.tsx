import React from 'react'
import type { Media } from '@/payload-types'

interface CtaBannerBlockProps {
  title: string
  description?: string
  buttonText?: string
  buttonLink?: string
  backgroundImage?: string | Media | null
}

export default function CtaBannerBlock({
  title,
  description,
  buttonText = 'Learn More',
  buttonLink = '#',
  backgroundImage,
}: CtaBannerBlockProps) {
  const imageUrl =
    typeof backgroundImage === 'object' && backgroundImage !== null
      ? backgroundImage.url
      : backgroundImage

  return (
    <section className="relative overflow-hidden bg-zinc-950 px-5 py-24 text-white lg:px-8">
      {imageUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      )}
      {/* Sleek overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl">
        <div data-aos="fade-right" className="max-w-2xl">
          <h2 className="font-oswald text-4xl font-black uppercase leading-tight sm:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 font-roboto text-lg leading-relaxed text-zinc-300">
              {description}
            </p>
          )}
          <div className="mt-8">
            <a
              href={buttonLink}
              className="inline-flex border-2 border-red-500 bg-red-600 px-8 py-4 font-oswald text-sm font-black uppercase tracking-wide text-white transition hover:bg-transparent"
            >
              {buttonText}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
