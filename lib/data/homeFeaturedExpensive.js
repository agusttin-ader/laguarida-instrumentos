import { getBackupProducts } from './localProductsBackup'
import { isPedaleraProduct } from '../catalog/catalogProductKind'

const PICKS_PER_DAY = 3

/** Día calendario Argentina (novedades distintas cada medianoche local). */
function getArgentinaDayKey(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Argentina/Buenos_Aires',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

function hashString(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Orden pseudoaleatorio estable para un día: misma selección todo el día, cambia al día siguiente. */
function seededShuffleByDay(items, dayKey) {
  return [...items]
    .map((item, index) => ({
      item,
      rank: hashString(`${dayKey}|${String(item.slug || item.id || index)}`),
    }))
    .sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank
      return String(a.item.slug || '').localeCompare(String(b.item.slug || ''))
    })
    .map((entry) => entry.item)
}

/**
 * Novedades en home: 3 bloques. Con pedaleras en stock, 3 pedaleras (rotan por día entre las disponibles).
 * Si no hay, 3 del catálogo al azar.
 */
export function getDailyFeaturedProducts({ now = new Date() } = {}) {
  const products = getBackupProducts()
  if (!products.length) return []

  const dayKey = getArgentinaDayKey(now)
  const pedaleras = products.filter(isPedaleraProduct)

  if (pedaleras.length) {
    return seededShuffleByDay(pedaleras, `${dayKey}|pedalera`).slice(0, PICKS_PER_DAY)
  }

  const others = products.filter((p) => !isPedaleraProduct(p))
  return seededShuffleByDay(others, `${dayKey}|other`).slice(0, PICKS_PER_DAY)
}

/** @deprecated Usar getDailyFeaturedProducts */
export function getWeeklyFeaturedExpensiveProducts(opts) {
  return getDailyFeaturedProducts(opts)
}