interface Service {
  id: string
  title: string
  description?: string
  icon?: { url?: string }
}

interface ServicesProps {
  services?: Service[]
  title?: string
}

const defaultServices: Service[] = [
  {
    id: 'body-building',
    title: 'Body Building',
    description: "You'll look at graphs and charts in Task One, how to approach the task",
    icon: { url: '/images/team1.png' },
  },
  {
    id: 'muscle-gain',
    title: 'Muscle Gain',
    description: "You'll look at graphs and charts in Task One, how to approach the task",
    icon: { url: '/images/team2.png' },
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    description: "You'll look at graphs and charts in Task One, how to approach the task",
    icon: { url: '/images/team3.png' },
  },
]

export default function ServicesSection({ services, title }: ServicesProps) {
  const data = services?.length ? services : defaultServices
  const heading = title || 'What I Offer'

  return (
    <section className="services-section">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div data-aos="fade-up" className="mb-14 text-center">
          <h2 className="section-title">{heading}</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {data.map((service, index) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={120 + index * 120}
              className="service-card"
            >
              <div className="service-icon">
                {service.icon?.url && <img src={service.icon.url} alt={service.title} />}
              </div>
              <h5>
                <a href="#services" className="service-title">
                  {service.title}
                </a>
              </h5>
              {service.description && <p className="service-desc">{service.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
