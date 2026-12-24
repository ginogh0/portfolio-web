import { useEffect, useRef, useState, type ReactNode } from 'react'
import { demoContacts } from '../data/agentDemo'
import { SITUATIONS, decide, type Contact, type Decision, type Situation } from '../lib/agent'

const STEP_DELAY = 650
const STEP_COUNT = 4

function Step({ tool, children }: { tool: string; children: ReactNode }) {
  return (
    <li className="border-t border-line py-4 first:border-t-0 first:pt-0">
      <p className="font-mono text-xs text-celeste">{tool}</p>
      <div className="mt-2 text-sm leading-relaxed text-muted">{children}</div>
    </li>
  )
}

function Steps({ decision, visible }: { decision: Decision; visible: number }) {
  const { reviews, chosen, reason, message } = decision
  return (
    <ol>
      <Step tool="ver_tareas_de_hoy">Encontré {reviews.length} negocios para revisar.</Step>
      {visible > 1 && (
        <Step tool="ver_negocio">
          <ul className="space-y-1.5">
            {reviews.map(({ contact, reason: why, canWrite }) => (
              <li key={contact.id}>
                <span className={canWrite ? 'text-text' : undefined}>{contact.name}</span>: {why}.
              </li>
            ))}
          </ul>
        </Step>
      )}
      {visible > 2 && (
        <Step tool="decisión">
          {chosen ? (
            <>
              <p>
                Le escribo a <span className="text-text">{chosen.name}</span>: {reason}.
              </p>
              <blockquote className="mt-3 rounded-lg border border-line bg-ink p-4 text-base text-text">
                {message}
              </blockquote>
            </>
          ) : (
            <p className="text-text">{reason}</p>
          )}
        </Step>
      )}
      {visible > 3 && (
        <Step tool="guardar_en_memoria">
          {chosen
            ? 'Guardé lo que sugerí para no repetirlo mañana. El mensaje queda listo, pero lo manda una persona.'
            : 'Guardé que hoy no había nadie para escribirle.'}
        </Step>
      )}
    </ol>
  )
}

export function AgentDemo() {
  const [contacts, setContacts] = useState<Contact[]>(demoContacts)
  const [decision, setDecision] = useState<Decision | null>(null)
  const [visible, setVisible] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  const running = decision !== null && visible < STEP_COUNT

  useEffect(() => () => window.clearInterval(timer.current), [])

  const change = (id: string, situation: Situation) => {
    window.clearInterval(timer.current)
    setDecision(null)
    setVisible(0)
    setContacts((current) => current.map((contact) => (contact.id === id ? { ...contact, situation } : contact)))
  }

  const run = () => {
    if (running) return
    window.clearInterval(timer.current)
    setDecision(decide(contacts))
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(STEP_COUNT)
      return
    }
    let step = 1
    setVisible(step)
    timer.current = window.setInterval(() => {
      step += 1
      setVisible(step)
      if (step >= STEP_COUNT) window.clearInterval(timer.current)
    }, STEP_DELAY)
  }

  return (
    <section id="agente" aria-labelledby="agente-titulo" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 id="agente-titulo" className="text-3xl font-semibold tracking-tight md:text-4xl">
          Probá cómo decide mi agente
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          Cambiá la situación de cada negocio y mirá a quién elige y por qué. Los negocios son inventados y esta demo usa
          reglas fijas; el agente original razona con Claude.
        </p>

        <div className="mt-10 grid overflow-hidden rounded-xl border border-line md:grid-cols-2">
          <div className="p-5 md:p-7">
            <ul>
              {contacts.map((contact) => (
                <li key={contact.id} className="border-b border-line py-4 first:pt-0">
                  <label htmlFor={`situacion-${contact.id}`} className="font-medium">
                    {contact.name}
                  </label>
                  <p className="mt-0.5 text-sm text-muted">Le interesa {contact.interest}.</p>
                  <select
                    id={`situacion-${contact.id}`}
                    value={contact.situation}
                    onChange={(event) => change(contact.id, event.target.value as Situation)}
                    className="mt-3 h-11 w-full rounded-md border border-line-strong bg-ink px-3 text-base text-text md:text-sm"
                  >
                    {Object.entries(SITUATIONS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={run}
              aria-disabled={running}
              className="mt-6 w-full rounded-md bg-text px-5 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-celeste aria-disabled:cursor-default aria-disabled:opacity-60"
            >
              {running ? 'Decidiendo' : 'Que decida el agente'}
            </button>
          </div>

          <div className="min-h-[28rem] border-t border-line bg-panel p-5 md:border-t-0 md:border-l md:p-7">
            <div aria-live="polite">{decision && <Steps decision={decision} visible={visible} />}</div>
            {!decision && (
              <p className="text-sm leading-relaxed text-muted">
                Acá vas a ver cada paso: qué herramienta usa, qué mira y el mensaje que prepara.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
