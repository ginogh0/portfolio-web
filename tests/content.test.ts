import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { projects } from '../src/data/portfolio.ts'
import { parseVideo } from '../src/lib/video.ts'

// Corren antes de cada publicación y avisan si algo de portfolio.ts quedó mal cargado.

test('cada proyecto tiene un id distinto', () => {
  const ids = projects.map((project) => project.id)
  const repeated = ids.filter((id, index) => ids.indexOf(id) !== index)
  assert.deepEqual(repeated, [], 'Hay proyectos con el mismo id: cambiá uno')
})

test('los proyectos que se abren desde la portada y el CRM existen', () => {
  for (const id of ['oficina-3d', 'crm']) assert.ok(projects.some((project) => project.id === id), `Falta «${id}»`)
})

for (const project of projects) {
  test(`«${project.title}» tiene bien cargados el video, la imagen y los links`, () => {
    if (project.video) {
      assert.ok(parseVideo(project.video), 'Ese link de video no sirve. En TikTok, usá la dirección larga, con /video/')
      if (!project.video.startsWith('http')) assert.ok(existsSync(`public/${project.video}`), 'Falta el archivo del video')
    }
    if (project.cover.type === 'image') assert.ok(existsSync(`public/${project.cover.src}`), 'Falta la imagen')
    assert.ok(project.shownAt.length > 0 || project.notShownReason, 'Falta decir dónde se ve, o por qué no se puede ver')
    for (const { url } of [...project.links, ...project.shownAt, ...project.sources]) {
      assert.match(url, /^(https:\/\/|#)/, 'Los links empiezan con https://')
    }
  })
}
