import { useState } from 'react'
import { agents } from '../data/office'
import { publicUrl } from '../lib/assets'
import { agentHash, caseHash } from '../lib/route'
import { lineLink } from '../lib/ui'
import { Icon } from './Icon'

/** Cada escena tiene una versión liviana para el celular. La de día recién se baja cuando alguien la pide. */
const scene = (name: 'noche' | 'dia') => ({
  src: publicUrl(`projects/oficina-${name}.webp`),
  srcSet: `${publicUrl(`projects/oficina-${name}-960.webp`)} 960w, ${publicUrl(`projects/oficina-${name}.webp`)} 1920w`,
})

const sceneAlt = (day: boolean) =>
  `Mi oficina 3D de ${day ? 'día' : 'noche'}: dos edificios abiertos a la calle, como una casa de muñecas, con los agentes trabajando en sus escritorios.`

interface OfficeProps {
  day: boolean
  onToggleDay: () => void
  /** El agente de la ficha abierta, que queda iluminado en la escena. */
  litAgentId: string | null
}

export function Office({ day, onToggleDay, litAgentId }: OfficeProps) {
  // La imagen de día pesa lo suyo: no se pide hasta el primer clic, y el barrido espera a que llegue.
  const [dayRequested, setDayRequested] = useState(false)
  const [dayReady, setDayReady] = useState(false)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const lit = hoverId ?? litAgentId
  const showDay = day && dayReady

  return (
    <>
      <div className="scene-wrap">
        <div className="scene">
          <img
            {...scene('noche')}
            sizes="100vw"
            alt={sceneAlt(showDay)}
            width={1920}
            height={1080}
            fetchPriority="high"
          />
          {dayRequested && (
            <img
              {...scene('dia')}
              sizes="100vw"
              alt=""
              width={1920}
              height={1080}
              onLoad={() => setDayReady(true)}
              className={`scene-day ${showDay ? 'is-on' : ''}`}
            />
          )}
          {agents.map((agent) => (
            // Atajo para el mouse. Con teclado, lector de pantalla o el dedo se usan los botones de abajo.
            <a
              key={agent.id}
              href={agentHash(agent.id)}
              tabIndex={-1}
              aria-hidden="true"
              style={{ left: `${agent.x}%`, top: `${agent.y}%` }}
              className={`pin ${agent.id === lit ? 'is-lit' : ''}`}
            >
              <span className="pin-name">{agent.name}</span>
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={day}
          onClick={() => {
            setDayRequested(true)
            onToggleDay()
          }}
          className="absolute top-[4%] right-[3%] z-10 flex min-h-11 items-center gap-2 rounded-full border border-white/45 bg-night/80 px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-ink md:top-[21%] md:right-[4.5%] md:text-sm"
        >
          <Icon name={day ? 'moon' : 'sun'} />
          <span>Ver de {day ? 'noche' : 'día'}</span>
        </button>
      </div>

      <section
        id="oficina"
        aria-labelledby="oficina-titulo"
        className="mx-auto grid w-full max-w-[90rem] gap-x-12 gap-y-6 px-5 pt-7 pb-10 md:pt-9 md:pb-14 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-start"
      >
        <div>
          <h2 id="oficina-titulo" className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.045em]">
            ¿Qué te quita tiempo?
          </h2>
          <p className="mt-2 max-w-[34em] leading-relaxed text-(--hero-soft)">
            Elegí una tarea y mirá qué prepara el agente de mi oficina que se ocupa de eso, y qué decido yo. Son ejemplos
            escritos de antemano: acá no hay IA en vivo y no se manda nada.
          </p>
        </div>
        <div>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {agents.map((agent) => (
              <li key={agent.id}>
                <a
                  href={agentHash(agent.id)}
                  aria-haspopup="dialog"
                  onMouseEnter={() => setHoverId(agent.id)}
                  onMouseLeave={() => setHoverId(null)}
                  onFocus={() => setHoverId(agent.id)}
                  onBlur={() => setHoverId(null)}
                  className="flex h-full min-h-16 flex-col justify-center rounded-2xl border border-(--hero-line) px-4 py-2.5 transition-colors duration-200 hover:border-celeste hover:bg-celeste hover:text-ink"
                >
                  <span className="leading-tight font-semibold">{agent.task}</span>
                  <span className="mt-0.5 text-sm opacity-80">con {agent.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
            <a href="#crm" className={lineLink}>
              Ver el CRM donde trabajan
              <Icon name="down" />
            </a>
            <a href={caseHash('oficina-3d')} aria-haspopup="dialog" className={lineLink}>
              Cómo hice la oficina
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
