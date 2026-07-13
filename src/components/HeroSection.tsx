interface HeroSectionProps {
  title?: string
  subtitle?: string
  name?: string
  ctaText?: string
  ctaLink?: string
  backgroundImage?: string
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundImage,
}: HeroSectionProps) {
  if (!title && !subtitle && !backgroundImage) return null

  return (
    <section id="home" className="hero flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 lg:px-8">
        <div className="hero-caption">
          {subtitle && (
            <p data-gsap="hero" className="hero-eyebrow text-outline">
              {subtitle}
            </p>
          )}

          {title && (
            <h1 data-gsap="hero" className="hero-title">
              {title}
            </h1>
          )}

          {ctaText && ctaLink && (
            <a href={ctaLink} data-gsap="hero" className="btn-outline">
              {ctaText}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
