import { useState } from 'react'
import { publicUrl } from '../lib/assets'

const SCREENS = [
  {
    id: 'inicio',
    label: 'Inicio',
    src: 'projects/crm-inicio.webp',
    alt: 'Inicio del CRM con mensajes y respuestas, embudo de ventas, plata por mes y qué conviene hacer ahora',
    note: 'Qué conviene hacer hoy, cuántos contestaron y cómo viene la plata del mes.',
  },
  {
    id: 'tablero',
    label: 'Tablero',
    src: 'projects/crm-tablero.webp',
    alt: 'Tablero del CRM con los clientes ordenados en columnas, desde por contactar hasta cliente',
    note: 'Cada cliente en su etapa, con el próximo paso y la fecha. A quien no contestó no se le vuelve a escribir.',
  },
]

export function CrmSection({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [screenId, setScreenId] = useState(SCREENS[0].id)
  const current = SCREENS.find((screen) => screen.id === screenId) ?? SCREENS[0]

  return (
    <section id="crm" aria-labelledby="crm-titulo" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 id="crm-titulo" className="text-3xl font-semibold tracking-tight md:text-4xl">
          El CRM donde trabajan
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          La oficina es la cara divertida. Detrás está el sistema que uso para seguir a mis clientes: los agentes leen de ahí,
          preparan el trabajo y me lo dejan para aprobar.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {SCREENS.map((screen) => (
            <button
              key={screen.id}
              type="button"
              aria-pressed={screen.id === current.id}
              onClick={() => setScreenId(screen.id)}
              className="rounded-md border border-line px-4 py-2 text-sm text-muted transition-colors duration-150 hover:border-line-strong hover:text-text aria-pressed:border-celeste aria-pressed:text-text"
            >
              {screen.label}
            </button>
          ))}
        </div>
        <figure className="mt-5">
          <div className="grid overflow-hidden rounded-xl border border-line">
            {SCREENS.map((screen) => (
              <img
                key={screen.id}
                src={publicUrl(screen.src)}
                alt={screen.id === current.id ? screen.alt : ''}
                width={1600}
                height={945}
                fetchPriority="low"
                decoding="async"
                className={`col-start-1 row-start-1 h-auto w-full transition-opacity duration-200 ${screen.id === current.id ? '' : 'opacity-0'}`}
              />
            ))}
          </div>
          <figcaption className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-2 text-sm text-muted">
            <span className="max-w-xl leading-relaxed">{current.note} Captura real, con negocios inventados.</span>
            <button
              type="button"
              onClick={() => onOpenProject('crm')}
              className="py-1 text-text underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-celeste"
            >
              Ver cómo está hecho
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
