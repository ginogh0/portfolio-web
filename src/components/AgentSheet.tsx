import { agents, type OfficeAgent } from '../data/office'
import { siteConfig } from '../data/portfolio'
import { publicUrl } from '../lib/assets'
import { agentHash, caseHash } from '../lib/route'
import { isPlainClick, leaveSheetTo } from '../lib/useSheetRoute'
import { lineLink, pillDark, pillOutline } from '../lib/ui'
import { CopyButton } from './CopyButton'
import { ExternalLink } from './ExternalLink'

/**
 * Dónde poner el fondo para que el agente quede en el centro del círculo.
 * El punto de la escena está sobre la cabeza: el personaje y su escritorio quedan un 7 % más abajo.
 */
function deskPosition(agent: OfficeAgent, zoom: number) {
  const tall = (zoom * 9) / 16
  const x = ((agent.x / 100) * zoom - 0.5) / (zoom - 1)
  const y = (((agent.y + 7) / 100) * tall - 0.5) / (tall - 1)
  return `${x * 100}% ${y * 100}%`
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h3 className="text-[1.45rem] leading-tight font-semibold tracking-[-0.035em]">{title}</h3>
      <div className="mt-2.5 leading-relaxed">{children}</div>
    </section>
  )
}

export function AgentSheet({ agent }: { agent: OfficeAgent }) {
  const next = agents[(agents.indexOf(agent) + 1) % agents.length]

  return (
    <>
      <div className="flex flex-wrap items-center gap-5">
        <div
          className="agent-pic"
          role="img"
          aria-label={`${agent.name} en su escritorio de la oficina 3D`}
          style={{
            backgroundImage: `url(${publicUrl('projects/oficina-noche.webp')})`,
            backgroundPosition: deskPosition(agent, 11),
          }}
        />
        <div>
          <p className="font-medium text-muted">
            {agent.name}, {agent.role.toLowerCase()}
          </p>
          <h2 id="ficha-titulo" className="mt-1 text-[clamp(2rem,5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.05em]">
            {agent.task}
          </h2>
        </div>
      </div>
      <p className="mt-5 text-lg leading-snug">{agent.does}</p>

      <Part title="La situación">
        <p>{agent.situation}</p>
      </Part>
      <Part title={`Qué prepara ${agent.name}`}>
        <p className="rounded-2xl bg-[#e9f3fd] px-5 py-4">{agent.proposal}</p>
      </Part>
      <Part title="Qué decido yo">
        <p>{agent.decision}</p>
      </Part>
      <p className="mt-5 text-sm text-muted">
        Ejemplo escrito para esta página, con datos inventados. No está conectado al sistema real ni manda mensajes.
      </p>

      <section className="mt-9 rounded-2xl border border-hair p-5 md:p-6">
        <h3 className="text-[1.45rem] leading-tight font-semibold tracking-[-0.035em]">¿A vos también te quita tiempo?</h3>
        <p className="mt-2 leading-relaxed text-muted">
          Copiá este mensaje y mandámelo por Instagram a {siteConfig.contactHandle}. Cambiale lo que quieras.
        </p>
        <p className="mt-4 rounded-xl bg-paper px-4 py-3.5 leading-relaxed select-all">{agent.message}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <CopyButton text={agent.message} label="Copiar el mensaje" done="Mensaje copiado." className={pillDark} />
          <ExternalLink href={siteConfig.contactUrl} className={pillOutline}>
            Abrir Instagram
          </ExternalLink>
        </div>
      </section>

      <nav aria-label="Seguir mirando" className="mt-8 flex flex-wrap gap-x-7 gap-y-1 text-[15px] text-azul">
        <a href={agentHash(next.id)} className={lineLink}>
          Otra tarea: {next.task.toLowerCase()}
        </a>
        <a
          href="#crm"
          onClick={(event) => {
            if (!isPlainClick(event)) return
            event.preventDefault()
            leaveSheetTo('#crm')
          }}
          className={lineLink}
        >
          Ver el CRM
        </a>
        <a href={caseHash('oficina-3d')} className={lineLink}>
          Cómo hice la oficina
        </a>
      </nav>
    </>
  )
}
