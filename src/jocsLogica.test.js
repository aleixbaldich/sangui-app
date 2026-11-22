import assert from 'node:assert/strict'
import { test } from 'node:test'
import { iniciaMinijoc, jugaMinijoc } from './jocsNous.js'
import { caminsBase, conflictesSudoku, mosaicBase, resolSudoku, rutaConnectada, veinsGraella } from './jocsLogica.js'

test('els sudokus tenen una solució única i les pistes es mantenen fixes', () => {
  const taulers = new Set()
  for (let llavor = 0; llavor < 16; llavor++) {
    let estat = iniciaMinijoc('sudoku', 'prova', llavor)
    const { nombre, solucio } = resolSudoku(estat.pistes)
    assert.equal(nombre, 1)
    assert.equal(estat.pistes.length, 81)
    assert(estat.pistes.filter(Boolean).length >= 36)
    assert.equal(conflictesSudoku(solucio).size, 0)
    taulers.add(estat.pistes.join(''))
    const pista = estat.pistes.findIndex(Boolean)
    estat = jugaMinijoc(estat, { tipus: 'selecciona', index: pista })
    assert.equal(jugaMinijoc(estat, { tipus: 'escriu', valor: 0 }), estat)
    for (const [i, numero] of solucio.entries()) {
      if (estat.pistes[i]) continue
      estat = jugaMinijoc(estat, { tipus: 'selecciona', index: i })
      estat = jugaMinijoc(estat, { tipus: 'escriu', valor: numero })
    }
    assert.equal(estat.punts, 1)
    assert.equal(estat.final, true)
  }
  assert.equal(taulers.size, 16)
})

test('la cerca del sudoku diferencia una graella impossible d’una que té diverses solucions', () => {
  const buida = Array(81).fill(0)
  assert.equal(resolSudoku(buida).nombre, 2)
  buida[9] = buida[11] = 7
  assert.deepEqual(conflictesSudoku(buida), new Set([9, 11]))
  assert.deepEqual(resolSudoku(buida), { nombre: 0, solucio: null })
})

test('els camins generats ocupen tots els taulers sense creuar-se i es poden resoldre', () => {
  for (let llavor = 0; llavor < 16; llavor++) {
    let estat = iniciaMinijoc('caminsdecolors', 'prova', llavor)
    for (let ronda = 0; ronda < 3; ronda++) {
      const { mida, rutes } = caminsBase(llavor, ronda)
      assert.equal(estat.mida, 4 + ronda)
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
      estat = jugaMinijoc(estat, { tipus: 'seguent' })
    }
    assert.equal(estat.final, true)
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

test('els mosaics barrejats es poden ordenar en les tres rondes amb moviments vàlids', () => {
  for (let llavor = 0; llavor < 16; llavor++) {
    let estat = iniciaMinijoc('mosaiclliscant', 'prova', llavor)
    for (let ronda = 0; ronda < 3; ronda++) {
      const { peces, mida, solucio } = mosaicBase(llavor, ronda)
      assert.equal(estat.mida, mida)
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
    assert.equal(estat.final, true)
  }
})
