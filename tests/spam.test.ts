import assert from 'node:assert/strict'
import { test } from 'node:test'
import { formatPercent, measureFilter } from '../src/lib/spam.ts'

// Los mismos casos que comprueba public/laboratorio/filtro.py.
test('las cuentas del simulador coinciden con el ejemplo en Python', () => {
  assert.deepEqual([measureFilter(5).precision, measureFilter(5).recall], [0.75, 0.75])
  assert.deepEqual([measureFilter(15).precision, measureFilter(15).recall], [0.5, 0.75])
  assert.deepEqual([measureFilter(0).precision, measureFilter(0).recall], [1, 0.75])
  assert.deepEqual([measureFilter(80).precision, measureFilter(80).recall], [15 / 95, 0.75])
})

test('los 100 mensajes siempre se reparten entre aciertos, errores y los que pasan', () => {
  for (let n = 0; n <= 80; n++) {
    const { hits, falseAlarms, pass, blocked } = measureFilter(n)
    assert.equal(hits + falseAlarms + pass, 100)
    assert.equal(blocked, hits + falseAlarms)
    assert.ok(pass >= 0)
  }
})

test('un número fuera de rango o con decimales no se acepta', () => {
  for (const value of [-1, 81, 2.5, Number.NaN, Infinity]) assert.throws(() => measureFilter(value), RangeError)
})

test('los porcentajes se escriben con coma y un decimal como mucho', () => {
  assert.equal(formatPercent(0.75), '75 %')
  assert.equal(formatPercent(1), '100 %')
  assert.equal(formatPercent(15 / 35), '42,9 %')
  assert.equal(formatPercent(15 / 95), '15,8 %')
})
