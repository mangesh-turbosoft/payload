import React from 'react'
import './styles.css'
import { Oswald, Roboto_Condensed } from 'next/font/google'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { AnimationInitializer } from '../../components/AnimationInitializer'
import SmoothScroll from '@/components/SmoothScroll'

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--next-oswald',
})

const robotoCondensed = Roboto_Condensed({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--next-roboto-condensed',
})

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  const payload = await getPayload({ config })

  const [headerData, footerData] = await Promise.all([
    payload.findGlobal({ slug: 'header', depth: 1 }),
    payload.findGlobal({ slug: 'footer', depth: 1 }),
  ])

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${oswald.variable} ${robotoCondensed.variable}`}
    >
      <body>
        <SmoothScroll />
        <Header siteName={headerData?.siteName} navLinks={headerData?.navLinks} />
        <AnimationInitializer />
        <main>{children}</main>
        <Footer
          companyName={footerData?.companyName}
          description={footerData?.description}
          copyrightText={footerData?.copyrightText}
        />
      </body>
    </html>
  )
}
