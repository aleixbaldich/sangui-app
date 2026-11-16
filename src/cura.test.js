import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PECES } from './contingut.js'
import { estatNivell } from './nivells.js'
import { partidaNova, recuperaPartida, redueix } from './estat.js'

test('comprar la beguda costa sang i donar-la recupera energia sense alterar els altres indicadors', () => {
  const partida = { ...partidaNova(), energia: 20 }
  const ara = partida.cura.actualitzat
  const comprada = redueix(partida, { tipus: 'compraCura', id: 'energetica', ara })
  assert.equal(comprada.gotes, 45)
  assert.equal(comprada.energia, 20)
  assert.equal(comprada.rebost.energetica, 1)
  const consumida = redueix(comprada, { tipus: 'donaCura', id: 'energetica', ara })
  assert.equal(consumida.energia, 70)
  assert.equal(consumida.rebost.energetica, 0)
  assert.equal(consumida.aigua, partida.aigua)
  assert.equal(consumida.menjar, partida.menjar)
  assert.equal(consumida.experiencia, 0)
  assert.equal(redueix(consumida, { tipus: 'donaCura', id: 'energetica', ara }), consumida)
})

test('la beguda respecta el màxim, el descans, el saldo i el límit del rebost', () => {
  const partida = partidaNova()
  partida.rebost.energetica = 1
  const ara = partida.cura.actualitzat
  assert.equal(redueix(partida, { tipus: 'donaCura', id: 'energetica', ara }), partida)
  const gairebe = redueix({ ...partida, energia: 80 }, { tipus: 'donaCura', id: 'energetica', ara })
  assert.equal(gairebe.energia, 100)
  assert.equal(gairebe.rebost.energetica, 0)
  const dormint = { ...partida, energia: 20, cura: { ...partida.cura, dormint: true } }
  assert.equal(redueix(dormint, { tipus: 'donaCura', id: 'energetica', ara }), dormint)
  const pobra = { ...partida, gotes: 14 }
  assert.equal(redueix(pobra, { tipus: 'compraCura', id: 'energetica' }), pobra)
  const ple = { ...partida, rebost: { ...partida.rebost, energetica: 99 } }
  assert.equal(redueix(ple, { tipus: 'compraCura', id: 'energetica' }), ple)
})

test('els rebosts antics afegeixen la beguda buida i permeten comprar-la durant una actualització', () => {
  const antiga = partidaNova()
  delete antiga.rebost.energetica
  const recuperada = recuperaPartida({ getItem: () => JSON.stringify(antiga) })
  assert.equal(recuperada.rebost.energetica, 0)
  const comprada = redueix(antiga, { tipus: 'compraCura', id: 'energetica' })
  assert.equal(comprada.rebost.energetica, 1)
})

test('reiniciar elimina compres, quiz, nivells, rècords i preferències i deixa tots els indicadors al màxim', () => {
  const carregada = { ...partidaNova(), gotes: 5, energia: 0, aigua: 10, menjar: 20, nom: 'Prova', experiencia: 300,
    inventari: [...partidaNova().inventari, 'barretllana'], aspecte: { roba: 'dessuadora', cap: 'barretllana' },
    lliçons: { mites: { millor: 3, superada: true } }, donacio: true, vot: 'lia',
    records: { skyjump: 120, waterhop: 24 }, objectiusCompletats: ['resoldubtes'] }
  const reiniciada = redueix(carregada, { tipus: 'reinicia' })
  assert.deepEqual([reiniciada.aigua, reiniciada.menjar, reiniciada.energia], [100, 100, 100])
  assert.equal(estatNivell(reiniciada.experiencia).nivell, 1)
  assert.equal(reiniciada.gotes, 60)
  assert.deepEqual(reiniciada.inventari, PECES.filter(p => p.inicial).map(p => p.id))
  assert.deepEqual(reiniciada.aspecte, { roba: 'dessuadora' })
  assert.deepEqual(reiniciada.lliçons, {})
  assert.deepEqual(reiniciada.records, { skyjump: 0, waterhop: 0 })
  assert.ok(Object.values(reiniciada.rebost).every(n => n === 0))
  assert.ok(Object.values(reiniciada.jocs).every(n => n === 0))
  assert.equal(reiniciada.donacio, false)
  assert.equal(reiniciada.vot, null)
  assert.equal(reiniciada.nom, '')
  assert.deepEqual(reiniciada.objectiusCompletats, [])
})

test('l’energia baixa lentament estant despert a 5 per hora i mai baixa de 10', async () => {
  const { actualitzaCura, estatMascota, potJugar } = await import('./cura.js')
  const base = partidaNova()
  base.energia = 20
  const horaDespres = actualitzaCura(base, base.cura.actualitzat + 60 * 60_000)
  assert.equal(horaDespres.energia, 15)

  // Després de moltes hores mai baixa de 10
  const unDiaDespres = actualitzaCura(base, base.cura.actualitzat + 24 * 60 * 60_000)
  assert.equal(unDiaDespres.energia, 10)
  assert.equal(estatMascota(unDiaDespres), 'cansat')
  assert.equal(potJugar(unDiaDespres, 'cursa'), false)
})
