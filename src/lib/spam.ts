/**
 * El ejemplo del laboratorio: 100 mensajes inventados, 20 son spam y 15 de esos dicen «gratis».
 * El filtro bloquea todo lo que dice «gratis». Son las mismas cuentas que `public/laboratorio/filtro.py`.
 */
export const TOTAL = 100
export const SPAM = 20
export const SPAM_WITH_WORD = 15
export const MAX_LEGIT_WITH_WORD = TOTAL - SPAM

export interface FilterResult {
  /** Mensajes que el filtro bloquea. */
  blocked: number
  /** Bloqueados que de verdad eran spam. */
  hits: number
  /** Mensajes legítimos bloqueados por error. */
  falseAlarms: number
  /** Mensajes que pasan. */
  pass: number
  /** De lo que bloquea, qué parte era spam (de 0 a 1). */
  precision: number
  /** De todo el spam, qué parte detecta (de 0 a 1). */
  recall: number
}

export function measureFilter(legitWithWord: number): FilterResult {
  if (!Number.isInteger(legitWithWord) || legitWithWord < 0 || legitWithWord > MAX_LEGIT_WITH_WORD) {
    throw new RangeError(`Elegí un número entero entre 0 y ${MAX_LEGIT_WITH_WORD}.`)
  }
  const blocked = SPAM_WITH_WORD + legitWithWord
  return {
    blocked,
    hits: SPAM_WITH_WORD,
    falseAlarms: legitWithWord,
    pass: TOTAL - blocked,
    precision: SPAM_WITH_WORD / blocked,
    recall: SPAM_WITH_WORD / SPAM,
  }
}

/** «0.4286» pasa a «42,9 %», con coma y un decimal como mucho. */
export function formatPercent(value: number): string {
  const rounded = Math.round(value * 1000) / 10
  return `${String(rounded).replace('.', ',')} %`
}
