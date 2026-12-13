'use client'

import { useLayoutEffect, useRef } from 'react'

function isInViewport(el, margin = 64) {
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight + margin && rect.bottom > -margin
}

/**
 * Entrada de grillas sin flash:
 * - En viewport al montar: sin animación (queda pintada).
 * - Fuera de pantalla: se arma oculta y anima al entrar.
 */
export default function ProductGridMotion({ children, className = '', ...rest }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    if (isInViewport(el)) {
      return undefined
    }

    el.classList.add('product-grid--pending')

    let armed = false
    const arm = () => {
      if (armed) return
      armed = true
      el.classList.remove('product-grid--pending')
      el.classList.add('product-grid--armed')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          arm()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      el.classList.remove('product-grid--pending')
    }
  }, [])

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  )
}
