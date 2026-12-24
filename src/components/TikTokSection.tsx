import { tiktok } from '../data/portfolio'
import { caseHash } from '../lib/route'
import { lineLink, pillCeleste, wrap } from '../lib/ui'
import { ExternalLink } from './ExternalLink'
import { ImpactScene } from './ImpactScene'

/** La cuenta de TikTok: va después de los trabajos para clientes, con la fecha de sus números. */
export function TikTokSection() {
  return (
    <section id="tiktok" aria-labelledby="tiktok-titulo" className={`${wrap} pb-16 md:pb-28`}>
      <div className="on-night grid overflow-hidden rounded-[1.75rem] bg-night text-white md:grid-cols-[1fr_1.25fr]">
        <div className="h-80 overflow-hidden md:h-auto md:min-h-[26rem]">
          <ImpactScene viewBox="60 20 420 620" className="size-full overflow-visible" />
        </div>
        <div className="px-6 py-9 md:px-12 md:py-14">
          <p className="text-[15px] font-semibold text-mist">Aparte de los sistemas: mi cuenta de TikTok</p>
          <h2 id="tiktok-titulo" className="mt-3 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.03] font-semibold tracking-[-0.05em]">
            ¿Qué pasaría si...?
          </h2>
          <p className="mt-4 max-w-[32em] text-lg leading-relaxed text-mist">
            Catástrofes y curiosidades en 3D: un asteroide sobre el Obelisco, el Sol convertido en agujero negro. Las
            escenas y la edición se generan con código y ayuda de la IA.
          </p>
          <ul className="mt-6 max-w-[32em] border-b border-white/20">
            {tiktok.facts.map((fact) => (
              <li key={fact} className="border-t border-white/20 py-2.5">
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-mist">Números tomados de TikTok el {tiktok.measuredOn}. No se actualizan solos.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={caseHash('contenido-ia')} aria-haspopup="dialog" className={pillCeleste}>
              Ver el video acá
            </a>
            <ExternalLink href={tiktok.url} className={lineLink}>
              Abrir {tiktok.handle}
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  )
}
