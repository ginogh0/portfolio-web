import type { Project, ProjectCover } from '../data/portfolio'
import { publicUrl } from '../lib/assets'
import { ImpactScene } from './ImpactScene'

const SIZES: Record<NonNullable<Project['featured']>, string> = {
  normal: '',
  wide: 'md:col-span-2',
  tall: 'md:row-span-2',
}

function Cover({ cover }: { cover: ProjectCover }) {
  if (cover.type === 'none') return null

  if (cover.type === 'impact') {
    return (
      <div className="min-h-80 flex-1 overflow-hidden border-b border-line">
        <ImpactScene viewBox="115 20 315 640" className="size-full" />
      </div>
    )
  }

  const image = (
    <img
      src={publicUrl(cover.src)}
      alt={cover.alt}
      width={cover.width}
      height={cover.height}
      fetchPriority="low"
      decoding="async"
      className={cover.fit === 'cover' ? 'size-full object-cover object-left-top' : 'h-28 w-auto object-contain md:h-32'}
    />
  )

  return cover.fit === 'cover' ? (
    <div className="h-56 overflow-hidden border-b border-line md:h-72">{image}</div>
  ) : (
    <div className="grid h-56 place-items-center border-b border-line md:h-72">{image}</div>
  )
}

interface ProjectCardProps {
  project: Project
  onOpen: (id: string) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition-colors duration-200 hover:border-line-strong ${SIZES[project.featured ?? 'normal']}`}
    >
      <Cover cover={project.cover} />
      <div className="p-6">
        <h3 className="text-xl font-medium tracking-tight">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpen(project.id)}
            className="text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-celeste"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 max-w-xl leading-relaxed text-muted">{project.summary}</p>
        {project.highlight && <p className="mt-5 font-mono text-sm text-celeste">{project.highlight}</p>}
      </div>
    </article>
  )
}
