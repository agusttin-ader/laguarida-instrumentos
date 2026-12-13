'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { shouldAnimatePageEnter } from '../../lib/motion/pageTransitionPolicy'

const MOBILE_QUERY = '(max-width: 767px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const ENTER_ANIMATION_MS = 720

function readMotionPrefs() {
  if (typeof window === 'undefined') {
    return { isMobile: true, prefersReducedMotion: false }
  }
  return {
    isMobile: window.matchMedia(MOBILE_QUERY).matches,
    prefersReducedMotion: window.matchMedia(REDUCED_MOTION_QUERY).matches,
  }
}

/**
 * Etapa 1: passthrough sin `key` (sin remount). Fade solo en desktop home/legal
 * tras navegación cliente — nunca en la primera carga.
 */
export default function PageTransition({ children }) {
  const pathname = usePathname()
  const [enterActive, setEnterActive] = useState(false)
  const skipFirstNavigation = useRef(true)
  const prevPathname = useRef(pathname)

  useEffect(() => {
    if (prevPathname.current === pathname && !skipFirstNavigation.current) {
      return undefined
    }

    if (skipFirstNavigation.current) {
      skipFirstNavigation.current = false
      prevPathname.current = pathname
      return undefined
    }

    prevPathname.current = pathname
    const { isMobile, prefersReducedMotion } = readMotionPrefs()
    const animate = shouldAnimatePageEnter(pathname, { isMobile, prefersReducedMotion })
    if (!animate) {
      setEnterActive(false)
      return undefined
    }

    setEnterActive(true)
    const timer = window.setTimeout(() => setEnterActive(false), ENTER_ANIMATION_MS)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return (
    <div className={`w-full min-w-0${enterActive ? ' page-route-enter' : ''}`}>
      {children}
    </div>
  )
}