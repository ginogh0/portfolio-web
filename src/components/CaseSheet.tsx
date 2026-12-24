import type { ReactNode } from 'react'
import { siteConfig, type Making, type Project, type Reference } from '../data/portfolio'
import { publicUrl } from '../lib/assets'
import { agentHash } from '../lib/route'
import { isPlainClick, leaveSheetTo } from '../lib/useSheetRoute'
import { lineLink, pillDark, pillOutline } from '../lib/ui'
import { CopyButton } from './CopyButton'
import { ExternalLink } from './ExternalLink'
import { VideoDemo } from './VideoDemo'

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h3 className="text-[1.45rem] leading-tight font-semibold tracking-[-0.035em]">{title}</h3>
      <div className="mt-3 leading-relaxed">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-azul">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function References({ items }: { items: Reference[] }) {
  return (
    <ul className="border-b border-hair">
      {items.map((item) => (
        <li key={item.url} className="border-t border-hair py-2.5">
          <ExternalLink
            href={item.url}
            plain
            className="inline-flex min-h-10 items-center font-medium text-azul underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            {item.label}
          </ExternalLink>
          <p className="text-sm text-muted">{item.note}</p>
        </li>
      ))}
    </ul>
  )
}

const MAKING: { key: 'decided' | 'ai' | 'failed'; title: string }[] = [
  { key: 'decided', title: 'Qué se decidió' },
  { key: 'ai', title: 'Qué hizo la IA' },
  { key: 'failed', title: 'Qué falló y se corrigió' },
]

/** Solo aparece lo que está cargado: una lista vacía o sin poner no deja un título suelto. */
function MakingOf({ making }: { making: Making }) {
  const blocks = MAKING.filter(({ key }) => (making[key]?.length ?? 0) > 0)
  if (blocks.length === 0 && !making.learned) return null
  return (
    <Part title="Cómo se hizo">
      <p className="text-sm text-muted">Sacado de las notas de trabajo del proyecto.</p>
      {blocks.map(({ key, title }) => (
        <div key={key} className="mt-5">
          <h4 className="font-semibold">{title}</h4>
          <div className="mt-2">
            <List items={making[key] ?? []} />
          </div>
        </div>
      ))}
      {making.learned && (
        <div className="mt-5">
          <h4 className="font-semibold">Qué aprendí</h4>
          <p className="mt-2">{making.learned}</p>
        </div>
      )}
    </Part>
  )
}

const goTo = (hash: string) => (event: React.MouseEvent) => {
  if (!isPlainClick(event)) return
  event.preventDefault()
  leaveSheetTo(hash)
}

export function CaseSheet({ project, shareUrl }: { project: Project; shareUrl: string }) {
  const external = project.links.filter((link) => link.url.startsWith('https://'))
  const internal = project.links.filter((link) => link.url.startsWith('#'))
  const showCover = project.cover.type === 'image' && project.cover.fit === 'cover'

  return (
    <>
      <h2 id="ficha-titulo" className="text-[clamp(2rem,5vw,3.1rem)] leading-[1.05] font-semibold tracking-[-0.05em] text-pretty">
        {project.title}
      </h2>
      <p className="mt-4 text-[1.2rem] leading-snug tracking-[-0.02em]">{project.lead}</p>

      {/* Lo primero que se puede hacer: probar. Va arriba de todo, antes de la parte técnica. */}
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        {external.map((link) => (
          <ExternalLink key={link.url} href={link.url} className={pillDark}>
            {link.label}
          </ExternalLink>
        ))}
        {internal.map((link) => (
          <a key={link.url} href={link.url} onClick={goTo(link.url)} className={pillDark}>
            {link.label}
          </a>
        ))}
        {project.id === 'crm' && (
          <a href={agentHash('lara')} className={pillOutline}>
            Ver un ejemplo con Lara
          </a>
        )}
        <CopyButton text={shareUrl} label="Copiar el link de esta ficha" done="Link copiado." revealOnFail className={`${lineLink} text-[15px] text-azul`} />
      </div>

      {(project.video || showCover) && (
        <figure className="mt-8">
          <VideoDemo video={project.video} title={project.name} cover={project.cover} />
          {['crm', 'oficina-3d'].includes(project.id) && (
            <figcaption className="mt-2 text-sm text-muted">Captura real, con datos inventados.</figcaption>
          )}
        </figure>
      )}
      {project.id === 'crm' && (
        <figure className="mt-6">
          <img
            src={publicUrl('projects/crm-tablero.webp')}
            srcSet={`${publicUrl('projects/crm-tablero-720.webp')} 720w, ${publicUrl('projects/crm-tablero.webp')} 1600w`}
            sizes="(min-width: 50rem) 44rem, 90vw"
            alt="Tablero del CRM con consultas inventadas, ordenadas en columnas por etapa"
            width={1600}
            height={945}
            loading="lazy"
            className="h-auto w-full rounded-lg border border-hair"
          />
          <figcaption className="mt-2 text-sm text-muted">El tablero, con datos de prueba. Cada columna es una etapa.</figcaption>
        </figure>
      )}

      <Part title="El problema">
        <p>{project.problem}</p>
      </Part>
      <Part title="Cómo funciona">
        <List items={project.solution} />
      </Part>
      <Part title="Qué podés comprobar">
        <p>{project.check}</p>
      </Part>
      <Part title="Estado y resultados">
        <p className="mb-3 font-medium">
          {project.name}. {project.status}.
        </p>
        <List items={project.results} />
        {project.testimonial && (
          <figure className="mt-6 rounded-2xl bg-[#e9f3fd] px-5 py-4">
            <blockquote className="text-lg leading-snug font-medium">«{project.testimonial.quote}»</blockquote>
            <figcaption className="mt-2 text-sm text-muted">{project.testimonial.author}</figcaption>
          </figure>
        )}
      </Part>
      {project.making && <MakingOf making={project.making} />}
      <Part title="Dónde se ve">
        {project.shownAt.length > 0 ? <References items={project.shownAt} /> : <p>{project.notShownReason}</p>}
      </Part>
      <Part title="Herramientas">
        <p>{project.stack.join(', ')}.</p>
        <p className="mt-2 text-sm text-muted">
          {project.repoUrl ? 'El código es público.' : 'El código está en un repositorio privado.'}
        </p>
        {project.repoUrl && (
          <ExternalLink href={project.repoUrl} className={`${lineLink} text-azul`}>
            Ver el código
          </ExternalLink>
        )}
      </Part>
      {project.sources.length > 0 && (
        <Part title="Fuentes">
          <References items={project.sources} />
        </Part>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hair pt-7">
        <ExternalLink href={siteConfig.contactUrl} className={pillDark}>
          Consultar por algo parecido
        </ExternalLink>
        <p className="text-sm text-muted">Por Instagram, a {siteConfig.contactHandle}.</p>
      </div>
    </>
  )
}
