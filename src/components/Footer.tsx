import Link from 'next/link'
import { ScrollLink } from './ScrollLink'
import Image from 'next/image'

export function Footer({
  companyName,
  description,
  copyrightText,
}: {
  companyName?: string
  description?: string
  copyrightText?: string
}) {
  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="border-t border-white/10 bg-zinc-950 px-5 py-14 text-white lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <div data-aos="fade-up">
          <Link href="/" className="inline-flex justify-center">
            <Image
              className="h-12 w-auto"
              src="/images/logo2_footer.png"
              alt={companyName || 'Logo'}
            />
          </Link>
          {description && <p className="mx-auto mt-5 max-w-2xl text-zinc-400">{description}</p>}
        </div>
        <nav
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-10 flex flex-wrap justify-center gap-5 sm:gap-8"
        >
          {footerLinks.map((link) => (
            <ScrollLink
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide text-zinc-300 transition hover:text-red-500"
            >
              {link.label}
            </ScrollLink>
          ))}
        </nav>
        <div data-aos="fade-up" data-aos-delay="220" className="mt-9 flex justify-center gap-3">
          <a
            className="grid h-10 w-10 place-items-center border border-white/15 hover:border-red-500"
            href="#"
          >
            X
          </a>
          <a
            className="grid h-10 w-10 place-items-center border border-white/15 hover:border-red-500"
            href="#"
          >
            F
          </a>
          <a
            className="grid h-10 w-10 place-items-center border border-white/15 hover:border-red-500"
            href="#"
          >
            P
          </a>
        </div>
        <p className="mt-10 text-sm text-zinc-500">
          {copyrightText || `Copyright © ${new Date().getFullYear()} All rights reserved`}
        </p>
      </div>
    </footer>
  )
}
