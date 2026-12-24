import { about, siteConfig, stack } from '../data/portfolio'
import { lineLink, sectionPad, sectionTitle, wrap } from '../lib/ui'
import { ExternalLink } from './ExternalLink'

export function About() {
  return (
    <section id="sobre-mi" tabIndex={-1} aria-labelledby="sobre-mi-titulo" className={`${wrap} ${sectionPad} outline-none`}>
      <div className="grid gap-x-[8%] gap-y-6 md:grid-cols-[0.8fr_1.2fr]">
        <h2 id="sobre-mi-titulo" className={sectionTitle}>
          Sobre mí
        </h2>
        <div>
          <p className="text-[clamp(1.6rem,3vw,2.9rem)] leading-[1.12] font-semibold tracking-[-0.045em] text-balance">
            {about.opening}
          </p>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[38em] text-lg leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
          <ExternalLink href={siteConfig.githubUrl} className={`${lineLink} mt-5 text-azul`}>
            Mi perfil de GitHub
          </ExternalLink>
        </div>
      </div>

      <div className="mt-14 border-t border-hair pt-9 md:mt-20">
        <h3 className="text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-semibold tracking-[-0.04em]">Con qué trabajo</h3>
        <div className="mt-7 grid gap-x-10 gap-y-9 md:grid-cols-3">
          {stack.map((category) => (
            <div key={category.title}>
              <h4 className="text-lg font-semibold tracking-[-0.02em]">{category.title}</h4>
              <p className="mt-1 text-muted">{category.description}</p>
              <ul className="mt-4 border-b border-hair">
                {category.items.map((item) => (
                  <li key={item} className="border-t border-hair py-2.5">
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
