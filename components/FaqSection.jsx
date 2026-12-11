"use client"

import React, { useState } from 'react'
import Button from './Button'
import { usePathname } from 'next/navigation'
import { buildWaMeHref, WHATSAPP_DEFAULT_WEB_MESSAGE } from '../lib/whatsappWeb'
import { trackWhatsAppClick } from '../lib/trackWhatsAppClick'
import { SocialIconButtons } from './SocialIconButtons'

const FAQ_ITEMS = [
  {
    id: 'envios',
    question: 'Envíos',
    answer: 'Tenemos envíos a todo el país. Coordinamos costos y tiempos según destino para darte una opción segura.',
  },
  {
    id: 'medios-pago',
    question: 'Medios de pago',
    answer: 'Aceptamos USD, USDT o pesos argentinos al cambio del día en dólar blue.',
  },
  {
    id: 'permutas',
    question: 'Permutas',
    answer: 'Sí, evaluamos permutas. Compartinos fotos, modelo y estado del instrumento por WhatsApp y te orientamos.',
  },
  {
    id: 'disponibilidad',
    question: 'Disponibilidad',
    answer: 'Todos los productos que están en el catálogo visibles están disponibles.',
  },
]

function IconPlus() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
    </svg>
  )
}

function IconMinus() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path strokeLinecap="round" d="M5 12h14" />
    </svg>
  )
}

export default function FaqSection() {
  const [openId, setOpenId] = useState(null)
  const pathname = usePathname()

  function handleVolverAlHome(e) {
    if (pathname === '/' || pathname === '') {
      e.preventDefault()
      if (typeof window !== 'undefined' && window.location.hash) {
        const path = `${window.location.pathname}${window.location.search || ''}`
        window.history.replaceState(window.history.state, '', path)
      }
      const el = document.getElementById('home-top')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    try {
      sessionStorage.setItem('pending-scroll-target', 'home-top')
    } catch { /* empty */ }
  }

  const phone = '+5491154661749'
  const waLink = buildWaMeHref(WHATSAPP_DEFAULT_WEB_MESSAGE)
  const mail = 'leonardo_ruberti@hotmail.com'

  return (
    <section
      id="faq-section"
      className="mt-1 max-md:mt-0 sm:mt-2 md:mt-3"
      aria-labelledby="faq-heading"
    >
      <div className="w-full pt-1 max-md:pt-0 sm:pt-3 md:pt-4 lg:pt-5 pb-2 max-md:pb-0 sm:pb-4 md:pb-5 lg:pb-6">
        <div className="m-page-head max-md:mb-4 md:contents">
          <p className="section-kicker-minimal section-underline-ocre mb-2 sm:mb-3 md:mb-2">
            Preguntas frecuentes
          </p>
          <h2 id="faq-heading" className="section-heading-editorial m-page-head__title mb-3 sm:mb-4 md:mb-5">
            Envíos, pagos, permutas y más
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 order-1 divide-y divide-white/[0.08] border-t border-white/[0.08]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id
              return (
                <div key={item.id} className="faq-accordion-item">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="faq-question-trigger no-custom-btn no-custom-btn--rect w-full flex items-center justify-between gap-3 py-4 min-h-[48px] sm:py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--vintage-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dark-bg-page)] transition-colors touch-manipulation"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-question-${item.id}`}
                  >
                    <span className="text-[0.95rem] sm:text-base font-semibold tracking-tight text-[var(--dark-text-primary)]">
                      {item.question}
                    </span>
                    <span className="flex-shrink-0 text-[var(--dark-text-primary)]/60" aria-hidden>
                      {isOpen ? <IconMinus /> : <IconPlus />}
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className={`faq-accordion-panel grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[70ch] pb-4 text-[13px] leading-relaxed text-[var(--dark-text-secondary)] sm:pb-5 sm:text-sm">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <aside className="order-2 hidden md:block lg:sticky lg:top-24 lg:col-span-1 lg:pl-8 lg:border-l lg:border-white/[0.08]">
            <p className="section-kicker-minimal mb-2">Contacto</p>
            <h3 className="mb-3 text-lg font-semibold tracking-tight text-[var(--dark-text-primary)] md:mb-4 md:text-xl">
              Contacto rápido
            </h3>
            <ul className="mb-4 space-y-2.5 text-[13px] text-[var(--dark-text-secondary)] sm:space-y-3 sm:text-sm md:mb-5">
              <li>
                <strong className="text-[var(--dark-text-primary)]">Teléfono:</strong>{' '}
                <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick} className="link-accent-gold">
                  {phone}
                </a>
              </li>
              <li>
                <strong className="text-[var(--dark-text-primary)]">WhatsApp:</strong>{' '}
                <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={trackWhatsAppClick} className="link-accent-gold">
                  Iniciar chat
                </a>
              </li>
              <li>
                <strong className="text-[var(--dark-text-primary)]">Email:</strong>{' '}
                <a href={`mailto:${mail}`} className="link-accent-gold">
                  {mail}
                </a>
              </li>
            </ul>
            <p className="section-subtitle-minimal mb-2 text-[var(--dark-muted)] md:mb-2.5">Síguenos</p>
            <SocialIconButtons className="flex items-center gap-3" />
          </aside>
        </div>
        {pathname !== '/' && pathname !== '' ? (
          <div className="mt-3 sm:mt-5 md:mt-6 flex justify-center">
            <Button href="/" onClick={handleVolverAlHome} variant="pill-light" size="full" className="max-w-[280px] sm:max-w-none sm:w-auto">
              Volver al home
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
