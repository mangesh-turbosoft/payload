interface BlogPost {
  id: string
  title: string
  category?: string
  image?: {
    url?: string
  }
  link?: string
}

interface BlogSectionProps {
  posts?: BlogPost[]
}

export default function BlogSection({ posts }: BlogSectionProps) {
  if (!posts?.length) return null

  return (
    <section id="blog" className="px-5 py-24 text-zinc-950 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-aos="fade-up" className="mb-14 text-center">
          <h2 className="section-title">From Blog</h2>
        </div>
        <div className="grid gap-7 md:grid-cols-2">
          {posts.map((post, index) => (
            <article
              key={post.id}
              data-aos="fade-up"
              data-aos-delay={120 + index * 120}
              className="group overflow-hidden border"
            >
              {post.image?.url && (
                <img
                  src={post.image.url}
                  alt={post.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              )}
              <div className="p-7">
                {post.category && (
                  <span className="text-[18px] text-white">
                    {post.category}
                  </span>
                )}
                <h3 className="mt-4 text-[24px] text-white uppercase">
                  <a href={post.link || '#blog'} className="transition hover:text-red-600">
                    {post.title}
                  </a>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
