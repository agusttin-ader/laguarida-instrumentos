import Link from 'next/link'
import SiteShell from '../components/SiteShell'
import MobilePageHeader from '../components/MobilePageHeader'

export default function NotFound() {
  return (
    <SiteShell>
      <div className="container-tight m-page min-h-[min(70dvh,32rem)] flex flex-col justify-center py-12 max-md:py-10">
        <MobilePageHeader
          eyebrow="404"
          title="Página no encontrada"
          description="El enlace no existe o el producto ya no está publicado."
        />
        <div className="m-surface m-surface--pad m-empty-state max-w-md mx-auto w-full md:max-w-lg">
          <Link
            href="/catalogo"
            className="no-custom-btn btn-variant-primary mb-3 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold"
          >
            Ver catálogo
          </Link>
          <Link
            href="/"
            className="no-custom-btn inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/12 px-6 text-sm font-medium text-[var(--dark-text-secondary)]"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </SiteShell>
  )
}