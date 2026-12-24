/**
 * BITÁCORA: notas cortas de lo que fui probando y aprendiendo.
 *
 * Mientras la lista esté vacía, la sección «Bitácora» NO aparece en la web.
 * Solo se cargan entradas reales, escritas por Gino. Nada inventado.
 *
 * Para sumar una entrada:
 *   1. Copiá el ejemplo de abajo (lo que está entre las líneas de guiones), sin las dos barras «//» de cada renglón.
 *   2. Pegalo dentro de los corchetes de `entries`, arriba de todo si es la más nueva.
 *   3. Cambiá los textos. La fecha va como año-mes-día: '2027-01-15'.
 *   4. El `id` es único, en minúsculas y con guiones, sin espacios ni tildes.
 *   5. `link` es opcional: si no hay, borrá ese renglón.
 *   6. Guardá, corré `npm run build` (avisa si algo quedó mal) y recién después publicá.
 *
 * ------------------------------------------------------------
 *   {
 *     id: 'filtro-de-spam',
 *     date: '2027-01-15',
 *     title: 'Qué pregunta quise responder',
 *     body: [
 *       'Qué probé, en una o dos frases.',
 *       'Qué salió mal y cómo me di cuenta.',
 *       'Qué haría distinto la próxima vez.',
 *     ],
 *     link: { label: 'Ver el ejercicio', url: 'https://github.com/ginogh0/…' },
 *   },
 * ------------------------------------------------------------
 */

export interface LogEntry {
  /** Único, en minúsculas y con guiones. */
  id: string
  /** Año-mes-día, por ejemplo «2027-01-15». */
  date: string
  title: string
  /** Un párrafo por renglón. */
  body: string[]
  link?: { label: string; url: string }
}

export const entries: LogEntry[] = []
