interface TrainingCategory {
  id: string
  title: string
  description?: string
  image?: { url?: string }
  link?: string
}

interface TrainingCategoriesProps {
  categories?: TrainingCategory[]
}

const defaultCategories: TrainingCategory[] = [
  {
    id: 'personal-training',
    title: 'Personal training',
    description:
      "You'll look at graphs and charts in Task One, how to approach the task and the language needed for a successful answer.",
    image: { url: '/images/cat1.png' },
    link: '#',
  },
  {
    id: 'group-training',
    title: 'Group training',
    description:
      "You'll look at graphs and charts in Task One, how to approach the task and the language needed for a successful answer.",
    image: { url: '/images/cat2.png' },
    link: '#',
  },
]

export default function TrainingCategories({ categories }: TrainingCategoriesProps) {
  const data = categories?.length ? categories : defaultCategories

  return (
    <section id="courses" className="training-section">
      <div className="training-grid">
        {data.map((category, index) => (
          <article
            key={category.id}
            data-aos="fade-up"
            data-aos-delay={100 + index * 120}
            className="training-card"
          >
            {category.image?.url && <img src={category.image.url} alt={category.title} />}
            <div className="training-content">
              <div>
                <h3 className="training-title">{category.title}</h3>
                {category.description && <p className="training-desc">{category.description}</p>}
                {category.link && (
                  <a href={category.link} className="btn-outline">
                    View Courses
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
