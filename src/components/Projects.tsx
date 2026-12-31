import { useState } from 'react'
import { mainCaseIds, projects, type Project, type ProjectCategory } from '../data/portfolio'
import { publicUrl } from '../lib/assets'
import { caseHash } from '../lib/route'
import { lineLink, pillDark, sectionPad, sectionTitle, wrap } from '../lib/ui'
import { ExternalLink } from './ExternalLink'

/** Un color de fondo por caso, para que las tres tarjetas grandes no se confundan. */
const TINTS = ['#b9daf8', '#fbd0aa', '#bfe0cf']

function Picture({ project, tint, sizes }: { project: Project; tint: string; sizes: string }) {
  if (project.cover.type !== 'image') return null
  const { src, alt, width, height } = project.cover
  const small = src.replace(/\.webp$/, '-720.webp')
  return (
    <a
      href={caseHash(project.id)}
      aria-haspopup="dialog"
      tabIndex={-1}
      aria-hidden="true"
      style={{ '--tint': tint } as React.CSSProperties}
      className="picture aspect-[1.5]"
    >
      <img
        src={publicUrl(src)}
        srcSet={`${publicUrl(small)} 720w, ${publicUrl(src)} ${width}w`}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    </a>
  )
}

const demoOf = (project: Project) => project.links.find((link) => link.url.startsWith('https://'))

function MainCase({ project }: { project: Project }) {
  const demo = demoOf(project)
  return (
    <article className="grid items-center gap-x-[6%] gap-y-7 md:grid-cols-[1.5fr_1fr]">
      <Picture project={project} tint={TINTS[0]} sizes="(min-width: 48rem) 55vw, 135vw" />
      <div>
        <p className="text-[15px] font-semibold text-muted">
          {project.name}. {project.status}.
        </p>
        <h3 className="mt-3 text-[clamp(2.1rem,4vw,4rem)] leading-[1.03] font-semibold tracking-[-0.05em]">{project.title}</h3>
        <p className="mt-4 max-w-[34em] text-lg leading-relaxed text-muted">{project.lead}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={caseHash(project.id)} aria-haspopup="dialog" className={pillDark}>
            Leer el caso
          </a>
          {demo && (
            <ExternalLink href={demo.url} className={lineLink}>
              {demo.label}
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  )
}

function SideCase({ project, tint }: { project: Project; tint: string }) {
  const demo = demoOf(project)
  return (
    <article>
      <Picture project={project} tint={tint} sizes="(min-width: 48rem) 42vw, 135vw" />
      <p className="mt-6 text-[15px] font-semibold text-muted">
        {project.name}. {project.status}.
      </p>
      <h3 className="mt-2 text-[clamp(1.7rem,2.6vw,2.6rem)] leading-[1.1] font-semibold tracking-[-0.045em]">{project.title}</h3>
      <p className="mt-3 max-w-[36em] text-[17px] leading-relaxed text-muted">{project.lead}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
        <a href={caseHash(project.id)} aria-haspopup="dialog" className={lineLink}>
          Leer el caso
        </a>
        {demo && (
          <ExternalLink href={demo.url} className={lineLink}>
            {demo.label}
          </ExternalLink>
        )}
      </div>
    </article>
  )
}

type Filter = 'Todos' | 'Clientes' | ProjectCategory

const FILTERS: Filter[] = ['Todos', 'Clientes', 'Sistemas para negocios', 'IA y automatización', 'Apps y tiendas', 'Videos']

const matches = (project: Project, filter: Filter) =>
  filter === 'Todos' || (filter === 'Clientes' ? project.kind === 'cliente' : project.category === filter)

export function Projects() {
  const [filter, setFilter] = useState<Filter>('Todos')
  const [first, ...rest] = mainCaseIds.flatMap((id) => projects.find((project) => project.id === id) ?? [])
  const visible = projects.filter((project) => matches(project, filter))

  return (
    <section id="proyectos" tabIndex={-1} aria-labelledby="proyectos-titulo" className={`${wrap} ${sectionPad} outline-none`}>
      <h2 id="proyectos-titulo" className={sectionTitle}>
        Proyectos
      </h2>
      <p className="mt-4 max-w-[36em] text-lg leading-relaxed text-muted">
        Cada uno empezó con un problema concreto. Abrí el caso para ver qué se resolvió, qué podés probar y cómo se hizo.
      </p>

      <div className="mt-10 md:mt-14">{first && <MainCase project={first} />}</div>
      <div className="mt-14 grid gap-x-[5%] gap-y-12 md:mt-20 md:grid-cols-2">
        {rest.map((project, index) => (
          <SideCase key={project.id} project={project} tint={TINTS[index + 1] ?? TINTS[0]} />
        ))}
      </div>

      <div id="todos" className="mt-16 border-t border-hair pt-10 md:mt-24 md:pt-14">
        <h3 className="text-[clamp(1.7rem,2.6vw,2.4rem)] leading-tight font-semibold tracking-[-0.045em]">
          Los {projects.length} proyectos
        </h3>
        <p className="mt-2 text-muted">Primero los que hice para clientes.</p>
        <div role="group" aria-label="Filtrar proyectos" className="mt-5 flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === filter}
              onClick={() => setFilter(item)}
              className="min-h-11 rounded-full border border-[#8494ad] px-4 text-sm font-medium transition-colors duration-150 hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {item}
            </button>
          ))}
        </div>
        <p role="status" className="mt-4 text-sm text-muted">
          {visible.length === projects.length ? `Se ven los ${projects.length}.` : `Se ven ${visible.length} de ${projects.length}.`}
        </p>
        <ul className="mt-2 border-b border-hair">
          {visible.map((project) => (
            <li key={project.id} className="border-t border-hair">
              <a
                href={caseHash(project.id)}
                aria-haspopup="dialog"
                className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_1.15fr] md:items-baseline"
              >
                <span>
                  <span className="block text-xl leading-snug font-semibold tracking-[-0.03em] underline-offset-4 group-hover:text-azul group-hover:underline">
                    {project.title}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-muted">
                    {project.name}. {project.status}.
                  </span>
                </span>
                <span className="leading-relaxed text-muted">{project.summary}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
