import { useState } from 'react'
import { publicUrl } from '../lib/assets'
import { agentHash, caseHash } from '../lib/route'
import { lineLink, sectionPad, sectionTitle, wrap } from '../lib/ui'

const SCREENS = [
  {
    id: 'inicio',
    label: 'Inicio',
    src: 'projects/crm-inicio',
    alt: 'Inicio del CRM con mensajes y respuestas, embudo de ventas, plata por mes y qué conviene hacer ahora',
    note: 'Qué conviene hacer hoy, cuántos contestaron y cómo viene la plata del mes.',
  },
  {
    id: 'tablero',
    label: 'Tablero',
    src: 'projects/crm-tablero',
    alt: 'Tablero del CRM con los clientes ordenados en columnas, desde por contactar hasta cliente',
    note: 'Cada cliente en su etapa, con el próximo paso y la fecha. A quien no contestó no se le vuelve a escribir.',
  },
]

export function CrmSection() {
  const [screenId, setScreenId] = useState(SCREENS[0].id)
  // La segunda captura no se baja hasta que alguien la pide.
  const [seen, setSeen] = useState([SCREENS[0].id])
  const current = SCREENS.find((screen) => screen.id === screenId) ?? SCREENS[0]

  return (
    <section id="crm" tabIndex={-1} aria-labelledby="crm-titulo" className="border-t border-hair outline-none">
      <div className={`${wrap} ${sectionPad}`}>
        <div className="grid gap-x-12 gap-y-4 md:grid-cols-[1.45fr_1fr] md:items-end">
          <h2 id="crm-titulo" className={sectionTitle}>
            El CRM donde trabajan los agentes
          </h2>
          <p className="max-w-[34em] text-lg leading-relaxed text-muted">
            Un CRM es el lugar donde se anota cada cliente y en qué quedó. Este lo armé para mi trabajo: los agentes de la
            oficina leen de ahí, preparan lo que sigue y me lo dejan para aprobar.
          </p>
        </div>
        <div role="group" aria-label="Elegir pantalla del CRM" className="mt-8 flex flex-wrap items-center gap-2">
          {SCREENS.map((screen) => (
            <button
              key={screen.id}
              type="button"
              aria-pressed={screen.id === current.id}
              onClick={() => {
                setScreenId(screen.id)
                setSeen((list) => (list.includes(screen.id) ? list : [...list, screen.id]))
              }}
              className="min-h-11 rounded-full border border-[#8494ad] px-5 text-sm font-medium transition-colors duration-150 hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {screen.label}
            </button>
          ))}
        </div>
        <figure className="mt-5">
          <div className="grid aspect-[1600/945] overflow-hidden rounded-2xl border border-hair bg-white">
            {SCREENS.filter((screen) => seen.includes(screen.id)).map((screen) => (
              <img
                key={screen.id}
                src={publicUrl(`${screen.src}.webp`)}
                srcSet={`${publicUrl(`${screen.src}-720.webp`)} 720w, ${publicUrl(`${screen.src}.webp`)} 1600w`}
                sizes="(min-width: 72rem) 70rem, (min-width: 48rem) 92vw, 150vw"
                alt={screen.id === current.id ? screen.alt : ''}
                width={1600}
                height={945}
                loading="lazy"
                decoding="async"
                className={`col-start-1 row-start-1 h-auto w-full max-md:w-[165%] max-md:max-w-none transition-opacity duration-200 ${screen.id === current.id ? '' : 'opacity-0'}`}
              />
            ))}
          </div>
          <figcaption className="mt-4 grid gap-x-10 gap-y-2 md:grid-cols-[1fr_auto] md:items-start">
            <span aria-live="polite" className="max-w-[40em] leading-relaxed text-muted">
              {current.note} Captura real, con negocios inventados.
              <span className="md:hidden"> En el celular se ve agrandada la parte de arriba.</span>
            </span>
            <span className="flex flex-wrap gap-x-7 gap-y-1 text-azul">
              <a href={agentHash('lara')} aria-haspopup="dialog" className={lineLink}>
                Ver un ejemplo con Lara
              </a>
              <a href={caseHash('crm')} aria-haspopup="dialog" className={lineLink}>
                Cómo está hecho
              </a>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
