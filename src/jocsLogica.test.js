import assert from 'node:assert/strict'
import { test } from 'node:test'
import { avancaMinijoc, iniciaMinijoc, jugaMinijoc } from './jocsNous.js'
import { caminsBase, mosaicBase, resolSudoku, rutaConnectada, veinsGraella } from './jocsLogica.js'

function acabaSudoku(estat) {
  const { nombre, solucio } = resolSudoku(estat.pistes)
  assert.equal(nombre, 1)
  for (const [i, numero] of solucio.entries()) {
    if (estat.pistes[i]) continue
    estat = jugaMinijoc(estat, { tipus: 'selecciona', index: i })
    estat = jugaMinijoc(estat, { tipus: 'escriu', valor: numero })
  }
  return estat
}

test('els sudokus tenen una solució única i les pistes es mantenen fixes', () => {
  const taulers = new Set()
  for (let llavor = 0; llavor < 16; llavor++) {
    let estat = iniciaMinijoc('sudoku', 'prova', llavor)
    assert.equal(estat.pistes.length, 81)
    assert(estat.pistes.filter(Boolean).length >= 40)
    taulers.add(estat.pistes.join(''))
    const pista = estat.pistes.findIndex(Boolean)
    estat = jugaMinijoc(estat, { tipus: 'selecciona', index: pista })
    assert.equal(jugaMinijoc(estat, { tipus: 'escriu', valor: 0 }), estat)
    estat = acabaSudoku(estat)
    assert.equal(estat.punts, 1)
    assert.equal(estat.resolt, true)
    assert.equal(estat.final, false)
  }
  assert.equal(taulers.size, 16)
})

test('el sudoku continua amb menys pistes i acaba al primer número incorrecte', () => {
  let estat = iniciaMinijoc('sudoku', 'prova', 231)
  const pistesInicials = estat.pistes.filter(Boolean).length
  for (let ronda = 0; ronda < 12; ronda++) {
    estat = acabaSudoku(estat)
    assert.equal(estat.punts, ronda + 1)
    estat = jugaMinijoc(estat, { tipus: 'seguent' })
  }
  assert(estat.pistes.filter(Boolean).length < pistesInicials)
  assert.equal(estat.final, false)
  estat = jugaMinijoc(estat, { tipus: 'escriu', valor: estat.solucio[estat.seleccionada] % 9 + 1 })
  assert.equal(estat.final, true)
  assert.equal(estat.punts, 12)
})

test('la cerca del sudoku diferencia una graella impossible d’una que té diverses solucions', () => {
  const buida = Array(81).fill(0)
  assert.equal(resolSudoku(buida).nombre, 2)
  buida[9] = buida[11] = 7
  assert.deepEqual(resolSudoku(buida), { nombre: 0, solucio: null })
})

test('els camins generats ocupen tots els taulers sense creuar-se i es poden resoldre', () => {
  for (let llavor = 0; llavor < 16; llavor++) {
    let estat = iniciaMinijoc('caminsdecolors', 'prova', llavor)
    for (let ronda = 0; ronda < 14; ronda++) {
      const { mida, rutes } = caminsBase(llavor, ronda)
      assert.equal(estat.mida, 4 + Math.min(2, ronda))
      assert.equal(new Set(rutes.flat()).size, mida ** 2)
      for (const [i, ruta] of rutes.entries()) {
        assert(ruta.length >= 3)
        estat = jugaMinijoc(estat, { tipus: 'prem', index: ruta[0] })
        for (const [j, index] of ruta.slice(1).entries()) {
          assert(veinsGraella(ruta[j], mida).includes(index))
          estat = jugaMinijoc(estat, { tipus: 'arrossega', index })
        }
        assert(rutaConnectada(estat.rutes[i], estat.parelles[i]))
      }
      assert.equal(estat.punts, ronda + 1)
      assert.equal(estat.resolt, true)
      assert.equal(avancaMinijoc(estat, 300), estat)
      estat = jugaMinijoc(estat, { tipus: 'seguent' })
    }
    assert.equal(estat.final, false)
    assert.equal(estat.parelles.length, 7)
    const esgotat = avancaMinijoc(estat, estat.temps)
    assert.equal(esgotat.final, true)
    assert.equal(esgotat.punts, 14)
  }
})

test('als camins es pot arrossegar ràpid en línia recta, desfer passos i esborrar els traços', () => {
  let estat = { joc: 'caminsdecolors', mida: 4, parelles: [[0, 15], [5, 14]], rutes: [[], [5, 9, 13, 14]], activa: null, punts: 0 }
  const accio = (tipus, index) => { estat = jugaMinijoc(estat, { tipus, index }) }
  accio('prem', 0)
  accio('arrossega', 3)
  assert.deepEqual(estat.rutes, [[0, 1, 2, 3], [5, 9, 13, 14]])
  accio('arrossega', 1)
  accio('arrossega', 9)
  assert.deepEqual(estat.rutes, [[0, 1], [5, 9, 13, 14]])
  accio('prem', 4)
  assert.deepEqual(estat.rutes[0], [0, 1])
  accio('neteja')
  assert.deepEqual(estat.rutes, [[], []])
  assert.equal(estat.activa, null)
})

test('els mosaics creixen i es poden ordenar abans d’esgotar els moviments', () => {
  for (let llavor = 0; llavor < 16; llavor++) {
    let estat = iniciaMinijoc('mosaiclliscant', 'prova', llavor)
    for (let ronda = 0; ronda < 15; ronda++) {
      const { peces, mida, solucio } = mosaicBase(llavor, ronda)
      assert.equal(estat.mida, mida)
      assert(solucio.length <= estat.moviments)
      assert.equal(new Set(peces).size, mida ** 2)
      assert.equal(jugaMinijoc(estat, estat.buit), estat)
      for (const index of solucio) {
        assert(veinsGraella(estat.buit, mida).includes(index))
        estat = jugaMinijoc(estat, index)
        if (estat.resolt) break
      }
      assert.equal(estat.punts, ronda + 1)
      assert.equal(estat.buit, mida ** 2 - 1)
      estat = jugaMinijoc(estat, 'seguent')
    }
    assert.equal(estat.final, false)
    assert.equal(estat.mida, 5)
    const index = veinsGraella(estat.buit, estat.mida).find(i => i >= 0)
    const esgotat = jugaMinijoc({ ...estat, moviments: 1 }, index)
    assert.equal(esgotat.final, true)
  }
})
