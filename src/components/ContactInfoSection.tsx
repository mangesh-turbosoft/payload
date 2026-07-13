interface ContactInfo {
  icon?: string
  title: string
  details: string[]
}

interface ContactInfoSectionProps {
  contactInfo?: ContactInfo[]
}

export default function ContactInfoSection({ contactInfo }: ContactInfoSectionProps) {
  if (!contactInfo?.length) return null

  return (
    <section id="contact" className="bg-zinc-950 px-5 py-20 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
        {contactInfo.map((info, index) => (
          <article
            key={index}
            data-aos="fade-up"
            data-aos-delay={100 + index * 120}
            className="border border-white/10 p-7"
          >
            <div className="mb-6 h-14 w-14">
              {info.icon && <img src={info.icon} alt={info.title} className="h-full w-full" />}
            </div>
            <h3 className="text-xl font-black uppercase">{info.title}</h3>
            <div className="mt-4 space-y-2 text-zinc-300">
              {info.details.map((detail, idx) => (
                <p key={idx}>{detail}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
