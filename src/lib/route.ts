/** Direcciones propias de las fichas: «#caso/dona» abre un proyecto y «#puesto/vera», un agente. */
export type SheetRoute = { kind: 'caso'; id: string } | { kind: 'puesto'; id: string }

export interface KnownIds {
  casos: readonly string[]
  puestos: readonly string[]
}

export const caseHash = (id: string): string => `#caso/${id}`
export const agentHash = (id: string): string => `#puesto/${id}`

/** Lee la parte de la dirección que va después del «#». Lo que no existe no abre nada. */
export function parseSheetRoute(hash: string, known: KnownIds): SheetRoute | null {
  const match = /^#(caso|puesto)\/([a-z0-9-]+)$/.exec(hash)
  if (!match) return null
  const [, kind, id] = match
  if (kind === 'caso') return known.casos.includes(id) ? { kind, id } : null
  return known.puestos.includes(id) ? { kind: 'puesto', id } : null
}

/** ¿Es un link a una ficha? Sirve para atajar el clic antes de que el navegador mueva la página. */
export const isSheetHash = (hash: string): boolean => /^#(caso|puesto)\//.test(hash)
