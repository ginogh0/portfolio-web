import { useEffect, useRef, type ReactNode } from 'react'
import type { Project, Reference } from '../data/portfolio'
import { VideoDemo } from './VideoDemo'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-lg font-medium tracking-tight">{title}</h3>
      <div className="mt-3 leading-relaxed text-muted">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-celeste">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function References({ items }: { items: Reference[] }) {
  return (
    <ul className="border-b border-line">
      {items.map((item) => (
        <li key={item.url} className="border-t border-line py-3">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="text-text underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-celeste"
          >
            {item.label}
          </a>
          <p className="mt-1 text-sm">{item.note}</p>
        </li>
      ))}
    </ul>
  )
}

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

/** Usa <dialog>: el navegador ya resuelve Escape, el foco y el bloqueo de lo que queda detrás. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onMouseDown={(event) => {
        // La barra de desplazamiento también es del <dialog>: solo cierra un clic fuera de su recuadro.
        const box = event.currentTarget.getBoundingClientRect()
        const outside =
          event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
        if (event.target !== event.currentTarget || !outside) return
        // Sin esto, el clic se lleva el foco y no vuelve al botón que abrió la ficha.
        event.preventDefault()
        close()
      }}
      aria-labelledby="caso-titulo"
      className="case-study m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overscroll-contain rounded-xl border border-line-strong bg-panel text-text"
    >
      <div>
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-panel px-5 py-4 md:px-8">
          <h2 id="caso-titulo" className="pt-1.5 text-xl font-semibold tracking-tight md:text-2xl">
            {project.title}
          </h2>
          <button
            type="button"
            onClick={close}
            className="shrink-0 rounded-md border border-line-strong px-4 py-2.5 text-sm transition-colors duration-150 hover:border-text"
          >
            Cerrar
          </button>
        </header>

        <div className="space-y-9 px-5 py-7 md:px-8 md:py-9">
          <VideoDemo video={project.video} title={project.title} cover={project.cover} />
          <Block title="El problema">
            <p>{project.problem}</p>
          </Block>
          <Block title="La solución">
            <List items={project.solution} />
          </Block>
          <Block title="Resultados">
            <List items={project.results} />
            {project.testimonial && (
              <figure className="mt-6 border-l-2 border-celeste pl-5">
                <blockquote className="text-lg leading-snug text-text">«{project.testimonial.quote}»</blockquote>
                <figcaption className="mt-2 text-sm">{project.testimonial.author}</figcaption>
              </figure>
            )}
          </Block>
          <Block title="Stack e IA">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-text">
                  {item}
                </li>
              ))}
            </ul>
          </Block>

          {(project.shownAt.length > 0 || project.notShownReason) && (
            <Block title="Dónde se ve">
              {project.shownAt.length > 0 ? <References items={project.shownAt} /> : <p>{project.notShownReason}</p>}
            </Block>
          )}
          {project.sources.length > 0 && (
            <Block title="Fuentes">
              <References items={project.sources} />
            </Block>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link, index) => (
              <a
                key={link.url}
                href={link.url}
                {...(link.url.startsWith('#') ? { onClick: close } : { target: '_blank', rel: 'noreferrer' })}
                className={`rounded-md px-5 py-3 text-sm font-medium transition-colors duration-150 ${
                  index === 0 ? 'bg-text text-ink hover:bg-celeste' : 'border border-line-strong hover:border-text'
                }`}
              >
                {link.label}
              </a>
            ))}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-line-strong px-5 py-3 text-sm font-medium transition-colors duration-150 hover:border-text"
              >
                Ver el código
              </a>
            ) : (
              <p className="text-sm text-muted">El código está en un repositorio privado.</p>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
