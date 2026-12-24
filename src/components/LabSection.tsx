import { useMemo, useState } from 'react'
import { publicUrl } from '../lib/assets'
import { formatPercent, MAX_LEGIT_WITH_WORD, measureFilter, SPAM, SPAM_WITH_WORD, TOTAL } from '../lib/spam'
import { lineLink, sectionPad, sectionTitle, wrap } from '../lib/ui'
import { Icon } from './Icon'

const START = 5

/** El simulador del laboratorio: mover un solo número y ver qué cambia y qué no. */
export function LabSection() {
  const [legit, setLegit] = useState(START)
  const result = measureFilter(legit)
  const precision = formatPercent(result.precision)

  // 100 puntos: aciertos, bloqueos por error y lo que pasa. Solo se rehacen cuando cambia el número.
  const dots = useMemo(
    () =>
      Array.from({ length: TOTAL }, (_, index) =>
        index < result.hits ? 'hit' : index < result.blocked ? 'miss' : 'pass',
      ),
    [result.hits, result.blocked],
  )

  return (
    <section id="laboratorio" tabIndex={-1} aria-labelledby="laboratorio-titulo" className="on-night bg-night text-white outline-none">
      <div className={`${wrap} ${sectionPad} grid gap-x-[8%] gap-y-10 md:grid-cols-2 md:items-start`}>
        <div>
          <h2 id="laboratorio-titulo" className={sectionTitle}>
            ¿«Gratis» significa spam?
          </h2>
          <p className="mt-6 max-w-[30em] text-lg leading-relaxed text-mist">
            De {TOTAL} mensajes inventados, {SPAM} son spam. De esos {SPAM}, hay {SPAM_WITH_WORD} que dicen «gratis». Si el
            filtro bloquea todo lo que dice «gratis», ¿cuántas veces acierta?
          </p>
          <p className="mt-4 max-w-[30em] text-lg leading-relaxed text-mist">
            Mové el control para sumar mensajes legítimos que usan la misma palabra. Mirá qué cambia y qué se mantiene.
          </p>
          <p className="mt-6 max-w-[30em] border-l-2 border-celeste pl-4 leading-relaxed">
            Ejercicio de estudio preparado con ayuda de IA. Lo uso para practicar cómo leer un dato.
          </p>
          <a href={publicUrl('laboratorio/filtro.py')} download className={`${lineLink} mt-4 text-celeste`}>
            Descargar el ejemplo en Python
            <Icon name="down" />
          </a>
        </div>

        <div className="rounded-3xl border border-white/20 bg-night-2 p-5 sm:p-8 md:p-10">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 leading-tight">
            <strong className="text-[clamp(2.75rem,9vw,5rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-celeste">
              {precision}
            </strong>
            <span className="max-w-[11em]">
              {result.hits} de {result.blocked} bloqueados son spam.
            </span>
          </p>
          <div aria-hidden="true" className="mt-6 grid grid-cols-[repeat(20,1fr)] gap-[clamp(3px,0.5vw,8px)]">
            {dots.map((kind, index) => (
              <i
                key={index}
                className={
                  kind === 'hit'
                    ? 'aspect-square rounded-full bg-celeste'
                    : kind === 'miss'
                      ? 'aspect-square rounded-[2px] bg-ember'
                      : 'aspect-square rounded-full bg-white/25'
                }
              />
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li className="flex items-center gap-2">
              <i aria-hidden="true" className="size-2.5 rounded-full bg-celeste" />
              <span>
                <b>{result.hits}</b> aciertos
              </span>
            </li>
            <li className="flex items-center gap-2">
              <i aria-hidden="true" className="size-2.5 rounded-[2px] bg-ember" />
              <span>
                <b>{result.falseAlarms}</b> bloqueos por error
              </span>
            </li>
            <li className="flex items-center gap-2">
              <i aria-hidden="true" className="size-2.5 rounded-full bg-white/25" />
              <span>
                <b>{result.pass}</b> pasan
              </span>
            </li>
          </ul>

          <label htmlFor="legitimos" className="mt-7 flex items-baseline justify-between gap-3 font-semibold">
            Mensajes legítimos que dicen «gratis»
            <output htmlFor="legitimos" className="text-celeste">
              {legit}
            </output>
          </label>
          <input
            id="legitimos"
            type="range"
            min={0}
            max={MAX_LEGIT_WITH_WORD}
            value={legit}
            onChange={(event) => setLegit(Number(event.target.value))}
            className="mt-1 h-11 w-full cursor-pointer accent-celeste"
          />
          <div className="mt-1 flex flex-wrap gap-2">
            {[
              { value: START, label: 'Volver al inicio' },
              { value: 15, label: 'Probar con 15' },
            ].map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setLegit(preset.value)}
                className="min-h-11 rounded-full border border-white/40 px-4 text-sm font-medium transition-colors duration-150 hover:bg-celeste hover:text-ink"
              >
                {preset.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-5 leading-relaxed text-mist">
            El filtro acierta en el {precision} de lo que bloquea. Siempre detecta {result.hits} de los {SPAM} mensajes de
            spam ({formatPercent(result.recall)}). Los otros {SPAM - result.hits} se le escapan.
          </p>
        </div>
      </div>
    </section>
  )
}
