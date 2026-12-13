'use client'

import { useLayoutEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function isInViewport(el, margin = 48) {
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight + margin && rect.bottom > -margin
}

/**
 * Revela un elemento al entrar en viewport.
 * SSR: idle (visible, sin animación).
 * Tras hidratar:
 * - ya en viewport → shown (sin flash)
 * - fuera → hidden, luego visible con animación
 */
export function useReveal({
  threshold = 0.08,
  rootMargin = '0px 0px -4% 0px',
  delay = 0,
  disabled = false,
} = {}) {
  const ref = useRef(null)
  /** idle | hidden | visible | shown */
  const [phase, setPhase] = useState('idle')
  const revealedRef = useRef(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || revealedRef.current) {
      if (disabled && !revealedRef.current) {
        revealedRef.current = true
        setPhase('shown')
      }
      return undefined
    }

    if (disabled || prefersReducedMotion()) {
      revealedRef.current = true
      setPhase('shown')
      return undefined
    }

    const reveal = () => {
      if (revealedRef.current) return
      revealedRef.current = true
      setPhase('visible')
    }

    // Ya visible en pantalla: no animar (evita flash idle → opacity 0 → in).
    if (isInViewport(el)) {
      revealedRef.current = true
      setPhase('shown')
      return undefined
    }

    setPhase('hidden')

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          if (delay > 0) {
            window.setTimeout(reveal, delay * 1000)
          } else {
            reveal()
          }
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, delay, disabled])

  return { ref, phase }
}
