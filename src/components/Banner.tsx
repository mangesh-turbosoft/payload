import React from 'react'

export function Banner({ data }: { data?: any }) {
  const title = data?.heroTitle || 'Gym Trainer'
  const subtitle = data?.heroSubtitle || 'Personal coaching to reach your goals.'

  return (
    <section
      id="home"
      className="relative min-h-[80vh] overflow-hidden bg-zinc-950 pt-24 text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: 'url(/images//h1_hero.png)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/75 to-zinc-950/20" />
      <div className="relative mx-auto flex min-h-[calc(80vh-6rem)] max-w-7xl items-center px-5 py-20 lg:px-8">
        <div className="max-w-4xl">
          <p
            data-gsap="hero"
            className="mb-5 text-lg font-bold uppercase tracking-[0.35em] text-red-500"
          >
            Hi This is
          </p>
          <h1
            data-gsap="hero"
            className="max-w-3xl text-6xl font-black uppercase leading-[0.9] sm:text-7xl lg:text-8xl"
          >
            {title}
          </h1>
          <p data-gsap="hero" className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Banner
