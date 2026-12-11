'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { getHashSectionId, scrollToHomeSectionByIdWhenReady } from '../../lib/homeSectionScroll'

/** Efectos de documento/scroll del shell — aislados para no mezclar con el markup del layout. */
export default function SiteShellPathEffects() {
  const pathname = usePathname()
  const prevPathnameRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    } catch { /* empty */ }
  }, [])

  useEffect(() => {
    if (typeof pathname === 'string' && pathname.startsWith('/admin')) return undefined
    if (typeof document === 'undefined') return
    const isHomePage = pathname === '/' || pathname === ''
    const isProduct =
      typeof pathname === 'string' && /^\/guitars\/[^/]+$/u.test(pathname)
    const isCatalog =
      typeof pathname === 'string' &&
      (pathname === '/catalogo' || pathname === '/catalogo/' || pathname.startsWith('/catalogo'))
    const isFavoritos =
      typeof pathname === 'string' &&
      (pathname === '/favoritos' || pathname.startsWith('/favoritos/'))
    const isLegal =
      typeof pathname === 'string' &&
      (pathname === '/privacidad' ||
        pathname.startsWith('/privacidad/') ||
        pathname === '/terminos' ||
        pathname.startsWith('/terminos/'))

    document.body.classList.toggle('page-home', isHomePage)
    document.body.classList.toggle('page-legal', isLegal)
    document.body.classList.toggle('page-internal', !isHomePage)
    document.body.classList.toggle('page-product', isProduct)
    document.body.classList.toggle('page-catalog', isCatalog)
    document.body.classList.toggle('page-favoritos', isFavoritos)

  }, [pathname])

  useEffect(() => {
    if (typeof pathname === 'string' && pathname.startsWith('/admin')) return undefined
    if (typeof window === 'undefined') return

    const prev = prevPathnameRef.current
    prevPathnameRef.current = pathname

    if (pathname !== '/' && pathname !== '') return

    let targetId = null
    try {
      targetId = sessionStorage.getItem('pending-scroll-target')
      if (targetId) sessionStorage.removeItem('pending-scroll-target')
    } catch { /* empty */ }

    const hashId = getHashSectionId()
    const id = targetId || hashId

    if (id) {
      if (id === 'home-top') {
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        })
        return
      }
      scrollToHomeSectionByIdWhenReady(id, { behavior: 'smooth' })
      return
    }

    const arrivedFromOtherRoute = prev != null && prev !== '/' && prev !== ''
    if (!arrivedFromOtherRoute) return

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    if (typeof pathname === 'string' && pathname.startsWith('/admin')) return undefined
    if (typeof window === 'undefined') return
    if (pathname !== '/' && pathname !== '') return

    function onHashChange() {
      const id = getHashSectionId()
      if (!id) return
      if (id === 'home-top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      scrollToHomeSectionByIdWhenReady(id, { behavior: 'smooth' })
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [pathname])

  return null
}