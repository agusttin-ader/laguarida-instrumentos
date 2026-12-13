import { productSearchText } from './catalogTaxonomy'

const PEDALERA_RE =
  /\bpedalera\b|pedal board|effects board|multiefecto|multi-efecto|multiefectos|\bhelix\b|\bpod\s*go\b|\bhx\s*stomp\b|gig\s*rig|\bswitcher\b|valeton\s+gp\b|\bgp-\d{2,3}\b/

function productTitleText(product) {
  return [product?.name, product?.model, product?.brand]
    .filter(Boolean)
    .join(' ')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

/** Valeton GP y pedaleras / multiefectos de piso (no stompboxes sueltos por regex de descripción). */
export function isPedaleraProduct(product) {
  if (!product) return false
  const slug = String(product.slug || '').toLowerCase()
  if (/valeton-gp(-|$)/.test(slug)) return true
  const title = productTitleText(product)
  if (PEDALERA_RE.test(title)) return true
  const full = productSearchText(product)
  if (/\bpedalera\b/i.test(full) && /valeton|multiefecto|multi-efecto|gp-\d/i.test(full)) return true
  return false
}

/** Amplificadores reales (solo título; sin leer descripción para evitar falsos en pedaleras). */
export function isAmplificadorProduct(product) {
  if (!product || isPedaleraProduct(product)) return false
  const text = productTitleText(product)
  if (!text) return false
  if (/guitarra|guitar|strat|tele|bass|bajo|pedal/i.test(text)) return false
  return /amplificador|amplifier|\bcombo\b|\bcabinet\b|\bcabinete\b|\bamp\b/i.test(text)
}