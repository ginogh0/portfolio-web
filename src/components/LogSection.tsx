import { entries } from '../data/bitacora'
import { lineLink, sectionPad, sectionTitle, wrap } from '../lib/ui'
import { ExternalLink } from './ExternalLink'

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`),
  )

/** La bitácora no aparece hasta que haya una entrada real en `src/data/bitacora.ts`. */
export function LogSection() {
  if (entries.length === 0) return null
  const sorted = entries.toSorted((a, b) => b.date.localeCompare(a.date))

  return (
    <section id="bitacora" tabIndex={-1} aria-labelledby="bitacora-titulo" className="border-t border-hair outline-none">
      <div className={`${wrap} ${sectionPad}`}>
        <h2 id="bitacora-titulo" className={sectionTitle}>
          Bitácora
        </h2>
        <p className="mt-4 max-w-[36em] text-lg leading-relaxed text-muted">Lo que voy probando, lo que falla y lo que aprendo.</p>
        <ol className="mt-10 border-b border-hair">
          {sorted.map((entry) => (
            <li key={entry.id} id={`nota-${entry.id}`} className="grid gap-x-10 gap-y-2 border-t border-hair py-7 md:grid-cols-[12rem_1fr]">
              <time dateTime={entry.date} className="font-medium text-muted">
                {formatDate(entry.date)}
              </time>
              <div>
                <h3 className="text-2xl leading-tight font-semibold tracking-[-0.035em]">{entry.title}</h3>
                {entry.body.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-[40em] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {entry.link && (
                  <ExternalLink href={entry.link.url} className={`${lineLink} mt-3 text-azul`}>
                    {entry.link.label}
                  </ExternalLink>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
