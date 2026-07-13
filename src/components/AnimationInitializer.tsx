'use client'

import { useEffect } from 'react'

export function AnimationInitializer() {
  useEffect(() => {
    let mounted = true

    async function initAnimations() {
      const [{ default: AOS }, { gsap }] = await Promise.all([import('aos'), import('gsap')])

      if (!mounted) return

      AOS.init({
        duration: 850,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
      })

      gsap.fromTo(
        '[data-gsap="hero"]',
        { autoAlpha: 0, y: 34 },
        { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.14 },
      )

      gsap.fromTo(
        '[data-gsap="header"]',
        { autoAlpha: 0, y: -18 },
        { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out' },
      )
    }

    initAnimations()

    return () => {
      mounted = false
    }
  }, [])

  return null
}
