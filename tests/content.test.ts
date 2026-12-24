import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { entries } from '../src/data/bitacora.ts'
import { agents } from '../src/data/office.ts'
import { mainCaseIds, projects, siteConfig, tiktok } from '../src/data/portfolio.ts'
import { parseVideo } from '../src/lib/video.ts'

// Corren antes de cada publicación y avisan si algo de src/data quedó mal cargado.

const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/
const repeated = (values: string[]) => values.filter((value, index) => values.indexOf(value) !== index)

test('cada proyecto tiene un id distinto y sirve para armar su dirección', () => {
  const ids = projects.map((project) => project.id)
  assert.deepEqual(repeated(ids), [], 'Hay proyectos con el mismo id: cambiá uno')
  for (const id of ids) assert.match(id, ID, `«${id}»: el id va en minúsculas, con guiones y sin tildes`)
})

test('están los 12 proyectos y los de clientes salen primero', () => {
  assert.equal(projects.length, 12)
  const kinds = projects.map((project) => project.kind)
  const lastClient = kinds.lastIndexOf('cliente')
  assert.ok(kinds.slice(0, lastClient + 1).every((kind) => kind === 'cliente'), 'Hay un proyecto propio antes que uno de cliente')
})

test('los proyectos que se abren desde la portada, el CRM y TikTok existen', () => {
  for (const id of ['oficina-3d', 'crm', 'contenido-ia', ...mainCaseIds]) {
    assert.ok(projects.some((project) => project.id === id), `Falta «${id}»`)
  }
  assert.equal(mainCaseIds.length, 3)
  for (const id of mainCaseIds) {
    const project = projects.find((item) => item.id === id)
    assert.equal(project?.cover.type, 'image', `«${id}» va en grande y necesita imagen`)
  }
})

for (const project of projects) {
  test(`«${project.name}» tiene bien cargados los textos, el video, la imagen y los links`, () => {
    for (const key of ['title', 'name', 'status', 'lead', 'check', 'summary', 'problem'] as const) {
      assert.ok(project[key].trim(), `Falta «${key}»`)
    }
    assert.ok(project.solution.length > 0 && project.results.length > 0 && project.stack.length > 0)
    if (project.video) {
      assert.ok(parseVideo(project.video), 'Ese link de video no sirve. En TikTok, usá la dirección larga, con /video/')
      if (!project.video.startsWith('http')) assert.ok(existsSync(`public/${project.video}`), 'Falta el archivo del video')
    }
    if (project.cover.type === 'image') {
      assert.ok(existsSync(`public/${project.cover.src}`), 'Falta la imagen')
      if (mainCaseIds.includes(project.id)) {
        assert.ok(existsSync(`public/${project.cover.src.replace(/\.webp$/, '-720.webp')}`), 'Falta la versión liviana (-720) de la imagen')
      }
    }
    assert.ok(project.shownAt.length > 0 || project.notShownReason, 'Falta decir dónde se ve, o por qué no se puede ver')
    for (const { url } of [...project.links, ...project.shownAt, ...project.sources]) {
      assert.match(url, /^(https:\/\/|#[a-z-]+$)/, 'Los links empiezan con https://')
    }
    // «Cómo se hizo» es opcional, pero si está no puede traer renglones vacíos.
    for (const list of [project.making?.decided, project.making?.ai, project.making?.failed]) {
      for (const item of list ?? []) assert.ok(item.trim(), 'Hay un renglón vacío en «cómo se hizo»')
    }
  })
}

test('los seis agentes tienen puesto, tarea, ejemplo y mensaje', () => {
  assert.deepEqual(agents.map((agent) => agent.id).sort(), ['bruno', 'julia', 'lara', 'paz', 'tadeo', 'vera'])
  assert.deepEqual(repeated(agents.map((agent) => agent.task)), [], 'Dos agentes atienden la misma tarea')
  for (const agent of agents) {
    assert.match(agent.id, ID)
    for (const key of ['name', 'role', 'does', 'task', 'situation', 'proposal', 'decision', 'message'] as const) {
      assert.ok(agent[key].trim(), `A ${agent.name} le falta «${key}»`)
    }
    assert.ok(agent.x > 0 && agent.x < 100 && agent.y > 0 && agent.y < 100, `${agent.name} quedó fuera de la imagen`)
  }
})

test('cada mensaje para Instagram está listo para mandar', () => {
  for (const { name, message } of agents) {
    assert.ok(message.startsWith('Hola Gino'), `El de ${name} no saluda`)
    assert.ok(message.length >= 80 && message.length <= 280, `El de ${name} mide ${message.length} letras: tiene que ser corto`)
    assert.doesNotMatch(message, /[[\](){}…]|\.\.\./, `El de ${name} tiene un hueco para completar`)
    assert.doesNotMatch(message, /\n/, `El de ${name} tiene saltos de línea`)
  }
  assert.deepEqual(repeated(agents.map((agent) => agent.message)), [], 'Hay dos mensajes iguales')
})

test('ningún texto de los agentes trae teléfonos, correos ni links', () => {
  for (const agent of agents) {
    const text = Object.values(agent).join(' ')
    assert.doesNotMatch(text, /\d{6,}|@|https?:/, `Revisá los textos de ${agent.name}`)
  }
})

test('el contacto va al Instagram de Aparecé y los números de TikTok tienen fecha', () => {
  assert.equal(siteConfig.contactUrl, 'https://www.instagram.com/aparece.concordia/')
  assert.equal(siteConfig.email, '', 'No se publica un correo personal')
  assert.match(tiktok.measuredOn, /\d{4}/)
  assert.ok(tiktok.facts.length > 0)
})

test('las imágenes de la portada y del CRM existen en sus dos tamaños', () => {
  for (const file of ['oficina-noche', 'oficina-dia']) {
    for (const size of ['', '-960']) assert.ok(existsSync(`public/projects/${file}${size}.webp`), `Falta ${file}${size}.webp`)
  }
  for (const file of ['crm-inicio', 'crm-tablero']) {
    for (const size of ['', '-720']) assert.ok(existsSync(`public/projects/${file}${size}.webp`), `Falta ${file}${size}.webp`)
  }
  assert.ok(existsSync('public/laboratorio/filtro.py'), 'Falta el ejemplo del laboratorio')
  assert.ok(existsSync('public/og.jpg'), 'Falta la imagen para compartir')
})

test('las entradas de la bitácora, si hay, están completas', () => {
  assert.deepEqual(repeated(entries.map((entry) => entry.id)), [])
  for (const entry of entries) {
    assert.match(entry.id, ID)
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/, 'La fecha va como año-mes-día')
    assert.ok(!Number.isNaN(Date.parse(entry.date)), 'Esa fecha no existe')
    assert.ok(entry.title.trim() && entry.body.length > 0 && entry.body.every((line) => line.trim()))
    if (entry.link) assert.match(entry.link.url, /^https:\/\//)
  }
})
