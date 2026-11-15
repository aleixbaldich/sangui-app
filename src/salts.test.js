import assert from 'node:assert/strict'
import { test } from 'node:test'
import { avancaAigua, avancaCel, iniciaAigua, iniciaCel, METES_SALT, puntuacioSalt, saltaAigua } from './salts.js'
import { partidaNova, recuperaPartida, redueix } from './estat.js'

test('Sky Jump rebota a les plataformes només quan cau i la càmera no baixa', () => {
  const joc = iniciaCel('cel')
  joc.x = 180; joc.y = 60; joc.vy = -100
  for (let i = 0; i < 30; i++) avancaCel(joc, 0, 1 / 120)
  assert.ok(joc.vy > 0)
  const camera = joc.camera = 100
  avancaCel(joc, 0, 1 / 120)
  assert.ok(joc.camera >= camera)
  joc.x = -17
  avancaCel(joc, -1, 1 / 120)
  assert.ok(joc.x > 360)
})

test('Sky Jump permet arribar a la meta i detecta una caiguda', () => {
  const joc = iniciaCel('meta')
  let objectiu = 1
  for (let i = 0; i < 120 * 90 && !joc.resultat; i++) {
    const desti = joc.plataformes[objectiu]
    const centre = desti.x + desti.ample / 2
    const baixava = joc.vy < 0
    avancaCel(joc, Math.abs(joc.x - centre) < 4 ? 0 : Math.sign(centre - joc.x), 1 / 120)
    if (baixava && joc.vy > 0) objectiu = Math.min(joc.plataformes.find(p => p.y + 16 === joc.y).id + 1, joc.plataformes.length - 1)
  }
  assert.equal(joc.resultat, 'meta')
  assert.equal(puntuacioSalt(joc), METES_SALT.skyjump)
  const caiguda = iniciaCel('caiguda')
  caiguda.y = -40; caiguda.vy = -100
  avancaCel(caiguda, 0, 1 / 120)
  assert.equal(caiguda.resultat, 'caiguda')
})

test('Water Hop només accepta un salt cada vegada i arriba a la meta amb la ruta correcta', () => {
  const joc = iniciaAigua('aigua', () => .8)
  for (let i = 0; i < METES_SALT.waterhop; i++) {
    assert.ok(saltaAigua(joc, joc.nenufars[joc.pas + 1] - joc.carril))
    assert.equal(saltaAigua(joc, 0), false)
    for (let frame = 0; frame < 48; frame++) avancaAigua(joc, 1 / 120)
  }
  assert.equal(joc.resultat, 'meta')
  assert.equal(puntuacioSalt(joc), 24)
})

test('Water Hop falla si es tria aigua o si el nenúfar s’enfonsa', () => {
  const error = iniciaAigua('error', () => 0)
  saltaAigua(error, 1)
  for (let i = 0; i < 48; i++) avancaAigua(error, 1 / 120)
  assert.equal(error.resultat, 'aigua')
  assert.equal(error.pas, 0)
  const lent = iniciaAigua('lent')
  for (let i = 0; i < 400; i++) avancaAigua(lent, 1 / 120)
  assert.equal(lent.resultat, 'enfonsat')
})

test('els nous jocs cobren energia, guarden rècords i premien una sola vegada', () => {
  for (const joc of ['skyjump', 'waterhop']) {
    const nova = partidaNova()
    const iniciada = redueix(nova, { tipus: 'iniciaJoc', joc, id: joc })
    assert.equal(iniciada.energia, nova.energia - 10)
    assert.equal(redueix(iniciada, { tipus: 'iniciaJoc', joc, id: joc }).energia, iniciada.energia)
    assert.equal(redueix({ ...nova, energia: 9 }, { tipus: 'iniciaJoc', joc, id: 'poca-energia' }).energia, 9)
    const ordre = { tipus: 'resultatSalt', joc, id: joc, puntuacio: METES_SALT[joc] }
    const guanyada = redueix(iniciada, ordre)
    assert.equal(guanyada.gotes, nova.gotes + 20)
    assert.equal(guanyada.experiencia, 15)
    assert.equal(guanyada.records[joc], METES_SALT[joc])
    assert.equal(guanyada.jocs[joc], 1)
    assert.equal(redueix(guanyada, ordre), guanyada)
    assert.equal(redueix(nova, ordre), nova)
    assert.equal(redueix(iniciada, { ...ordre, puntuacio: METES_SALT[joc] + 1 }), iniciada)
    assert.equal(redueix({ ...nova, cura: { ...nova.cura, dormint: true } }, { tipus: 'iniciaJoc', joc, id: 'dorm' }).energia, nova.energia)
  }
})

test('una derrota guarda el rècord sense premi i els desats antics es conserven', () => {
  const antiga = { ...partidaNova(), gotes: 28, experiencia: 60, jocs: { cursa: 2, puzle: 1 } }
  delete antiga.records
  const recuperada = recuperaPartida({ getItem: () => JSON.stringify(antiga) })
  assert.equal(recuperada.gotes, 28)
  assert.equal(recuperada.jocs.skyjump, 0)
  assert.equal(recuperada.records.waterhop, 0)
  const iniciada = redueix(recuperada, { tipus: 'iniciaJoc', joc: 'skyjump', id: 'perduda' })
  const resultat = redueix(iniciada, { tipus: 'resultatSalt', joc: 'skyjump', id: 'perduda', puntuacio: 280 })
  assert.equal(resultat.gotes, 28)
  assert.equal(resultat.experiencia, 60)
  assert.equal(resultat.records.skyjump, 280)
})
