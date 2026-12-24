import type { ReactNode } from 'react'
import { Icon } from './Icon'

interface ExternalLinkProps {
  href: string
  className?: string
  children: ReactNode
  /** Sin la flechita, para listas largas de links. El aviso para lectores de pantalla queda igual. */
  plain?: boolean
}

/** Todo lo que sale de esta web se abre en otra pestaña, y se avisa también a quien usa lector de pantalla. */
export function ExternalLink({ href, className, children, plain }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {!plain && <Icon name="external" />}
      <span className="solo-lector"> (se abre en una pestaña nueva)</span>
    </a>
  )
}
