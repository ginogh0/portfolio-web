import { stack } from '../data/portfolio'

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 id="stack-titulo" className="text-3xl font-semibold tracking-tight md:text-4xl">
          Con qué trabajo
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
          {stack.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-medium tracking-tight">{category.title}</h3>
              <p className="mt-1 text-muted">{category.description}</p>
              <ul className="mt-5 font-mono text-sm">
                {category.items.map((item) => (
                  <li key={item} className="border-t border-line py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
