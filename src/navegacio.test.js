import assert from 'node:assert/strict'
import { test } from 'node:test'
import { direccioDelGest, salaVeina } from './navegacio.js'

test('la fila comença a Armari, passa per Casa i acaba a Social sense donar la volta', () => {
  assert.equal(salaVeina('armari', -1), undefined)
  assert.equal(salaVeina('armari', 1)?.id, 'botiga')
  assert.equal(salaVeina('botiga', -1)?.id, 'armari')
  assert.equal(salaVeina('botiga', 1)?.id, 'mercat')
  assert.equal(salaVeina('mercat', -1)?.id, 'botiga')
  assert.equal(salaVeina('mercat', 1)?.id, 'habitacio')
  assert.equal(salaVeina('habitacio', -1)?.id, 'mercat')
  assert.equal(salaVeina('habitacio', 1)?.id, 'jocs')
  assert.equal(salaVeina('jocs', 1)?.id, 'objectius')
  assert.equal(salaVeina('objectius', 1)?.id, 'social')
  assert.equal(salaVeina('social', 1), undefined)
  assert.equal(salaVeina('social', -1)?.id, 'objectius')
})

test('les activitats secundàries no canvien de sala lateralment', () => {
  for (const pagina of ['llico', 'apren', 'puzle', 'cursa', 'skyjump', 'waterhop', 'donacio', 'ajustos']) {
    assert.equal(salaVeina(pagina, -1), undefined)
    assert.equal(salaVeina(pagina, 1), undefined)
  }
})

const inici = { x: 200, y: 150, inici: 100 }
test('lliscar a esquerra avança i a dreta retrocedeix', () => {
  assert.equal(direccioDelGest(inici, { x: 80, y: 165, ara: 400 }), 1)
  assert.equal(direccioDelGest(inici, { x: 310, y: 140, ara: 450 }), -1)
})

test('els tocs curts, scrolls verticals, diagonals i arrossegaments lents no naveguen', () => {
  for (const final of [
    { x: 190, y: 151, ara: 200 },
    { x: 210, y: 400, ara: 450 },
    { x: 90, y: 240, ara: 450 },
    { x: 80, y: 150, ara: 1600 },
  ]) assert.equal(direccioDelGest(inici, final), 0)
})
