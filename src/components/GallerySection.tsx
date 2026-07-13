import GalleryItem from './GalleryItem'

interface GalleryItemData {
  id: string
  title: string
  image?: { url?: string }
  link?: string
}

interface GallerySectionProps {
  items?: GalleryItemData[]
}

const defaultItems: GalleryItemData[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `gallery-${n}`,
  title: 'Muscle gaining',
  image: { url: `/images/gallery${n}.png` },
  link: '#gallery',
}))

export default function GallerySection({ items }: GallerySectionProps) {
  const data = items?.length ? items : defaultItems

  return (
    <section id="gallery" className="gallery-section">
      <div className="grid gap-0 md:grid-cols-2 xl:grid-cols-3">
        {data.map((item) => (
          <GalleryItem
            key={item.id}
            title={item.title}
            imageUrl={item.image?.url}
            href={item.link || '#gallery'}
          />
        ))}
      </div>
    </section>
  )
}
