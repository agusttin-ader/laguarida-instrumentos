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
 * Revela un elemento al entrar en viewport. SSR-safe: sin opacity:0 en el HTML inicial.
 * Nunca vuelve a "hidden" tras revelar (evita oscilación con IntersectionObserver).
 */
export function useReveal({
  threshold = 0.06,
  rootMargin = '0px 0px -6% 0px',
  delay = 0,
  disabled = false,
} = {}) {
  const ref = useRef(null)
  /** idle = contenido visible sin animación; visible = animación de entrada */
  const [phase, setPhase] = useState('idle')
  const revealedRef = useRef(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || disabled || revealedRef.current) {
      if (disabled && !revealedRef.current) {
        revealedRef.current = true
        setPhase('visible')
      }
      return undefined
    }

    if (prefersReducedMotion()) {
      revealedRef.current = true
      setPhase('visible')
      return undefined
    }

    const reveal = () => {
      if (revealedRef.current) return
      revealedRef.current = true
      setPhase('visible')
    }

    if (isInViewport(el)) {
      if (delay > 0) {
        const timer = window.setTimeout(reveal, delay * 1000)
        return () => window.clearTimeout(timer)
      }
      reveal()
      return undefined
    }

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