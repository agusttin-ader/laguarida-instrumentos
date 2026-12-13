/** CTA del enlace a la ficha de producto. */

export function getProductViewCtaLabel() {
  return 'Ver producto'
}

/** aria-label del enlace a la ficha. */
export function getProductViewLinkAriaLabel(product) {
  const name = String(product?.name || '').trim() || 'producto'
  return `Ver producto: ${name}`
}