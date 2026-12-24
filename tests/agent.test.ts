import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoContacts } from '../src/data/agentDemo.ts'
import { SITUATIONS, decide, type Contact, type Situation } from '../src/lib/agent.ts'

const contact = (id: string, situation: Situation): Contact => ({ id, name: id, interest: 'la página', situation })

test('elige primero a quien contestó', () => {
  const { chosen, message } = decide([contact('a', 'sin-respuesta'), contact('b', 'pidio-tiempo'), contact('c', 'contesto')])
  assert.equal(chosen?.id, 'c')
  assert.match(message, /Gracias por responder/)
})

test('con la misma prioridad respeta el orden', () => {
  assert.equal(decide([contact('a', 'contesto'), contact('b', 'contesto')]).chosen?.id, 'a')
})

test('nunca le escribe a quien pidió que no, ni a quien recibió un mensaje ayer', () => {
  const { chosen, message, reviews } = decide([contact('a', 'no-escribir'), contact('b', 'reciente')])
  assert.equal(chosen, null)
  assert.equal(message, '')
  assert.ok(reviews.every((review) => !review.canWrite))
})

test('cada situación a la que se puede escribir tiene mensaje', () => {
  for (const situation of Object.keys(SITUATIONS) as Situation[]) {
    const { chosen, message } = decide([contact('a', situation)])
    assert.equal(Boolean(chosen), message.length > 0, situation)
  }
})

test('la demo arranca con alguien para escribirle', () => {
  assert.ok(decide(demoContacts).chosen)
})
