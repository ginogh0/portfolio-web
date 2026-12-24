/**
 * BITÁCORA: notas cortas de lo que fui probando y aprendiendo.
 *
 * Mientras la lista esté vacía, la sección «Bitácora» NO aparece en la web.
 * Solo se cargan entradas reales: cosas que pasaron y se pueden comprobar. Nada inventado.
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

export const entries: LogEntry[] = [
  {
    id: 'atras-sacaba-de-la-web',
    date: '2026-12-24',
    title: 'El botón Atrás te sacaba de la web',
    body: [
      'Al probar la versión anterior de este portafolio apareció un error: con la ficha de un proyecto abierta, el botón Atrás del navegador no cerraba la ficha, te sacaba de la web.',
      'La causa: la ficha se abría sin cambiar la dirección de la página, así que para el navegador no había ningún paso al que volver.',
      'Ahora cada ficha tiene su propia dirección, como …/#caso/dona. Atrás la cierra, recargar la deja abierta y el link se puede compartir. El arreglo se programó y se probó con ayuda de IA.',
    ],
  },
]
