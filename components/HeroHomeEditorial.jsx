import Button from './Button'
import { layoutShellClassName } from '../lib/layoutShell'
import { getHomeHeroPhotoSources } from '../lib/homeHeroImage'

export { HOME_HERO_BACKGROUND, HOME_HERO_SOURCE, getHomeHeroPhotoSources } from '../lib/homeHeroImage'

function HeroPhotoLayer({ layerClass, imgClass, sources, fetchPriority = 'high' }) {
  return (
    <picture className={`${layerClass} absolute inset-0 block h-full w-full`}>
      <source media="(min-width: 768px)" srcSet={sources.desktop} type="image/webp" />
      <source media="(max-width: 767px)" srcSet={sources.mobile} type="image/webp" />
      <img
        src={sources.fallback}
        alt=""
        width={2560}
        height={1707}
        decoding="async"
        loading="eager"
        fetchPriority={fetchPriority}
        className={imgClass}
      />
    </picture>
  )
}

export default function HeroHomeEditorial() {
  const sources = getHomeHeroPhotoSources()

  return (
    <div className="home-hero relative isolate min-h-[100svh] min-h-[100dvh] w-full overflow-hidden border-b border-white/[0.06] text-[var(--dark-text-primary)]">
      <div className="home-hero__photo pointer-events-none absolute inset-0" aria-hidden>
        <HeroPhotoLayer
          layerClass="home-hero__picture home-hero__picture--blur"
          imgClass="home-hero__photo-blur h-full w-full object-cover object-[center_42%] sm:object-center"
          sources={sources}
          fetchPriority="high"
        />
        <HeroPhotoLayer
          layerClass="home-hero__picture home-hero__picture--sharp"
          imgClass="home-hero__photo-sharp h-full w-full object-cover object-[center_42%] sm:object-center"
          sources={sources}
          fetchPriority="high"
        />
        <div className="home-hero__scrim" aria-hidden />
      </div>

      <div
        className={`${layoutShellClassName} home-hero__content home-hero__content--motion relative z-[2] flex min-h-[100svh] min-h-[100dvh] w-full flex-col justify-center px-4 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[calc(var(--site-header-h,var(--mobile-header-h,4rem))+0.85rem)] sm:px-5 md:px-8 lg:px-10 xl:px-12`}
      >
        <p className="hero-kicker mb-3 sm:mb-4">Instrumentos seleccionados</p>
        <h1
          id="home-hero"
          className="max-w-[11ch] font-display text-[clamp(2.35rem,7.2vw,4.35rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-white"
        >
          Tu refugio del buen sonido
        </h1>
        <p className="hero-lead mt-5 max-w-[28rem] text-[1.02rem] leading-[1.65] sm:mt-6 sm:text-[1.125rem]">
          Guitarras, pedaleras y accesorios con stock real. Asesoramiento directo antes de decidir.
        </p>
        <p className="home-hero__trust mt-6 sm:mt-7" aria-label="Ventajas de la tienda">
          <span>Stock actualizado</span>
          <span>Asesoramiento</span>
          <span>Envíos en Argentina</span>
        </p>
        <div className="home-hero__actions mt-9 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-3.5">
          <Button href="/catalogo">
            Ver catálogo
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Button>
          <Button href="#seleccion-destacada" variant="editorial">
            Novedades
          </Button>
        </div>
      </div>
      <a href="#seleccion-destacada" className="home-hero__scroll no-custom-btn" aria-label="Ir a novedades">
        <span>Explorar</span>
        <svg width="12" height="18" viewBox="0 0 12 18" fill="none" aria-hidden>
          <path d="M6 1v14M1 10.5 6 16l5-5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  )
}
