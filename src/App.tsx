import { useEffect, useState } from 'react'
import { About } from './components/About'
import { AgentSheet } from './components/AgentSheet'
import { CaseSheet } from './components/CaseSheet'
import { CrmSection } from './components/CrmSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { LabSection } from './components/LabSection'
import { LogSection } from './components/LogSection'
import { Projects } from './components/Projects'
import { Sheet } from './components/Sheet'
import { TikTokSection } from './components/TikTokSection'
import { agents } from './data/office'
import { projects, siteConfig } from './data/portfolio'
import { parseSheetRoute, type SheetRoute } from './lib/route'
import { takeLeftToSection, useSheetHash } from './lib/useSheetRoute'

const KNOWN = { casos: projects.map((project) => project.id), puestos: agents.map((agent) => agent.id) }

/** Secciones a las que se puede llegar desde una ficha: al cerrarla, el foco va ahí. */
const SECTIONS = ['inicio', 'proyectos', 'crm', 'laboratorio', 'sobre-mi', 'bitacora', 'contacto']

export default function App() {
  const hash = useSheetHash()
  const route = parseSheetRoute(hash, KNOWN)
  const project = route?.kind === 'caso' ? projects.find((item) => item.id === route.id) : undefined
  const agent = route?.kind === 'puesto' ? agents.find((item) => item.id === route.id) : undefined

  // El último agente elegido queda iluminado en la escena, también después de cerrar su ficha.
  const [last, setLast] = useState<SheetRoute | null>(null)
  if (route && (route.kind !== last?.kind || route.id !== last.id)) setLast(route)
  const litAgentId = agent?.id ?? (last?.kind === 'puesto' ? last.id : null)

  // Al entrar con un link directo a una sección (por ejemplo …/#crm), la página se arma después de que
  // el navegador buscó ese lugar: hay que llevarlo una vez, cuando ya existe.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id && !id.includes('/')) document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [])

  useEffect(() => {
    const name = project?.name ?? (agent && `${agent.task}, con ${agent.name}`)
    document.title = name ? `${name} | ${siteConfig.name}` : siteConfig.seo.title
  }, [project, agent])

  // Solo cuando un link de la ficha lleva a una sección, el foco acompaña hasta ahí.
  // Al cerrar de cualquier otra forma, el navegador lo devuelve al link que abrió la ficha.
  useEffect(() => {
    if (route) return
    const id = takeLeftToSection()?.slice(1)
    if (id && SECTIONS.includes(id)) document.getElementById(id)?.focus({ preventScroll: true })
  }, [hash, route])

  return (
    <>
      <a
        href="#proyectos"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink shadow-lg focus:translate-y-0"
      >
        Saltar a los proyectos
      </a>
      <Hero litAgentId={litAgentId} />
      <main>
        <Projects />
        <TikTokSection />
        <CrmSection />
        <LabSection />
        <About />
        <LogSection />
      </main>
      <Footer />
      <Sheet
        sheetKey={route ? `${route.kind}/${route.id}` : null}
        label={agent ? 'Oficina 3D. Ejemplo escrito de antemano.' : project ? `${project.name}. ${project.status}.` : ''}
      >
        {/* Al cerrar, el contenido se va: así un video no sigue sonando con la ficha oculta.
            La `key` hace que cada ficha empiece de cero (por ejemplo, sin el aviso «copiado» de la anterior). */}
        {agent ? (
          <AgentSheet key={agent.id} agent={agent} />
        ) : project ? (
          <CaseSheet key={project.id} project={project} shareUrl={`${window.location.origin}${window.location.pathname}#caso/${project.id}`} />
        ) : null}
      </Sheet>
    </>
  )
}
