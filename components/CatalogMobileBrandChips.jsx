import Link from 'next/link'
import { HOME_BRANDS } from '../lib/data/homeBrands'
import { catalogHref } from '../lib/catalog/catalogFilters'
import { getHomeBrandCatalogLink } from '../lib/catalog/catalogTaxonomy'
import {
  catalogChipActive,
  catalogChipBase,
  catalogChipInactive,
  catalogChipScrollList,
} from './catalog/catalogChipStyles'

export default function CatalogMobileBrandChips({
  brandList = [],
  filters = {},
  activeBrandId = null,
}) {
  if (!brandList.length) return null

  const todasActive = activeBrandId == null

  return (
    <nav aria-label="Marcas" className="catalog-mobile-brand-chips md:hidden -mx-1">
      <ul className={`${catalogChipScrollList} catalog-chip-scroll`}>
        <li className="shrink-0">
          <Link
            href={catalogHref({ ...filters })}
            className={`${catalogChipBase} ${todasActive ? catalogChipActive : catalogChipInactive}`}
            aria-current={todasActive ? 'page' : undefined}
          >
            Todas
          </Link>
        </li>
        {brandList.map((brand) => {
          const homeBrand = HOME_BRANDS.find((b) => b.id === brand.id)
          const logo = homeBrand?.logo
          const isActive = activeBrandId === brand.id

          return (
            <li key={brand.id} className="shrink-0">
              <Link
                href={getHomeBrandCatalogLink(brand, filters)}
                className={`${catalogChipBase} ${isActive ? catalogChipActive : catalogChipInactive}`}
                aria-label={`Ver ${brand.name}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {logo ? (
                  <img
                    src={logo}
                    alt=""
                    aria-hidden
                    className="h-4 w-auto max-w-[4.5rem] object-contain object-left brightness-0 invert opacity-90"
                  />
                ) : (
                  <span>{brand.name}</span>
                )}
                <span className="tabular-nums text-[11px] text-[var(--dark-muted)]">{brand.count}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
