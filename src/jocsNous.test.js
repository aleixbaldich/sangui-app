import assert from 'node:assert/strict'
import { test } from 'node:test'
import { partidaNova, recuperaPartida, redueix } from './estat.js'
import { avancaMinijoc, IDS_JOCS_NOUS, iniciaMinijoc, jugaMinijoc, llargadaCodi, llumActiva, margeOrbita,
  objectesRebost, premiMinijoc, puntsConnectats, simbolCodi, tempsCaiguda, tempsSimbol, velocitatOrbita } from './jocsNous.js'

test('el rebost continua després de 16 provisions i acaba a la primera errada', () => {
  let estat = iniciaMinijoc('rebostexpress', 'prova', 75)
  for (let i = 0; i < 45; i++) {
    const carril = objectesRebost(estat).findIndex(objecte => objecte && objecte !== 'molles')
    estat = avancaMinijoc(jugaMinijoc(estat, carril), tempsCaiguda(estat.torn))
  }
  assert.equal(estat.punts, 45)
  assert.equal(estat.final, false)
  assert(tempsCaiguda(estat.torn) < tempsCaiguda(16))
  assert.equal(objectesRebost(estat).filter(objecte => objecte === 'molles').length, 2)
  const carril = objectesRebost(estat).indexOf('molles')
  estat = avancaMinijoc(jugaMinijoc(estat, carril), tempsCaiguda(estat.torn))
  assert.equal(estat.punts, 45)
  assert.equal(estat.final, true)
})

test('el codi només accepta respostes després de mostrar la seqüència i suma una ronda per encert complet', () => {
  let estat = iniciaMinijoc('codidellums', 'prova', 231)
  assert.equal(llumActiva(estat), simbolCodi(estat, 0))
  assert.equal(jugaMinijoc(estat, simbolCodi(estat, 0)), estat)
  const mostra = avancaMinijoc(estat, 10)
  assert.equal(llumActiva(mostra), null)
  assert.equal(jugaMinijoc(mostra, (simbolCodi(estat, 0) + 1) % 4).final, true)
  for (let llargada = 3; llargada < 18; llargada++) {
    assert.equal(llargadaCodi(estat), llargada)
    estat = avancaMinijoc(estat, llargada * tempsSimbol(estat) + .01)
    for (let i = 0; i < llargada; i++) estat = jugaMinijoc(estat, simbolCodi(estat, i))
  }
  assert.equal(estat.punts, 15)
  assert.equal(estat.final, false)
  assert(tempsSimbol(estat) < tempsSimbol(mostra))
})

function girsPerRuta(peces, index = 0, entrada = 8) {
  const mida = Math.sqrt(peces.length)
  const opcions = index === peces.length - 1 ? [[null, 2, 0]] : [
    ...(index % mida < mida - 1 ? [[index + 1, 2, 8]] : []), ...(index < peces.length - mida ? [[index + mida, 4, 1]] : []),
  ]
  let millor = null
  for (const [seguent, sortida, entradaSeguent] of opcions) {
    let peca = peces[index]
    for (let gir = 0; gir < 4; gir++, peca = ((peca << 1) | (peca >>> 3)) & 15) {
      if (peca !== (entrada | sortida)) continue
      const resta = seguent === null ? [] : girsPerRuta(peces, seguent, entradaSeguent)
      if (resta && (!millor || gir + resta.length < millor.length)) millor = [...Array(gir).fill(index), ...resta]
    }
  }
  return millor
}

