'use client'

import { useRef } from 'react'

interface GalleryItemProps {
  title: string
  imageUrl?: string
  href: string
}

type Direction = 'top' | 'right' | 'bottom' | 'left'

function getDirection(e: React.MouseEvent<HTMLElement>, el: HTMLElement): Direction {
  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  const angle = (Math.atan2(y, x) * 180) / Math.PI

  if (angle >= -45 && angle < 45) return 'right'
  if (angle >= 45 && angle < 135) return 'bottom'
  if (angle >= -135 && angle < -45) return 'top'
  return 'left'
}

const transforms: Record<Direction, string> = {
  top: 'translateY(-100%)',
  bottom: 'translateY(100%)',
  left: 'translateX(-100%)',
  right: 'translateX(100%)',
}

export default function GalleryItem({ title, imageUrl, href }: GalleryItemProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const itemRef = useRef<HTMLAnchorElement>(null)

  const handleEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !overlayRef.current) return
    const dir = getDirection(e, itemRef.current)
    overlayRef.current.style.transition = 'none'
    overlayRef.current.style.transform = transforms[dir]
    // force reflow so the "from" position applies before animating
    void overlayRef.current.offsetHeight
    overlayRef.current.style.transition = 'transform 0.5s ease'
    overlayRef.current.style.transform = 'translate(0, 0)'
  }

  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !overlayRef.current) return
    const dir = getDirection(e, itemRef.current)
    overlayRef.current.style.transition = 'transform 0.5s ease'
    overlayRef.current.style.transform = transforms[dir]
  }

  return (
    <a
      ref={itemRef}
      href={href}
      className="gallery-item block"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {imageUrl && <img src={imageUrl} alt={title} />}
      <div ref={overlayRef} className="gallery-overlay">
        <div className="gallery-overlay-content">
          <h3 className="gallery-title">{title}</h3>
          <span className="gallery-plus">+</span>
        </div>
      </div>
    </a>
  )
}
