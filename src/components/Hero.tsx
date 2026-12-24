import { siteConfig, type Project } from '../data/portfolio'
import { ImpactScene } from './ImpactScene'

interface HeroProps {
  project: Project | undefined
  onOpenProject: (id: string) => void
}

export function Hero({ project, onOpenProject }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-6xl gap-x-10 gap-y-12 px-5 pt-10 pb-16 md:grid-cols-[1.15fr_1fr] md:items-center md:pt-6 md:pb-20">
      <div>
        <p className="inline-block rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
          {siteConfig.location}
        </p>
        <h1 className="mt-6 text-[clamp(3.5rem,11vw,7.5rem)] leading-[0.88] font-semibold tracking-[-0.055em]">
          {siteConfig.name}
        </h1>
        <p className="mt-8 max-w-lg text-xl leading-snug text-balance md:text-2xl">{siteConfig.headline}</p>
        <p className="mt-4 max-w-md leading-relaxed text-muted">{siteConfig.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href="#proyectos"
            className="rounded-md bg-text px-5 py-3 text-sm font-medium text-ink transition-colors duration-150 hover:bg-celeste"
          >
            Ver proyectos
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-line-strong px-5 py-3 text-sm font-medium transition-colors duration-150 hover:border-text"
          >
            Abrir GitHub
          </a>
        </div>
      </div>

      <figure>
        <ImpactScene animated viewBox="0 0 560 640" className="aspect-[7/8] w-full" />
        {project && (
          <figcaption className="mt-4 text-sm text-muted">
            Un asteroide sobre el Obelisco: la simulación que hice para TikTok.{' '}
            <button
              type="button"
              onClick={() => onOpenProject(project.id)}
              className="py-1 text-text underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:decoration-celeste"
            >
              Ver cómo la hice
            </button>
          </figcaption>
        )}
      </figure>
    </section>
  )
}
