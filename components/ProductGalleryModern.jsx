"use client"

import React, { useMemo, useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import ImageWithSkeleton from './ImageWithSkeleton'
import ProductGalleryMobile from './ProductGalleryMobile'
import imageService from '../lib/utils/imageService'

const GalleryLightbox = dynamic(() => import('./GalleryLightbox'), { ssr: false })

const GALLERY_MAIN_SIZES =
  '(max-width:1023px) 100vw, (max-width:1279px) 62vw, (max-width:1919px) min(64vw, 1180px), (max-width:2559px) min(62vw, 1400px), min(58vw, 1600px)'
const GALLERY_THUMB_SIZES =
  '(max-width:1023px) 50vw, (max-width:1279px) 28vw, (max-width:1919px) min(28vw, 520px), (max-width:2559px) min(26vw, 620px), min(24vw, 720px)'
const DESKTOP_GALLERY_QUERY = '(min-width: 1024px)'
/** Ficha desktop: llena el marco (editorial); encuadre centrado para recortar poco. */
const DESKTOP_GALLERY_IMG =
  'object-cover object-[center_45%] sm:object-[center_42%]'
const DESKTOP_THUMB_IMG =
  'object-cover object-center'

function displayMain(url) {
  return imageService.forDisplay(url, 'galleryMain') || url
}

function displayThumb(url) {
  return imageService.forDisplay(url, 'galleryThumb') || url
}

function usePreloadLightbox(enabled) {
  useEffect(() => {
    if (!enabled) return
    import('./GalleryLightbox')
  }, [enabled])
}

function DesktopSideThumb({ url, index, altBase }) {
  return (
    <ImageWithSkeleton
      src={displayThumb(url)}
      fallbackSrc={url}
      alt={altBase ? `${altBase} — imagen ${index + 1}` : `Imagen ${index + 1}`}
      fill
      imgClassName={DESKTOP_THUMB_IMG}
      sizes={GALLERY_THUMB_SIZES}
      qualityPreset="galleryThumb"
      loading="lazy"
      disableClientPreview
    />
  )
}

/**
 * Galería de ficha de producto.
 * - Móvil (< lg): carrusel con slide, sin lightbox → ProductGalleryMobile
 * - Desktop (lg+): grid asimétrico + lightbox al hacer clic
 * Solo monta una de las dos vistas (evita descargar ambas galerías).
 */
export default function ProductGalleryModern({ image_url, images = [], altBase = '' }) {
  const [isDesktopGallery, setIsDesktopGallery] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(DESKTOP_GALLERY_QUERY).matches
  })
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
    const mq = window.matchMedia(DESKTOP_GALLERY_QUERY)
    const sync = () => setIsDesktopGallery(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  usePreloadLightbox(hasMounted && isDesktopGallery)

  const allImages = useMemo(() => {
    const main = imageService.resolve(image_url)
    const fromArray = (Array.isArray(images) ? images : image_url ? [image_url] : [])
      .map((src) => imageService.resolve(src))
      .filter(Boolean)
    const rest = fromArray.filter((url) => url !== main)
    const list = main ? [main, ...rest] : fromArray
    return list
  }, [image_url, images])

  const galleryImagesKey = allImages.join('|')

  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }, [])

  useEffect(() => {
    if (!isDesktopGallery && lightboxOpen) setLightboxOpen(false)
  }, [isDesktopGallery, lightboxOpen])

  const mainImage = allImages[0] || null
  const sideImages = allImages.slice(1)

  if (!mainImage) {
    return (
      <div className="w-full aspect-[4/3] bg-[var(--dark-surface-2)] rounded-2xl flex items-center justify-center">
        <span className="text-4xl opacity-30" aria-hidden>🎸</span>
      </div>
    )
  }

  // Hasta hidratar, preferimos móvil (menos peso). Luego una sola vista.
  const showDesktop = hasMounted && isDesktopGallery

  return (
    <>
      {!showDesktop ? (
        <ProductGalleryMobile
          allImages={allImages}
          altBase={altBase}
          imagesKey={galleryImagesKey}
        />
      ) : (
      <div className="w-full min-h-[400px] sm:min-h-[420px] lg:grid lg:min-h-[min(72vh,780px)] lg:grid-cols-[1.35fr_0.65fr] min-[1600px]:lg:min-h-[min(74vh,880px)] min-[1920px]:lg:min-h-[min(76vh,960px)] min-[2560px]:lg:min-h-[min(78vh,1100px)] gap-2 sm:gap-3 md:gap-4 lg:gap-5">
        <button
          type="button"
          onClick={() => openLightbox(0)}
          className="no-custom-btn group relative w-full aspect-[4/5] lg:aspect-auto lg:min-h-[min(72vh,780px)] min-[1600px]:lg:min-h-[min(74vh,880px)] min-[1920px]:lg:min-h-[min(76vh,960px)] min-[2560px]:lg:min-h-[min(78vh,1100px)] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dark-surface-2)]"
          aria-label="Ver imagen principal"
        >
          <ImageWithSkeleton
            src={displayMain(mainImage)}
            fallbackSrc={mainImage}
            srcSet={imageService.forDisplaySrcSet(mainImage, 'galleryMain') || undefined}
            alt={altBase || 'Imagen del producto'}
            fill
            imgClassName={DESKTOP_GALLERY_IMG}
            sizes={GALLERY_MAIN_SIZES}
            qualityPreset="galleryMain"
            priority
            disableClientPreview
          />
        </button>

        {sideImages.length > 0 && (
          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:gap-5 grid-rows-[1fr_1fr_1fr_1fr] min-h-[400px] sm:min-h-[420px] lg:min-h-[min(72vh,780px)] min-[1600px]:lg:min-h-[min(74vh,880px)] min-[1920px]:lg:min-h-[min(76vh,960px)] min-[2560px]:lg:min-h-[min(78vh,1100px)]">
            <button
              type="button"
              onClick={() => openLightbox(1)}
              className="no-custom-btn group relative row-span-2 min-h-[170px] sm:min-h-[240px] lg:min-h-[300px] min-[1920px]:min-h-[360px] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)]"
              aria-label="Ver imagen 2"
            >
              <DesktopSideThumb url={sideImages[0]} index={1} altBase={altBase} />
            </button>
            {sideImages[1] && (
              <button
                type="button"
                onClick={() => openLightbox(2)}
                className="no-custom-btn group relative min-h-[120px] sm:min-h-[160px] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)]"
                aria-label="Ver imagen 3"
              >
                <DesktopSideThumb url={sideImages[1]} index={2} altBase={altBase} />
              </button>
            )}
            {sideImages[2] && (
              <button
                type="button"
                onClick={() => openLightbox(3)}
                className="no-custom-btn group relative min-h-[120px] sm:min-h-[160px] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)]"
                aria-label="Ver imagen 4"
              >
                <DesktopSideThumb url={sideImages[2]} index={3} altBase={altBase} />
              </button>
            )}
            {sideImages[3] && (
              <button
                type="button"
                onClick={() => openLightbox(4)}
                className="no-custom-btn group relative min-h-[90px] sm:min-h-[120px] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)]"
                aria-label="Ver imagen 5"
              >
                <DesktopSideThumb url={sideImages[3]} index={4} altBase={altBase} />
              </button>
            )}
            {sideImages[4] && (
              <button
                type="button"
                onClick={() => openLightbox(5)}
                className="no-custom-btn group relative row-span-2 min-h-[140px] sm:min-h-[180px] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)]"
                aria-label="Ver imagen 6"
              >
                <DesktopSideThumb url={sideImages[4]} index={5} altBase={altBase} />
              </button>
            )}
            {sideImages[5] && (
              <button
                type="button"
                onClick={() => openLightbox(6)}
                className="no-custom-btn group relative min-h-[90px] sm:min-h-[120px] rounded-xl md:rounded-2xl overflow-hidden bg-[var(--dark-bg-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)]"
                aria-label="Ver imagen 7"
              >
                <DesktopSideThumb url={sideImages[5]} index={6} altBase={altBase} />
              </button>
            )}
          </div>
        )}
      </div>
      )}

      {lightboxOpen && showDesktop && allImages.length > 0 && (
        <GalleryLightbox
          images={allImages}
          altBase={altBase}
          currentIndex={lightboxIndex}
          total={allImages.length}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + allImages.length) % allImages.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % allImages.length)}
        />
      )}
    </>
  )
}
