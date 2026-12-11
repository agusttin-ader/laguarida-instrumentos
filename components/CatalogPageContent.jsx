'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import { layoutShellClassName } from '../lib/layoutShell'
import ProductGrid from './ProductGrid'
import CatalogBrandView from './CatalogBrandView'
import CatalogSidebarDivider from './CatalogSidebarDivider'
import CatalogSidebarBrandLink from './CatalogSidebarBrandLink'
import CatalogFiltersPanel from './CatalogFiltersPanel'
import CatalogEmptyFiltered from './CatalogEmptyFiltered'
import CatalogEditorialCard from './CatalogEditorialCard'
import CatalogMobileBrandChips from './CatalogMobileBrandChips'
import FadeInView from './motion/FadeInView'
import { useProducts } from '../hooks/useProducts'
import {
  getCatalogBrandList,
  resolveCatalogBrand,
} from '../lib/catalog/catalogTaxonomy'
import {
  applyCatalogFilters,
  catalogFiltersAreActive,
  parseCatalogFilterParams,
} from '../lib/catalog/catalogFilters'

function CatalogIntro({ filteredCount, loading, filtersActive }) {
  return (
    <div className="catalog-page-header__intro m-page-head max-md:border-none">
      <nav aria-label="Breadcrumb" className="mb-2 max-md:mb-1.5 hidden text-xs text-[var(--dark-muted)] sm:block sm:text-sm">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link
              href="/"
              className="no-custom-btn inline-flex min-h-11 items-center hover:text-[var(--dark-text-primary)] transition-colors"
            >
              Inicio
            </Link>
          </li>
          <li aria-hidden className="opacity-50">/</li>
          <li className="text-[var(--dark-text-secondary)]" aria-current="page">
            Catálogo
          </li>
        </ol>
      </nav>

      <p className="section-kicker-minimal">
        Instrumentos · Stock disponible
      </p>
      <h1 className="section-heading-editorial mt-1.5 max-md:text-[1.5rem]">
        Catálogo
      </h1>
      {!loading ? (
        <p className="mt-1 text-sm tabular-nums text-[var(--dark-text-secondary)] sm:text-[0.9375rem]">
          <span className="font-semibold text-[var(--dark-text-primary)]">
            {filteredCount}
          </span>{' '}
          {filteredCount === 1 ? 'instrumento disponible' : 'instrumentos disponibles'}
          {filtersActive ? (
            <span className="text-[var(--dark-muted)]"> · filtrados</span>
          ) : null}
        </p>
      ) : null}
      <p className="mt-1 hidden text-sm leading-relaxed text-[var(--dark-muted)] md:block sm:text-[0.9375rem]">
        Explorá por marca y filtrá por tipo o precio.
      </p>
    </div>
  )
}

export default function CatalogPageContent({
  initialProducts = [],
  marcaParam = '',
  modeloParam = '',
  filterParams = null,
}) {
  const { products, loading } = useProducts({
    shuffleCatalog: false,
    initialProducts,
  })
  const filters = useMemo(
    () => parseCatalogFilterParams(filterParams || {}),
    [filterParams]
  )
  const catalogBrand = useMemo(() => resolveCatalogBrand(marcaParam), [marcaParam])
  const brandList = useMemo(() => getCatalogBrandList(products), [products])
  const filteredProducts = useMemo(
    () => applyCatalogFilters(products, filters),
    [products, filters]
  )
  const filtersActive = catalogFiltersAreActive(filters)

  const shellClass = `${layoutShellClassName} mobile-gutter-x sm:px-5 md:px-8 lg:px-10 py-3 max-md:py-3 sm:py-4 md:py-5 lg:pt-5 lg:pb-6 min-[1920px]:px-12`

  if (catalogBrand) {
    return (
      <div className={`${shellClass} catalog-page catalog-page--brand m-page min-h-0 md:min-h-screen`}>
        <FadeInView variant="fade-up">
          <CatalogBrandView
            brand={catalogBrand}
            products={products}
            loading={loading}
            marcaParam={marcaParam}
            modeloParam={modeloParam}
          />
        </FadeInView>
      </div>
    )
  }

  return (
    <div className={`${shellClass} catalog-page catalog-page--all m-page`}>
      <FadeInView as="div" variant="fade-up" className="catalog-page-header-mobile md:hidden mb-2">
        <CatalogIntro
          filteredCount={filteredProducts.length}
          loading={loading}
          filtersActive={filtersActive}
        />
      </FadeInView>

      <div id="catalog-results" className="md:contents">
      <FadeInView
        as="div"
        variant="fade-up"
        delay={0.04}
        className="catalog-layout-grid catalog-layout-grid--with-header grid gap-6 md:grid-cols-[minmax(220px,280px)_1fr] md:gap-8 lg:gap-10"
      >
        <div className="catalog-layout-grid__intro hidden md:block">
          <CatalogIntro
            filteredCount={filteredProducts.length}
            loading={loading}
            filtersActive={filtersActive}
          />
        </div>

        <aside className="catalog-layout-grid__brands catalog-sidebar-sticky hidden md:block">
          <nav aria-label="Marcas" className="catalog-sidebar-nav">
            {brandList.map((brand, index) => (
              <React.Fragment key={brand.id}>
                {index > 0 ? <CatalogSidebarDivider /> : null}
                <CatalogSidebarBrandLink brand={brand} filters={filters} />
              </React.Fragment>
            ))}
          </nav>
        </aside>

        <div className="catalog-layout-grid__card hidden md:block">
          <CatalogEditorialCard />
        </div>

        <div className="catalog-layout-grid__main min-w-0">
          <div className="catalog-mobile-toolbar md:hidden">
            <CatalogMobileBrandChips brandList={brandList} filters={filters} />
            <CatalogFiltersPanel
              marcaParam={marcaParam}
              modeloParam={modeloParam}
              filters={filters}
              showBrandSelect
              className="catalog-mobile-toolbar__filters mb-0"
            />
          </div>

          <div className="hidden md:block">
            <CatalogFiltersPanel
              marcaParam={marcaParam}
              modeloParam={modeloParam}
              filters={filters}
              showBrandSelect
              className="mb-5 md:mb-6"
            />
          </div>

          {!loading && filteredProducts.length === 0 && filtersActive ? (
            <CatalogEmptyFiltered
              marcaParam={marcaParam}
              modeloParam={modeloParam}
            />
          ) : (
            <ProductGrid
              items={filteredProducts}
              filters={filters}
              parentLoading={loading}
              priorityFirstCard
              priorityFirstCount={1}
            />
          )}
        </div>
      </FadeInView>
      </div>
    </div>
  )
}
