import { useEffect, useRef, type ReactNode } from 'react'
import { closeSheet } from '../lib/useSheetRoute'
import { Icon } from './Icon'

interface SheetProps {
  /** Cambia con cada ficha: sirve para volver arriba y poner el foco en «Cerrar». */
  sheetKey: string | null
  /** Renglón de arriba: de qué tipo de ficha se trata. */
  label: string
  children: ReactNode
}

/**
 * La ventana de las fichas. Es un <dialog> que queda siempre en la página: el navegador resuelve el foco,
 * lo que queda detrás y, al cerrar, devuelve el foco al link que la abrió.
 * Quién manda es la dirección: si hay ficha en el «#», se abre; si no, se cierra.
 */
export function Sheet({ sheetKey, label, children }: SheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (sheetKey === null) {
      if (dialog.open) dialog.close()
      return
    }
    if (!dialog.open) dialog.showModal()
    dialog.scrollTop = 0
    closeRef.current?.focus({ preventScroll: true })
  }, [sheetKey])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="ficha-titulo"
      className="sheet"
      onCancel={(event) => {
        // Escape: se cierra por la dirección, para que el historial no quede con la ficha colgada.
        event.preventDefault()
        closeSheet()
      }}
      onMouseDown={(event) => {
        // La barra de desplazamiento también es del <dialog>: solo cierra un clic fuera de su recuadro.
        if (event.target !== event.currentTarget) return
        const box = event.currentTarget.getBoundingClientRect()
        const outside =
          event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
        if (!outside) return
        // Sin esto, el clic se lleva el foco y no vuelve al link que abrió la ficha.
        event.preventDefault()
        closeSheet()
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-hair bg-white px-5 py-2.5 md:px-9">
        <p className="text-sm font-semibold text-muted">{label}</p>
        <button
          ref={closeRef}
          type="button"
          onClick={closeSheet}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-paper px-4 text-sm font-semibold transition-colors duration-150 hover:bg-hair"
        >
          Cerrar
          <Icon name="close" />
        </button>
      </div>
      <div className="px-5 pt-7 pb-10 md:px-9 md:pt-9 md:pb-12">{children}</div>
    </dialog>
  )
}
