import { useState } from 'react'
import { Icon } from './Icon'

interface CopyButtonProps {
  text: string
  label: string
  /** Lo que se avisa cuando salió bien, por ejemplo «Mensaje copiado». */
  done: string
  className: string
  /** Si el texto no está a la vista (un link), se muestra cuando el copiado falla, para copiarlo a mano. */
  revealOnFail?: boolean
}

/** Copia un texto y avisa el resultado, también a quien usa lector de pantalla. */
export function CopyButton({ text, label, done, className, revealOnFail = false }: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'done' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('done')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className={className}>
        {label}
        <Icon name={status === 'done' ? 'check' : 'copy'} />
      </button>
      <span role="status" className="text-sm font-medium text-muted">
        {status === 'done' && done}
        {status === 'failed' &&
          (revealOnFail ? (
            <>
              No se pudo copiar solo. Copialo a mano: <span className="font-normal break-all text-ink select-all">{text}</span>
            </>
          ) : (
            'No se pudo copiar solo: seleccioná el mensaje de arriba y copialo a mano.'
          ))}
      </span>
    </>
  )
}
