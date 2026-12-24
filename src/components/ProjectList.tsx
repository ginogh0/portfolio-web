import type { Project, ProjectCategory } from '../data/portfolio'

const CATEGORIES: ProjectCategory[] = ['Sistemas para negocios', 'IA y automatización', 'Apps y tiendas']

export function ProjectList({ projects, onOpen }: { projects: Project[]; onOpen: (id: string) => void }) {
  return (
    <div className="mt-20 md:mt-24">
      <h3 className="text-2xl font-semibold tracking-tight">Más proyectos</h3>
      {CATEGORIES.map((category) => {
        const items = projects.filter((project) => project.category === category)
        if (items.length === 0) return null
        return (
          <div key={category} className="mt-8 grid gap-x-8 md:grid-cols-[14rem_1fr]">
            <h4 className="pb-3 text-muted md:pt-4">{category}</h4>
            <ul className="border-b border-line">
              {items.map((project) => (
                <li key={project.id} className="border-t border-line">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => onOpen(project.id)}
                    className="group w-full py-4 text-left"
                  >
                    <span className="block text-lg font-medium tracking-tight transition-colors duration-150 group-hover:text-celeste">
                      {project.title}
                    </span>
                    <span className="mt-1 block max-w-2xl leading-relaxed text-muted">{project.summary}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
