import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agents } from '../src/data/office.ts'
import { projects } from '../src/data/portfolio.ts'
import { agentHash, caseHash, isSheetHash, parseSheetRoute, readableLinkSelector } from '../src/lib/route.ts'

const known = { casos: projects.map((project) => project.id), puestos: agents.map((agent) => agent.id) }

test('cada proyecto y cada agente tiene una dirección que se vuelve a leer igual', () => {
  for (const { id } of projects) assert.deepEqual(parseSheetRoute(caseHash(id), known), { kind: 'caso', id })
  for (const { id } of agents) assert.deepEqual(parseSheetRoute(agentHash(id), known), { kind: 'puesto', id })
})

test('las direcciones de ejemplo de la guía funcionan', () => {
  assert.deepEqual(parseSheetRoute('#caso/dona', known), { kind: 'caso', id: 'dona' })
  assert.deepEqual(parseSheetRoute('#puesto/vera', known), { kind: 'puesto', id: 'vera' })
})

test('lo que no existe o viene mal escrito no abre nada', () => {
  for (const hash of ['', '#', '#proyectos', '#crm', '#caso/', '#caso/no-existe', '#puesto/dona', '#caso/vera', '#caso/dona/extra', '#CASO/dona', '#caso/Dona', '#caso/dona?x=1', '#caso/<script>', 'caso/dona']) {
    assert.equal(parseSheetRoute(hash, known), null, hash)
  }
})

test('un proyecto y un agente no comparten id', () => {
  assert.deepEqual(known.casos.filter((id) => known.puestos.includes(id)), [])
})

test('se reconoce un link a una ficha, exista o no', () => {
  assert.ok(isSheetHash('#caso/dona') && isSheetHash('#puesto/vera') && isSheetHash('#caso/no-existe'))
  assert.ok(!isSheetHash('#crm') && !isSheetHash('') && !isSheetHash('#casos'))
})

test('al cerrar una ficha, el foco vuelve a un link legible y no al de la imagen', () => {
  assert.equal(readableLinkSelector('#caso/dona'), 'a[href="#caso/dona"]:not([aria-hidden="true"])')
  assert.equal(readableLinkSelector('#caso/a"b'), 'a[href="#caso/a\\"b"]:not([aria-hidden="true"])')
})
