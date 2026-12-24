import { useState } from 'react'
import { siteConfig } from '../data/portfolio'
import { pillCeleste, pillDark } from '../lib/ui'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { Office } from './Office'

const LINKS = [
  { href: '#proyectos', label: 'Proyectos', always: true },
  { href: '#crm', label: 'CRM', always: false },
  { href: '#laboratorio', label: 'Laboratorio', always: false },
  { href: '#sobre-mi', label: 'Sobre mí', always: false },
]

/** La portada: el nombre sobre el cielo y, debajo, la oficina a todo el ancho. */
export function Hero({ litAgentId }: { litAgentId: string | null }) {
  const [day, setDay] = useState(false)

  return (
    <div id="inicio" tabIndex={-1} data-luz={day ? 'dia' : 'noche'} className="hero on-night outline-none">
      <div className="hero-sky" aria-hidden="true" />

      <header className="mx-auto flex w-full max-w-[90rem] items-center justify-between gap-3 px-5 pt-4 md:pt-6">
        <a href="#inicio" aria-label={`${siteConfig.name}, inicio`} className="flex min-h-11 shrink-0 items-center">
          <Logo className="size-8 md:size-10" />
        </a>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-4 text-sm font-medium sm:gap-7 md:gap-10 md:text-[15px]">
            {LINKS.map((link) => (
              <li key={link.href} className={link.always ? '' : 'hidden sm:block'}>
                <a href={link.href} className="flex min-h-11 items-center underline-offset-[6px] hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ExternalLink
          href={siteConfig.contactUrl}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-(--hero-line) px-4 text-sm font-semibold transition-colors duration-200 hover:bg-white hover:text-ink md:px-5 md:text-[15px]"
        >
          Hablemos
        </ExternalLink>
      </header>

      <div className="pointer-events-none relative z-10 mx-auto mt-9 w-[92%] text-center md:mt-[clamp(1.5rem,3vw,4.5rem)]">
        <p className="text-sm font-medium text-(--hero-soft) md:text-[15px]">{siteConfig.location}</p>
        <h1 className="hero-name mt-3 md:mt-4">
          {siteConfig.name}
          <span className="name-cursor" aria-hidden="true" />
        </h1>
        <p className="mx-auto mt-4 max-w-[21em] text-[17px] leading-snug text-balance text-(--hero-soft) md:max-w-[27em] md:text-[clamp(1.15rem,1.55vw,1.55rem)]">
          {siteConfig.headline}
        </p>
        <a href="#proyectos" className={`${day ? pillDark : pillCeleste} pointer-events-auto mx-auto mt-6`}>
          Ver proyectos
          <Icon name="down" />
        </a>
      </div>

      <Office day={day} onToggleDay={() => setDay((value) => !value)} litAgentId={litAgentId} />
    </div>
  )
}