test('el circuit creix i continua amb taulers resolubles dins el límit de moviments', () => {
  for (let llavor = 0; llavor < 32; llavor++) {
    let estat = iniciaMinijoc('circuitdellum', 'prova', llavor)
    for (let ronda = 0; ronda < 25; ronda++) {
      assert(!(puntsConnectats(estat.peces).has(estat.peces.length - 1) && (estat.peces.at(-1) & 2)))
      const girs = girsPerRuta(estat.peces)
      assert(girs && girs.length <= estat.moviments)
      for (const index of girs) estat = jugaMinijoc(estat, index)
      assert.equal(estat.punts, ronda + 1)
      estat = jugaMinijoc(estat, 'seguent')
    }
    assert.equal(estat.final, false)
    assert.equal(estat.mida, 6)
  }
  let estat = iniciaMinijoc('circuitdellum', 'sense girs', 0)
  estat = jugaMinijoc({ ...estat, moviments: 1 }, 8)
  assert.equal(estat.final, true)
  assert.equal(estat.punts, 0)
})

test('l’òrbita supera les 12 estrelles i acaba a la primera errada', () => {
  let estat = iniciaMinijoc('orbitaestellar', 'prova', 0)
  assert.equal(jugaMinijoc({ ...estat, angle: 359, objectiu: 1 }).punts, 1)
  for (let i = 0; i < 30; i++) estat = jugaMinijoc({ ...estat, angle: estat.objectiu })
  assert.equal(estat.punts, 30)
  assert.equal(estat.final, false)
  assert(margeOrbita(30) < margeOrbita(5) && velocitatOrbita(30) > velocitatOrbita(5))
  estat = jugaMinijoc({ ...estat, angle: (estat.objectiu + 180) % 360 })
  assert.equal(estat.final, true)
  assert.equal(avancaMinijoc(estat, .1), estat)
})

test('Plasma Puzzle encadena taulers de més cartes i acaba en girar una parella incorrecta', () => {
  let estat = iniciaMinijoc('puzle', 'prova', 9)
  let anterior = Infinity
  for (let ronda = 0; ronda < 12; ronda++) {
    assert(estat.temps < anterior)
    anterior = estat.temps
    assert.equal(jugaMinijoc(estat, 0), estat)
    estat = avancaMinijoc(estat, estat.temps)
    for (let valor = 0; valor < estat.cartes.length / 2; valor++) {
      estat = jugaMinijoc(estat, estat.cartes.indexOf(valor))
      estat = jugaMinijoc(estat, estat.cartes.lastIndexOf(valor))
    }
    assert.equal(estat.punts, ronda + 1)
    estat = jugaMinijoc(estat, 'seguent')
  }
  assert.equal(estat.cartes.length, 20)
  estat = avancaMinijoc(estat, estat.temps)
  estat = jugaMinijoc(jugaMinijoc(estat, 0), estat.cartes.findIndex(valor => valor !== estat.cartes[0]))
  assert.equal(estat.final, true)
  assert.equal(estat.punts, 12)
})

test('els minijocs gasten energia, desen el rècord i premien una sola vegada els intents del joc correcte', () => {
  for (const joc of IDS_JOCS_NOUS) {
    const base = partidaNova()
    const id = `${joc}:prova`
    const puntuacio = 175
    const ordre = { tipus: 'resultatMinijoc', joc, id, puntuacio }
    assert.equal(redueix(base, ordre), base)
    const inici = redueix(base, { tipus: 'iniciaJoc', joc, id, ara: base.cura.actualitzat })
    assert.equal(inici.energia, 90)
    assert.equal(redueix(inici, { ...ordre, puntuacio: -1 }), inici)
    assert.equal(redueix(inici, { ...ordre, joc: 'skyjump' }), inici)
    const final = redueix(inici, ordre)
    assert.equal(final.records[joc], puntuacio)
    assert.equal(final.gotes, base.gotes + premiMinijoc(joc, puntuacio).gotes)
    assert.equal(final.experiencia, premiMinijoc(joc, puntuacio).experiencia)
    assert.equal(redueix(final, ordre), final)
    const restaurada = recuperaPartida({ getItem: () => JSON.stringify(final) })
    assert.equal(restaurada.records[joc], puntuacio)
    assert.equal(restaurada.jocs[joc], 1)
  }
})
