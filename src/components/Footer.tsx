import { siteConfig, tiktok } from '../data/portfolio'
import { lineLink, pillCeleste, wrap } from '../lib/ui'
import { ExternalLink } from './ExternalLink'
import { Logo } from './Logo'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer id="contacto" tabIndex={-1} aria-labelledby="contacto-titulo" className="on-night bg-night text-white outline-none">
      <div className={`${wrap} pt-16 pb-8 md:pt-28`}>
        <h2 id="contacto-titulo" className="max-w-[12em] text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02] font-semibold tracking-[-0.05em]">
          ¿Qué tarea te lleva demasiado tiempo?
        </h2>
        <p className="mt-6 max-w-[30em] text-lg leading-relaxed text-mist">
          Contame cómo la resolvés hoy. Con un ejemplo inventado alcanza para empezar a pensarlo.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
          <ExternalLink href={siteConfig.contactUrl} className={pillCeleste}>
            Escribime por Instagram
          </ExternalLink>
          <ExternalLink href="https://aparecesistemas.com/" className={lineLink}>
            Visitar Aparecé
          </ExternalLink>
        </div>
        <div className="mt-16 flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-white/25 pt-5 text-[15px] md:mt-24">
          <p className="mr-auto flex min-h-11 w-full items-center gap-3 font-semibold sm:w-auto">
            <Logo className="size-7" />© {year} {siteConfig.name}
          </p>
          <ExternalLink href={siteConfig.githubUrl} plain className="flex min-h-11 items-center underline-offset-4 hover:underline">
            GitHub
          </ExternalLink>
          <ExternalLink href={tiktok.url} plain className="flex min-h-11 items-center underline-offset-4 hover:underline">
            TikTok
          </ExternalLink>
          <a href="#inicio" className="flex min-h-11 items-center underline-offset-4 hover:underline">
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  )
}
