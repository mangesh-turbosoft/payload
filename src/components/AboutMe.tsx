interface AboutSectionProps {
  title?: string
  description?: string
  additionalText?: string
  image?: {
    url?: string
  }
  buttonText?: string
  buttonLink?: string
}

export default function AboutMeSection({
  title = 'About Me',
  description = "You'll look at graphs and charts in Task One, how to approach the task and the language needed for a successful answer. You'll examine Task Two questions and learn how to plan, write and check academic essays.",
  additionalText = "Task One, how to approach the task and the language needed for a successful answer. You'll examine Task Two questions and learn how to plan, write and check academic essays.",
  image,
  buttonText = 'My Courses',
  buttonLink = '#',
}: AboutSectionProps) {
  const imageUrl = image?.url || '/images/about.png'

  return (
    <section id="about" className="bg-zinc-950 px-5 py-24 text-white lg:px-[85px]">
      <div className="mx-auto grid w-full max-w[1200px] items-center gap-12 lg:grid-cols-2">
        <div data-aos="fade-right" className="overflow-hidden">
          <img src={imageUrl} alt="About" className="h-full min-h-[460px] w-full object-cover" />
        </div>
        <div data-aos="fade-left" data-aos-delay="150" className="max-w-xl">
          <h2 className="mt-5 hero-eyebrow">{title}</h2>
          <p className="mt-6 leading-8 text-zinc-300">{description}</p>
          <p className="mt-5 leading-8 text-zinc-400">{additionalText}</p>
          <a href={buttonLink} className="mt-9 btn-outline">
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  )
}
