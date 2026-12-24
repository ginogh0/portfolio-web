import { roadmap, roadmapIntro } from '../data/portfolio'

export function RoadmapSection() {
  return (
    <section id="recorrido" aria-labelledby="recorrido-titulo" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.4fr] md:py-28">
        <div>
          <h2 id="recorrido-titulo" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Recorrido
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">{roadmapIntro}</p>
        </div>
        <ol className="border-l border-line-strong">
          {roadmap.map((item) => (
            <li key={item.title} className="relative pb-10 pl-7 last:pb-0">
              <span className="absolute top-1.5 -left-[4.5px] size-2 rounded-full bg-celeste" aria-hidden="true" />
              <p className="font-mono text-sm text-celeste">{item.period}</p>
              <h3 className="mt-2 text-xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
