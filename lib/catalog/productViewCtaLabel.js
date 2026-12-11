import { productSearchText } from './catalogTaxonomy'

const AMP_RE = /amplificador|\bamp\b|combo|cabinet|\bhead\b|valvular|solid state/i
const PEDALERA_RE =
  /pedalera|pedal board|effects board|multiefecto|multi-efecto|\bhelix\b|\bpod\s*go\b|\bhx\s*stomp\b|gig\s*rig|switcher/i
const PEDAL_RE =
  /\bpedal(es)?\b|stompbox|overdrive|distortion|fuzz|chorus|delay|reverb|tremolo|wah\b|looper/i

/**
 * Texto del CTA “Ver …” según tipo de producto (home y cards editoriales).
 * @param {Record<string, unknown> | null | undefined} product
 * @returns {'Ver guitarra' | 'Ver amplificador' | 'Ver Pedalera' | 'Ver Pedal'}
 */
export function getProductViewCtaLabel(product) {
  const text = productSearchText(product)
  if (AMP_RE.test(text)) return 'Ver amplificador'
  if (PEDALERA_RE.test(text)) return 'Ver Pedalera'
  if (PEDAL_RE.test(text)) return 'Ver Pedal'
  return 'Ver guitarra'
}

/** aria-label del enlace a la ficha. */
export function getProductViewLinkAriaLabel(product) {
  const name = String(product?.name || '').trim() || 'producto'
  return `${getProductViewCtaLabel(product)}: ${name}`
}