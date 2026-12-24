import { siteConfig, type SocialLink } from '../data/portfolio'
import { Logo } from './Logo'

const contacts: SocialLink[] = [
  { label: 'GitHub', handle: siteConfig.githubUrl.replace('https://', ''), url: siteConfig.githubUrl },
  ...(siteConfig.email ? [{ label: 'Correo', handle: siteConfig.email, url: `mailto:${siteConfig.email}` }] : []),
  ...siteConfig.socials,
]

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer id="contacto" aria-labelledby="contacto-titulo" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-10 md:pt-28">
        <h2 id="contacto-titulo" className="text-3xl font-semibold tracking-tight md:text-4xl">
          Contacto
        </h2>
        <ul className="mt-8">
          {contacts.map((contact) => (
            <li key={contact.url} className="border-t border-line last:border-b">
              <a
                href={contact.url}
                target={contact.url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 transition-colors duration-150 hover:text-celeste"
              >
                <span className="text-lg">{contact.label}</span>
                <span className="font-mono text-sm text-muted">{contact.handle}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 flex items-center gap-3 text-sm text-muted">
          <Logo className="size-5 text-text" />© {year} {siteConfig.name}
        </p>
      </div>
    </footer>
  )
}
