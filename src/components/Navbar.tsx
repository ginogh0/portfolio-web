import { useEffect, useState } from 'react'
import { siteConfig } from '../data/portfolio'

const LINKS = [
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#agente', label: 'Agente' },
  { href: '#stack', label: 'Stack' },
  { href: '#recorrido', label: 'Recorrido' },
  { href: '#contacto', label: 'Contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled ? 'border-line bg-ink/75 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#" className="hidden font-medium tracking-tight sm:block">
          {siteConfig.name}
        </a>
        <ul className="flex w-full justify-between text-sm text-muted sm:w-auto sm:gap-7">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block py-3 transition-colors duration-150 hover:text-text">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
