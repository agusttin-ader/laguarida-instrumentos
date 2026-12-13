/**
 * CTA “Ver …” según el producto que se muestra.
 * Prioriza nombre / modelo / marca (no la descripción, para no confundir
 * “delay” o “amp” mencionados en el texto de una guitarra).
 */

function normalizeText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

function productTitleText(product) {
  return normalizeText(
    [product?.name, product?.model, product?.brand, product?.title]
      .filter(Boolean)
      .join(' ')
  )
}

const PEDALERA_RE =
  /\bpedalera\b|pedal board|effects board|multiefecto|multi-efecto|\bhelix\b|\bpod\s*go\b|\bhx\s*stomp\b|gig\s*rig|\bswitcher\b/
const PEDAL_RE =
  /\bpedal(es|era)?\b|\bstompbox\b|\boverdrive\b|\bdistortion\b|\bfuzz\b|\bchorus\b|\bdelay\b|\breverb\b|\btremolo\b|\bwah\b|\blooper\b/
const AMP_RE =
  /\bamplificador(es)?\b|\bamps?\b|\bcombo\b|\bcabinet\b|\bcab\b|\bhead\b|\bvalvular\b|\btube amp\b|\bsolid state\b|\bmarshall\b|\bvox\b|\bfender amp\b|\brandall\b|\borange amp\b/
const GUITAR_RE =
  /\bguitarra(s)?\b|\bguitar\b|\bstrat(ocaster)?\b|\btele(caster)?\b|\bles\s*paul\b|\bsg\b|\bcustom\s*24\b|\bhollow\b|\bsemi\s*hollow\b|\bsolid\s*body\b|\bacustic|\bacoustic\b|\belectro.?ac|\bbajo\b|\bbass\b/

/**
 * @param {Record<string, unknown> | null | undefined} product
 * @returns {'Ver guitarra' | 'Ver amplificador' | 'Ver pedalera' | 'Ver pedal'}
 */
export function getProductViewCtaLabel(product) {
  const title = productTitleText(product)

  if (title) {
    if (PEDALERA_RE.test(title)) return 'Ver pedalera'
    if (PEDAL_RE.test(title) && !GUITAR_RE.test(title)) return 'Ver pedal'
    if (AMP_RE.test(title) && !GUITAR_RE.test(title)) return 'Ver amplificador'
    if (GUITAR_RE.test(title)) return 'Ver guitarra'
  }

  // Sin pistas claras en el título: por defecto guitarra (catálogo principal).
  return 'Ver guitarra'
}

/** aria-label del enlace a la ficha. */
export function getProductViewLinkAriaLabel(product) {
  const name = String(product?.name || '').trim() || 'producto'
  return `${getProductViewCtaLabel(product)}: ${name}`
}
