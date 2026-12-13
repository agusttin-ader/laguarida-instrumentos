import { layoutShellClassName } from '../lib/layoutShell'
import FadeInView from './motion/FadeInView'
import HomeFeaturedShowcase, { HomeFeaturedCatalogLink } from './HomeFeaturedShowcase'

export default function FeaturedSelection({ items = [], loading = false }) {
  return (
    <div className="home-featured-section w-full">
      <header
        className={`${layoutShellClassName} home-section-header mb-4 w-full min-w-0 px-4 sm:mb-6 sm:px-5 md:mb-7 md:px-8 lg:px-10 min-[1920px]:px-12 min-[2560px]:px-14`}
      >
        <p className="section-kicker-minimal mb-1.5 max-md:mb-1 tracking-[0.22em]">
          Disponibles ahora
        </p>
        <h2
          id="destacados-heading"
          className="section-heading-editorial section-underline-ocre mb-0 max-w-xl"
        >
          Novedades
        </h2>
        <p className="home-section-header__lead mt-3 max-w-md text-sm leading-relaxed sm:mt-4 sm:text-[0.95rem]">
          Tres piezas que rotan cada día. Stock real, sin relleno.
        </p>
      </header>

      <HomeFeaturedShowcase items={items} loading={loading} />

      <FadeInView
        as="div"
        variant="fade-up"
        delay={0.14}
        className={`${layoutShellClassName} px-4 sm:px-5 md:px-8 lg:px-10 min-[1920px]:px-12 min-[2560px]:px-14`}
      >
        <HomeFeaturedCatalogLink />
      </FadeInView>
    </div>
  )
}
