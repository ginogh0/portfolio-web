import { useCallback, useState } from 'react'
import { CrmSection } from './components/CrmSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectCard } from './components/ProjectCard'
import { ProjectList } from './components/ProjectList'
import { ProjectModal } from './components/ProjectModal'
import { RoadmapSection } from './components/RoadmapSection'
import { StackSection } from './components/StackSection'
import { projects } from './data/portfolio'

export default function App() {
  const [openId, setOpenId] = useState<string | null>(null)
  const closeProject = useCallback(() => setOpenId(null), [])

  const openProject = projects.find((project) => project.id === openId)

  return (
    <>
      <a
        href="#contenido"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-text px-4 py-2 text-sm font-medium text-ink focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero onOpenProject={setOpenId} />
        <section id="proyectos" aria-labelledby="proyectos-titulo" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h2 id="proyectos-titulo" className="text-3xl font-semibold tracking-tight md:text-4xl">
            Proyectos
          </h2>
          <p className="mt-3 max-w-xl text-muted">Abrí cada uno para ver el problema, la solución y el resultado.</p>
          <div className="mt-10 grid grid-flow-dense gap-4 md:grid-cols-3">
            {projects
              .filter((project) => project.featured)
              .map((project) => (
                <ProjectCard key={project.id} project={project} onOpen={setOpenId} />
              ))}
          </div>
          <ProjectList projects={projects.filter((project) => !project.featured)} onOpen={setOpenId} />
        </section>
        <CrmSection onOpenProject={setOpenId} />
        <StackSection />
        <RoadmapSection />
      </main>
      <Footer />
      {openProject && <ProjectModal key={openProject.id} project={openProject} onClose={closeProject} />}
    </>
  )
}
