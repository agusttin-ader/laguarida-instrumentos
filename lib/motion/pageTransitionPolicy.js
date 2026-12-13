/** Rutas de tienda / conversión: sin fade de página (navegación inmediata). */
const INTERNAL_STORE_ROUTE =
  /^\/(catalogo|favoritos|guitars)(\/|$)/

/** Contenido editorial: fade suave solo en desktop. */
const EDITORIAL_ROUTE = /^\/(privacidad|terminos)$/

export function shouldAnimatePageEnter(pathname, { isMobile, prefersReducedMotion } = {}) {
  if (prefersReducedMotion) return false
  if (typeof pathname !== 'string') return false

  const path = pathname === '' ? '/' : pathname

  // Home: fade suave al volver desde otra ruta (desktop y mobile).
  if (path === '/') return true

  // Legales: solo desktop.
  if (EDITORIAL_ROUTE.test(path)) return !isMobile

  // Catálogo / favoritos / PDP: sin fade de página (evita flash al navegar).
  if (INTERNAL_STORE_ROUTE.test(path)) return false

  return false
}
