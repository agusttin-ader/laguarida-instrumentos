"use client"

import React, { useMemo } from 'react'
import ProductCard from '../../../components/ProductCard'
import Button from '../../../components/Button'
import { useFavorites } from '../../../components/ProductShareAndFavorite'
import { useProducts } from '../../../hooks/useProducts'
import { useSoftEnterAfterSlowLoad } from '../../../hooks/useSoftEnterAfterSlowLoad'
import FadeInView from '../../../components/motion/FadeInView'
import MobilePageHeader from '../../../components/MobilePageHeader'
import ProductGridMotion from '../../../components/motion/ProductGridMotion'
import { SITE_MARK_SRC } from '../../../lib/branding/logo'

export default function FavoritosPage() {
  const { slugs } = useFavorites()
  const { products: allProducts, loading } = useProducts({ shuffleCatalog: false })

  const slugSet = useMemo(() => new Set(slugs), [slugs])
  const products = useMemo(
    () => (slugs.length === 0 ? [] : allProducts.filter((p) => slugSet.has(p.slug || p.id))),
    [allProducts, slugs.length, slugSet]
  )

  const favoritesGridLoading = loading && slugs.length > 0
  const softGridEnter = useSoftEnterAfterSlowLoad(favoritesGridLoading, 300)

  return (
    <div className="container-tight favoritos-page m-page pt-4 max-md:pt-3 sm:pt-14 pb-6 max-md:pb-5 md:pb-12">
      <FadeInView as="div" className="max-md:mb-0 md:mb-8">
        <MobilePageHeader
          eyebrow="Tu selección"
          title="Favoritos"
          description={
            slugs.length === 0
              ? 'Guardá instrumentos con el corazón en cada ficha.'
              : `${slugs.length} ${slugs.length === 1 ? 'producto' : 'productos'} en este dispositivo.`
          }
        />
      </FadeInView>

      {loading && slugs.length > 0 ? (
        <div className="w-full py-10 md:py-14 flex flex-col items-center justify-center gap-3">
          <div className="app-loading-spinner" aria-hidden />
          <p className="text-sm text-[var(--dark-muted)]">Cargando productos…</p>
        </div>
      ) : products.length === 0 ? (
        <div className="m-surface m-surface--pad m-empty-state">
          <div className="product-card-image-fallback mx-auto flex h-16 w-16 items-center justify-center opacity-50" aria-hidden>
            <img
              src={SITE_MARK_SRC}
              alt=""
              className="product-card-image-fallback__logo product-card-image-fallback__logo--site"
            />
          </div>
          <p className="mt-4 text-white/80 font-medium">Nada en tu selección</p>
          <p className="mt-2 text-sm text-white/55">Guardá productos con el corazón en la ficha de cada uno.</p>
          <Button href="/catalogo" variant="ghost" className="mt-6">
            Ver catálogo
          </Button>
        </div>
      ) : (
        <ProductGridMotion
          className={`product-grid--enter grid grid-cols-2 items-start gap-x-2.5 gap-y-3 max-md:gap-x-2.5 max-md:gap-y-3 md:auto-rows-fr md:items-stretch md:grid-cols-2 md:gap-6 lg:grid-cols-3${softGridEnter ? ' product-grid--slow-enter' : ''}`}
        >
          {products.map((item, idx) => (
            <div
              key={item.id || item.slug}
              className={`home-grid-product-cell min-w-0 max-md:h-auto md:h-full [contain-intrinsic-size:auto_18rem] md:[contain-intrinsic-size:auto_28rem] ${
                idx < 2 ? 'home-grid-product-cell--above-fold' : ''
              }`}
              style={{ '--enter-i': idx }}
            >
              <ProductCard item={item} maxGalleryImages={1} />
            </div>
          ))}
        </ProductGridMotion>
      )}
    </div>
  )
}
