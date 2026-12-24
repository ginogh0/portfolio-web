import { useEffect, useSyncExternalStore } from 'react'
import { isSheetHash, readableLinkSelector } from './route'

/**
 * Las fichas viven en la dirección («#caso/dona»), así se pueden compartir y andan Atrás, Adelante y recargar.
 *
 * Al abrir una ficha desde la página se suma un paso al historial marcado con `sheet: true`.
 * Cerrar vuelve ese paso atrás. Si se entró directo por el link de una ficha no hay paso anterior
 * dentro del sitio: ahí cerrar solo limpia la dirección, para no sacar al visitante de la web.
 */

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  window.addEventListener('hashchange', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
    window.removeEventListener('hashchange', listener)
  }
}

const getHash = () => window.location.hash

interface SheetState {
  sheet?: boolean
}

const openedHere = () => (window.history.state as SheetState | null)?.sheet === true

/** Abre una ficha. Si ya hay una abierta, la reemplaza: así Atrás cierra todo de una vez. */
export function openSheet(hash: string) {
  if (hash === window.location.hash) return
  if (isSheetHash(window.location.hash)) window.history.replaceState(window.history.state, '', hash)
  else window.history.pushState({ sheet: true } satisfies SheetState, '', hash)
  notify()
}

/** Volver atrás tarda un instante: mientras tanto, un segundo pedido de cierre no tiene que retroceder otro paso. */
let closing = false

export function closeSheet() {
  if (closing || !isSheetHash(window.location.hash)) return
  if (openedHere()) {
    closing = true
    window.addEventListener('popstate', () => (closing = false), { once: true })
    // Por si el navegador no avisa (no debería pasar), el freno se suelta solo.
    window.setTimeout(() => (closing = false), 1000)
    window.history.back()
    return
  }
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
  notify()
}

let leftTo: string | null = null

/** Cierra la ficha y lleva a una sección de la página, sin dejar la ficha en el historial. */
export function leaveSheetTo(sectionHash: string) {
  leftTo = sectionHash
  window.location.replace(sectionHash)
}

/** Devuelve, una sola vez, la sección a la que se salió desde una ficha. */
export function takeLeftToSection(): string | null {
  const section = leftTo
  leftTo = null
  return section
}

/** Clic común, sin teclas: con Ctrl, Cmd o Shift el navegador abre otra pestaña y no hay que meterse. */
export const isPlainClick = (event: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey

export function useSheetHash(): string {
  const hash = useSyncExternalStore(subscribe, getHash, () => '')

  // Un solo lugar ataja los clics en links a fichas, estén donde estén en la página.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !isPlainClick(event)) return
      const link = (event.target as Element | null)?.closest?.('a[href]')
      if (!(link instanceof HTMLAnchorElement) || link.target === '_blank' || !isSheetHash(link.hash)) return
      if (link.origin + link.pathname !== window.location.origin + window.location.pathname) return
      event.preventDefault()
      // La ficha devuelve el foco al elemento que lo tenía al abrirse: si el clic fue en la imagen
      // (link oculto para lectores de pantalla), se pasa antes al link legible del mismo proyecto.
      const origin = link.getAttribute('aria-hidden') === 'true' ? document.querySelector<HTMLElement>(readableLinkSelector(link.hash)) : link
      origin?.focus({ preventScroll: true })
      openSheet(link.hash)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return hash
}
