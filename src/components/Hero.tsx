import { siteConfig } from '../data/portfolio'
import { Office } from './Office'

export function Hero({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  return (
    <section className="pt-10 pb-16 md:pt-14 md:pb-20">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-7 px-5 pb-10 md:grid-cols-[1.25fr_1fr] md:items-end md:pb-12">
        <div>
          <p className="text-muted">{siteConfig.location}</p>
          <h1 className="mt-3 text-[clamp(3.5rem,10vw,7rem)] leading-[0.88] font-semibold tracking-[-0.055em]">
            {siteConfig.name}
          </h1>
        </div>
        <div>
          <p className="max-w-lg text-xl leading-snug text-balance md:text-2xl">{siteConfig.headline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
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
      </div>
      <Office onOpenProject={onOpenProject} />
    </section>
  )
}
