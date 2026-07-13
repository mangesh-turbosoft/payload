'use client'

import Link from 'next/link'

export function ScrollLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  const normalized = href?.trim() || ''

  // Treat values like "about" or "#about" as in-page anchors.
  const isPlainAnchor =
    normalized.startsWith('#') || (!normalized.startsWith('/') && !normalized.includes(':'))

  const anchorId = isPlainAnchor ? normalized.replace(/^#/, '') : null

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (anchorId) {
      event.preventDefault()
      const target = document.getElementById(anchorId)
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const linkHref = anchorId ? `#${anchorId}` : href

  return (
    <Link href={linkHref} onClick={handleClick} className={className}>
      {children}
    </Link>
  )
}
