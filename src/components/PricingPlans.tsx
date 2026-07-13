interface PricingFeature {
  text: string
}

interface PricingPlan {
  id: string
  duration: string
  price: string
  priceUnit?: string
  description?: string
  features: PricingFeature[]
  buttonText?: string
  buttonLink?: string
}

interface PricingSectionProps {
  plans?: PricingPlan[]
}

export default function PricingSection({ plans }: PricingSectionProps) {
  const defaultPlans: PricingPlan[] = [
    {
      id: '1',
      duration: '6 month',
      price: '30',
      priceUnit: '/m (Single class)',
      features: [
        { text: 'Free riding' },
        { text: 'Unlimited equipments' },
        { text: 'Personal trainer' },
        { text: 'Weight losing classes' },
        { text: 'Month to mouth' },
      ],
      buttonText: 'Join Now',
    },
    {
      id: '2',
      duration: '6 month',
      price: '30',
      priceUnit: '/m (Single class)',
      features: [
        { text: 'Free riding' },
        { text: 'Unlimited equipments' },
        { text: 'Personal trainer' },
        { text: 'Weight losing classes' },
        { text: 'Month to mouth' },
      ],
      buttonText: 'Join Now',
    },
    {
      id: '3',
      duration: '6 month',
      price: '30',
      priceUnit: '/m (Single class)',
      features: [
        { text: 'Free riding' },
        { text: 'Unlimited equipments' },
        { text: 'Personal trainer' },
        { text: 'Weight losing classes' },
        { text: 'Month to mouth' },
      ],
      buttonText: 'Join Now',
    },
  ]

  const displayPlans = plans && plans.length > 0 ? plans : defaultPlans

  return (
    <section id="pricing" className="px-5 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-aos="fade-up" className="mb-14 text-center">
          <h2 className="section-title">Pricing</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {displayPlans.map((plan, index) => (
            <article
              key={plan.id}
              data-aos="fade-up"
              data-aos-delay={120 + index * 120}
              className="border border-zinc-200 p-8 transition hover:-translate-y-1 hover:border-red-500 hover:shadow-xl" style={{border:"1px solid rgba(255, 255, 255, 0.2)"}} 
            >
              <div className="mb-7 grid h-16 w-16 place-items-center bg-red-600 text-3xl font-black text-white" style={{borderRadius:"50%"}}>
                $
              </div>
              <span style={{ fontSize: "30px", fontWeight: "500", color: "#fff", textTransform: "uppercase" }}>
                {plan.duration}
              </span>
              <p style={{ color: "#FF0000", fontSize: "30px", fontWeight: "500", textTransform: "uppercase" }}>
                ${plan.price}
                <span style={{ color: "#fff", fontSize: "14px", fontWeight: "500", textTransform: "uppercase" }}>
                  {plan.priceUnit || '/month'}
                </span>
              </p>
              <div className="mt-8 space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-zinc-700">
                    <span className="grid h-5 w-5 shrink-0 place-items-center text-xs font-red text-white">
                      ✓
                    </span>
                    <div style={{ fontSize: "16px", lineHeight: "1.7", color: "#fff", textTransform: "capitalize" }}>{feature.text}</div>
                  </div>
                ))}
              </div>
              <a
                href={plan.buttonLink || '#'}
                className="mt-9  btn-outline"
              >
                {plan.buttonText || 'Join Now'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
