'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ScrollLink } from './ScrollLink'

export function Header({
  siteName,
  navLinks,
}: {
  siteName?: string | null
  navLinks?: Array<{ label?: string | null; href?: string | null }> | null
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const defaultLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ]
  const links = (navLinks?.length ? navLinks : defaultLinks).filter(
    (link) => link?.label || link?.href,
  )

  return (
    <header
      data-gsap="header"
      className={`header-area ${isSticky ? 'is-sticky' : ''}`}
    >
      <div className="main-header">
        <div className="menu-wrapper mx-auto">
          <Link
            href="/"
            className="font-oswald text-2xl font-bold uppercase tracking-wide text-white"
          >
            {siteName || 'Zacson'}
          </Link>

          <nav className="hidden items-center lg:flex">
            {links.map((link, idx) => (
              <ScrollLink key={idx} href={link.href || '#'} className="nav-link">
                {link.label || 'Link'}
              </ScrollLink>
            ))}
          </nav>

          <Link href="#contact" className="btn-solid hidden lg:inline-flex">
            Contact me
          </Link>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-white/15 text-white lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="text-2xl leading-none">{isOpen ? 'x' : '+'}</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="border-t border-white/10 bg-black px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link, idx) => (
              <ScrollLink key={idx} href={link.href || '#'} className="nav-link !p-0">
                {link.label || 'Link'}
              </ScrollLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}