import { useEffect, useRef, useState } from 'react'
import { agents } from '../data/office'
import { publicUrl } from '../lib/assets'

export function Office({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [day, setDay] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const selected = agents.find((agent) => agent.id === selectedId)

  // En el celular la escena es más ancha que la pantalla: se recorre con el dedo y arranca mostrando el medio.
  useEffect(() => {
    const element = scroller.current
    if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2
  }, [])

  const select = (id: string) => {
    const next = id === selectedId ? null : id
    setSelectedId(next)
    const element = scroller.current
    const agent = agents.find((item) => item.id === next)
    if (element && agent) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      element.scrollTo({
        left: (element.scrollWidth * agent.x) / 100 - element.clientWidth / 2,
        behavior: calm ? 'auto' : 'smooth',
      })
    }
  }

  return (
    <figure className="mx-auto max-w-[88rem] md:px-5">
      <div className="relative overflow-hidden border-y border-line md:rounded-2xl md:border">
        <div ref={scroller} className="office-scroll overflow-x-auto">
          <div className="office-scene relative aspect-video w-[210%] md:w-full">
            <img
              src={publicUrl('projects/oficina-noche.webp')}
              alt="Oficina 3D vista de frente, de noche: dos edificios con carteles de neón, abiertos como una casa de muñecas, con agentes trabajando en sus escritorios"
              width={1920}
              height={1080}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
            <img
              src={publicUrl('projects/oficina-dia.webp')}
              alt=""
              width={1920}
              height={1080}
              fetchPriority="low"
              decoding="async"
              className={`office-day absolute inset-0 size-full object-cover ${day ? 'is-day' : ''}`}
            />
            {agents.map((agent) => (
              // Atajo para el mouse y el dedo. Con teclado o lector de pantalla se usan los botones de abajo.
              <button
                key={agent.id}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => select(agent.id)}
                style={{ left: `${agent.x}%`, top: `${agent.y}%` }}
                className={`office-pin ${agent.id === selectedId ? 'is-selected' : ''}`}
              >
                <span className="office-pin-name">{agent.name}</span>
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-pressed={day}
          onClick={() => setDay((value) => !value)}
          className="absolute top-3 right-3 rounded-md bg-ink/80 px-4 py-2.5 text-sm font-medium backdrop-blur-md transition-colors duration-150 hover:bg-ink"
        >
          {day ? 'Ver de noche' : 'Ver de día'}
        </button>
      </div>

      <figcaption className="grid gap-x-10 gap-y-5 px-5 pt-6 md:grid-cols-[1fr_1fr] md:px-1">
        <div>
          <ul className="flex flex-wrap gap-2" aria-label="Agentes de la oficina">
            {agents.map((agent) => (
              <li key={agent.id}>
                <button
                  type="button"
                  aria-pressed={agent.id === selectedId}
                  onClick={() => select(agent.id)}
                  className="rounded-md border border-line px-3.5 py-2 text-sm text-muted transition-colors duration-150 hover:border-line-strong hover:text-text aria-pressed:border-celeste aria-pressed:text-text"
                >
                  {agent.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-h-28">
          <div aria-live="polite">
            {selected && (
              <p key={selected.id} className="office-note leading-relaxed text-muted">
                <strong className="font-medium text-text">
                  {selected.name}, {selected.role.toLowerCase()}.
                </strong>{' '}
                {selected.does}
              </p>
            )}
          </div>
          {!selected && (
            <p className="leading-relaxed text-muted">
              Mi oficina 3D: cada personaje es un agente de IA con un puesto. Tocá uno para ver qué hace. Ninguno manda nada
              sin que yo lo apruebe.
            </p>
          )}
          <button
            type="button"
            onClick={() => onOpenProject('oficina-3d')}
            className="mt-2 py-1 text-sm text-text underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-celeste"
          >
            Ver cómo la hice
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
