'use client'

import {
  catalogChipActive,
  catalogChipBase,
  catalogChipInactive,
  catalogChipScrollList,
} from './catalog/catalogChipStyles'

/** Etiquetas cortas en chips (evita cortes en scroll horizontal). */
const CHIP_SHORT_LABELS = {
  'custom-shop': 'Custom',
  'stratocaster': 'Strat',
  'telecaster': 'Tele',
  'les-paul': 'Les Paul',
  'super-strat': 'Super Strat',
  electricas: 'Eléctricas',
  acusticas: 'Acústicas',
  amplificadores: 'Amps',
  pedales: 'Pedales',
}

function chipLabel(group) {
  return CHIP_SHORT_LABELS[group.id] || group.label
}

/**
 * Selector horizontal de modelos/líneas (vista marca en móvil).
 */
export default function CatalogMobileModelChips({
  modelGroups = [],
  brandProductCount = 0,
  activeModelId = '',
  onSelect,
}) {
  if (!modelGroups.length || typeof onSelect !== 'function') return null

  return (
    <nav aria-label="Modelos" className="catalog-mobile-model-chips md:hidden -mx-1">
      <ul className={`${catalogChipScrollList} catalog-chip-scroll`}>
        <li className="shrink-0">
          <button
            type="button"
            onClick={() => onSelect('')}
            className={`${catalogChipBase} ${!activeModelId ? catalogChipActive : catalogChipInactive}`}
            aria-current={!activeModelId ? 'true' : undefined}
          >
            <span>Todos</span>
            <span className="tabular-nums text-[11px] text-[var(--dark-muted)]">{brandProductCount}</span>
          </button>
        </li>
        {modelGroups.map((group) => {
          const isActive = group.id === activeModelId
          return (
            <li key={group.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(group.id)}
                className={`${catalogChipBase} ${isActive ? catalogChipActive : catalogChipInactive}`}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`${group.label}, ${group.count} ${group.count === 1 ? 'instrumento' : 'instrumentos'}`}
              >
                <span className="whitespace-nowrap">{chipLabel(group)}</span>
                <span
                  className={`tabular-nums text-[11px] ${group.count === 0 ? 'text-[var(--dark-muted)]/60' : 'text-[var(--dark-muted)]'}`}
                >
                  {group.count}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}