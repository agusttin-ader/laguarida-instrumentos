'use client'

import Button from '../../../components/Button'
import { layoutShellClassName } from '../../../lib/layoutShell'

export default function CatalogoError({ reset }) {
  const shellClass = `${layoutShellClassName} mobile-gutter-x sm:px-5 md:px-8 lg:px-10 py-10`

  return (
    <div className={`${shellClass} m-page min-h-[60vh] flex flex-col items-center justify-center text-center`}>
      <div className="m-surface m-surface--pad m-empty-state w-full max-w-md">
      <p className="section-kicker-minimal">Catálogo</p>
      <h1 className="section-heading-editorial m-page-head__title mt-2">
        No pudimos cargar el catálogo
      </h1>
      <p className="m-page-head__desc mx-auto max-w-sm">
        Puede ser un problema temporal de conexión o de caché. Probá de nuevo.
      </p>
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3">
        <Button type="button" variant="gold" onClick={() => reset()}>
          Reintentar
        </Button>
        <Button href="/" variant="ghost-subtle">
          Volver al inicio
        </Button>
      </div>
      </div>
    </div>
  )
}
