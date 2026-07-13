interface VideoSectionProps {
  videoUrl?: string
  backgroundImage?: string
}

export default function VideoSection({
  videoUrl = 'https://www.youtube.com/watch?v=up68UAfH0d0',
  backgroundImage = '/images/video-bg.png',
}: VideoSectionProps) {
  return (
    <section
      className="relative grid min-h-[520px] place-items-center overflow-hidden bg-zinc-950 px-5 py-24"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-zinc-950/55" />
      <a
        data-aos="zoom-in"
        className="relative grid h-24 w-24 place-items-center rounded-full bg-red-600 text-4xl font-black text-white shadow-2xl shadow-red-950/50 transition hover:scale-105"
        href={videoUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Play training video"
      >
        ▶
      </a>
    </section>
  )
}
