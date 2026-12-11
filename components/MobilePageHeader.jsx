/**
 * Encabezado editorial unificado (mobile-first; en desktop sin banda extra).
 */
export default function MobilePageHeader({
  eyebrow,
  title,
  description,
  className = '',
  titleAs: TitleTag = 'h1',
  children,
}) {
  return (
    <header className={`m-page-head ${className}`.trim()}>
      {eyebrow ? <p className="section-kicker-minimal">{eyebrow}</p> : null}
      <TitleTag className="section-heading-editorial m-page-head__title">{title}</TitleTag>
      {description ? <p className="m-page-head__desc">{description}</p> : null}
      {children}
    </header>
  )
}