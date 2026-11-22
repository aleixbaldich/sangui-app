import assert from 'node:assert/strict'
import { test } from 'node:test'
import { partidaNova, recuperaPartida, redueix } from './estat.js'
import { avancaMinijoc, IDS_JOCS_NOUS, iniciaMinijoc, JOCS_NOUS, jugaMinijoc, llargadaCodi, llumActiva,
  objectesRebost, premiMinijoc, puntsConnectats, tempsCaiguda } from './jocsNous.js'

test('el rebost compta les provisions i acaba en perdre tres cors', () => {
  let estat = iniciaMinijoc('rebostexpress', 'prova', 75)
  for (let i = 0; i < 16; i++) {
    const carril = objectesRebost(estat).findIndex(objecte => objecte && objecte !== 'molles')
    estat = avancaMinijoc(jugaMinijoc(estat, carril), tempsCaiguda(estat.torn))
  }
  assert.equal(estat.punts, 16)
  assert.equal(estat.vides, 3)
  assert.equal(estat.final, true)

  estat = iniciaMinijoc('rebostexpress', 'errades', 75)
  for (let i = 0; i < 3; i++) {
    const carril = objectesRebost(estat).findIndex(objecte => !objecte || objecte === 'molles')
    estat = avancaMinijoc(jugaMinijoc(estat, carril), tempsCaiguda(estat.torn))
  }
  assert.equal(estat.punts, 0)
  assert.equal(estat.final, true)
})

test('el codi només accepta respostes després de mostrar la seqüència i suma una ronda per encert complet', () => {
  let estat = iniciaMinijoc('codidellums', 'prova', 231)
  assert.equal(llumActiva(estat), estat.codi[0])
  assert.equal(jugaMinijoc(estat, estat.codi[0]), estat)
  const mostra = avancaMinijoc(estat, 10)
  assert.equal(llumActiva(mostra), null)
  assert.equal(jugaMinijoc(mostra, (estat.codi[0] + 1) % 4).final, true)
  for (const llargada of [3, 4, 5, 6]) {
    assert.equal(llargadaCodi(estat), llargada)
    estat = avancaMinijoc(estat, 10)
    for (const simbol of estat.codi.slice(0, llargada)) estat = jugaMinijoc(estat, simbol)
  }
  assert.equal(estat.punts, 4)
  assert.equal(estat.final, true)
})

function girsPerRuta(peces, index = 0, entrada = 8) {
  const opcions = index === 15 ? [[null, 2, 0]] : [
    ...(index % 4 < 3 ? [[index + 1, 2, 8]] : []), ...(index < 12 ? [[index + 4, 4, 1]] : []),
  ]
  for (const [seguent, sortida, entradaSeguent] of opcions) {
    let peca = peces[index]
    for (let gir = 0; gir < 4; gir++, peca = ((peca << 1) | (peca >>> 3)) & 15) {
      if (peca !== (entrada | sortida)) continue
      const resta = seguent === null ? [] : girsPerRuta(peces, seguent, entradaSeguent)
      if (resta) return [...Array(gir).fill(index), ...resta]
    }
  }
  return null
}

test('els tres taulers del circuit comencen sense resoldre i tenen solució dins del límit de moviments', () => {
  for (let llavor = 0; llavor < 32; llavor++) {
    let estat = iniciaMinijoc('circuitdellum', 'prova', llavor)
    for (let ronda = 0; ronda < 3; ronda++) {
      assert(!(puntsConnectats(estat.peces).has(15) && (estat.peces[15] & 2)))
      const girs = girsPerRuta(estat.peces)
      assert(girs && girs.length <= estat.moviments)
      for (const index of girs) estat = jugaMinijoc(estat, index)
      assert.equal(estat.punts, ronda + 1)
      estat = jugaMinijoc(estat, 'seguent')
    }
    assert.equal(estat.final, true)
  }
  let estat = iniciaMinijoc('circuitdellum', 'sense girs', 0)
  estat = jugaMinijoc({ ...estat, moviments: 1 }, 8)
  assert.equal(estat.final, true)
  assert.equal(estat.punts, 0)
})

test('l’òrbita compta els encerts en travessar zero graus i acaba al tercer error', () => {
  let estat = iniciaMinijoc('orbitaestellar', 'prova', 0)
  assert.equal(jugaMinijoc({ ...estat, angle: 359, objectiu: 1 }).punts, 1)
  for (let i = 0; i < 3; i++) estat = jugaMinijoc({ ...estat, angle: (estat.objectiu + 180) % 360 })
  assert.equal(estat.vides, 0)
  assert.equal(estat.final, true)
  assert.equal(avancaMinijoc(estat, .1), estat)
})

test('els minijocs gasten energia, desen el rècord i premien una sola vegada els intents del joc correcte', () => {
  for (const joc of IDS_JOCS_NOUS) {
    const base = partidaNova()
    const id = `${joc}:prova`
    const puntuacio = JOCS_NOUS[joc].maxim
    const ordre = { tipus: 'resultatMinijoc', joc, id, puntuacio }
    assert.equal(redueix(base, ordre), base)
    const inici = redueix(base, { tipus: 'iniciaJoc', joc, id, ara: base.cura.actualitzat })
    assert.equal(inici.energia, 90)
    assert.equal(redueix(inici, { ...ordre, puntuacio: puntuacio + 1 }), inici)
    assert.equal(redueix(inici, { ...ordre, joc: 'puzle' }), inici)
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
