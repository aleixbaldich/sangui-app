import { barrejaAmbLlavor, triaAmbLlavor as tria } from './atzarJoc.js'

export const JOCS_LOGICA = {
  caminsdecolors: {
    nom: 'Camins de colors', unitat: 'taulers', singular: 'tauler', gotes: 8, xp: 5,
    instruccions: 'Connecta parelles iguals sense creuar els camins i omple el tauler abans que s’acabi el temps. Més endavant hi haurà més parelles i menys temps per casella.',
  },
  sudoku: {
    nom: 'Sudoku', unitat: 'sudokus', singular: 'sudoku', gotes: 25, xp: 20,
    instruccions: 'Omple la graella amb els números de l’1 al 9, un cop per fila, columna i quadrat. Cada ronda té menys pistes i un número incorrecte acaba la partida.',
  },
  mosaiclliscant: {
    nom: 'Mosaic lliscant', unitat: 'mosaics', singular: 'mosaic', gotes: 8, xp: 5,
    instruccions: 'Fes lliscar les peces fins a ordenar-les amb el buit a baix a la dreta. Els mosaics es fan més grans i tens menys marge de moviments.',
  },
}

export const MIDA_SUDOKU = 9
export const NUMEROS_SUDOKU = Array.from({ length: MIDA_SUDOKU }, (_, i) => i + 1)
const INDEX_SUDOKU = Array.from({ length: MIDA_SUDOKU ** 2 }, (_, i) => i)
const BITS_SUDOKU = (1 << MIDA_SUDOKU) - 1

export function veinsGraella(index, mida) {
  const columna = index % mida
  return [
    index >= mida ? index - mida : -1,
    columna < mida - 1 ? index + 1 : -1,
    index < mida * (mida - 1) ? index + mida : -1,
    columna > 0 ? index - 1 : -1,
  ]
}

const grupsDeCasella = INDEX_SUDOKU.map(index => {
  const fila = Math.floor(index / MIDA_SUDOKU)
  const columna = index % MIDA_SUDOKU
  return [fila, MIDA_SUDOKU + columna, 2 * MIDA_SUDOKU + Math.floor(fila / 3) * 3 + Math.floor(columna / 3)]
})

export function resolSudoku(tauler, limit = 2) {
  const caselles = [...tauler]
  const ocupats = Array(3 * MIDA_SUDOKU).fill(0)
  for (const [i, valor] of caselles.entries()) {
    if (!valor) continue
    const bit = 1 << (valor - 1)
    if (grupsDeCasella[i].some(grup => ocupats[grup] & bit)) return { nombre: 0, solucio: null }
    for (const grup of grupsDeCasella[i]) ocupats[grup] |= bit
  }
  let nombre = 0
  let solucio = null

  function cerca() {
    let seleccionada = -1, opcions = 0, minim = MIDA_SUDOKU + 1
    for (const i of INDEX_SUDOKU) {
      if (caselles[i]) continue
      const [fila, columna, caixa] = grupsDeCasella[i]
      const disponibles = BITS_SUDOKU & ~(ocupats[fila] | ocupats[columna] | ocupats[caixa])
      if (!disponibles) return
      let mida = 0
      for (let bits = disponibles; bits; bits &= bits - 1) mida++
      if (mida >= minim) continue
      seleccionada = i
      opcions = disponibles
      minim = mida
      if (mida === 1) break
    }
    if (seleccionada < 0) {
      nombre++
      solucio ??= [...caselles]
      return
    }
    const grups = grupsDeCasella[seleccionada]
    for (let bits = opcions; bits && nombre < limit; bits &= bits - 1) {
      const bit = bits & -bits
      caselles[seleccionada] = 32 - Math.clz32(bit)
      for (const grup of grups) ocupats[grup] |= bit
      cerca()
      for (const grup of grups) ocupats[grup] &= ~bit
      caselles[seleccionada] = 0
    }
  }

  cerca()
  return { nombre, solucio }
}

function taulerSudoku(llavor, ronda) {
  llavor += 367 * ronda
  const base = [0, 1, 2]
  const ordre = inici => barrejaAmbLlavor(base, llavor, inici).flatMap(grup =>
    barrejaAmbLlavor(base, llavor, inici + 4 + 4 * grup).map(i => 3 * grup + i))
  const files = ordre(0)
  const columnes = ordre(20)
  const numeros = barrejaAmbLlavor(NUMEROS_SUDOKU, llavor, 40)
  const solucio = files.flatMap(fila => columnes.map(columna => numeros[(fila * 3 + Math.floor(fila / 3) + columna) % MIDA_SUDOKU]))
  const pistes = [...solucio]
  let pendents = pistes.length - Math.max(24, 40 - ronda * 2)
  for (const i of barrejaAmbLlavor(INDEX_SUDOKU, llavor, 60)) {
    if (!pendents) break
    const numero = pistes[i]
    pistes[i] = 0
    if (resolSudoku(pistes).nombre === 1) pendents--
    else pistes[i] = numero
  }
  return { pistes, solucio, caselles: [...pistes], seleccionada: pistes.indexOf(0), resolt: false }
}

function jugaSudoku(estat, { tipus, index, valor }) {
  if (estat.resolt) return tipus === 'seguent' ? { ...estat, ...taulerSudoku(estat.llavor, estat.punts) } : estat
  if (tipus === 'selecciona') return INDEX_SUDOKU.includes(index) ? { ...estat, seleccionada: index } : estat
  if (tipus !== 'escriu' || estat.pistes[estat.seleccionada] || !Number.isInteger(valor) || valor < 0 || valor > MIDA_SUDOKU) return estat
  if (valor && valor !== estat.solucio[estat.seleccionada]) return { ...estat, final: true, motiuFinal: 'El número no encaixava amb la solució del sudoku.' }
  const caselles = [...estat.caselles]
  caselles[estat.seleccionada] = valor
  const resolt = caselles.every(Boolean)
  return { ...estat, caselles, resolt, punts: estat.punts + Number(resolt) }
}

function camiComplet(mida, llavor) {
  const total = mida ** 2
  const cami = [tria(llavor, 0, total)]
  const visitades = new Set(cami)
  const disponibles = i => veinsGraella(i, mida).filter(vei => vei >= 0 && !visitades.has(vei))
  let proves = 0
  function cerca() {
    if (cami.length === total) return true
    if (++proves > 1800) return false
    const candidats = barrejaAmbLlavor(disponibles(cami.at(-1)), llavor, proves * 4).sort((a, b) => disponibles(a).length - disponibles(b).length)
    for (const i of candidats) {
      cami.push(i)
      visitades.add(i)
      if (cerca()) return true
      visitades.delete(i)
      cami.pop()
    }
    return false
  }
  if (cerca()) return cami
  return Array.from({ length: total }, (_, i) => Math.floor(i / mida) % 2 ? i - (i % mida) + mida - 1 - (i % mida) : i)
}

export function caminsBase(llavor, ronda) {
  const mida = 4 + Math.min(2, ronda)
  const cami = camiComplet(mida, llavor + ronda * 71)
  const rutes = []
  let inici = 0
  for (let pendents = Math.min(7, 3 + ronda); pendents > 1; pendents--) {
    const restant = cami.length - inici
    const maxim = Math.min(restant - (pendents - 1) * 3, Math.ceil(restant / pendents) + 1)
    const possibles = Array.from({ length: maxim - 2 }, (_, i) => i + 3)
    const menysDirectes = possibles.filter(midaCami => !veinsGraella(cami[inici], mida).includes(cami[inici + midaCami - 1]))
    const opcions = menysDirectes.length ? menysDirectes : possibles
    const final = inici + opcions[tria(llavor, 200 + ronda * 10 + pendents, opcions.length)]
    rutes.push(cami.slice(inici, final))
    inici = final
  }
  rutes.push(cami.slice(inici))
  return { mida, rutes }
}

function taulerCamins(llavor, ronda) {
  const { mida, rutes } = caminsBase(llavor, ronda)
  const parelles = rutes.map(ruta => [ruta[0], ruta.at(-1)])
  const temps = Math.ceil(mida ** 2 * (1.5 + 1.4 / (1 + ronda / 5)))
  return { mida, parelles, rutes: parelles.map(() => []), activa: null, resolt: false, temps }
}

export function rutaConnectada(ruta, parella) {
  return ruta.length > 1 && parella.includes(ruta.at(-1))
}

function desaRuta(estat, grup, ruta) {
  const rutes = [...estat.rutes]
  rutes[grup] = ruta
  const connectada = rutaConnectada(ruta, estat.parelles[grup])
  const resolt = connectada && rutes.reduce((total, cami) => total + cami.length, 0) === estat.mida ** 2
    && rutes.every((cami, i) => rutaConnectada(cami, estat.parelles[i]))
  const punts = estat.punts + Number(resolt)
  return { ...estat, rutes, activa: connectada ? null : grup, resolt, punts }
}

function dibuixaCasella(estat, index, prem) {
  const extrem = estat.parelles.findIndex(parella => parella.includes(index))
  const propietari = estat.rutes.findIndex(ruta => ruta.includes(index))
  const { activa } = estat
  const activaRuta = estat.rutes[activa]
  if (activaRuta && veinsGraella(activaRuta.at(-1), estat.mida).includes(index)) {
    const pasAnterior = activaRuta.indexOf(index)
    if (pasAnterior >= 0) return desaRuta(estat, activa, activaRuta.slice(0, pasAnterior + 1))
    if (propietari < 0 && (extrem < 0 || extrem === activa)) return desaRuta(estat, activa, [...activaRuta, index])
  }
  if (!prem) return estat
  if (extrem >= 0) return desaRuta(estat, extrem, [index])
  if (propietari >= 0) return desaRuta(estat, propietari, estat.rutes[propietari].slice(0, estat.rutes[propietari].indexOf(index) + 1))
  return estat
}

function jugaCamins(estat, { tipus, index }) {
  if (tipus === 'seguent' && estat.resolt) return { ...estat, ...taulerCamins(estat.llavor, estat.punts) }
  if (tipus === 'neteja' && !estat.resolt) return { ...estat, activa: null, rutes: estat.parelles.map(() => []) }
  if (estat.resolt || !['prem', 'arrossega'].includes(tipus) || !Number.isInteger(index) || index < 0 || index >= estat.mida ** 2) return estat
  const origen = estat.rutes[estat.activa]?.at(-1)
  if (tipus === 'prem' || origen === undefined || origen === index) return dibuixaCasella(estat, index, tipus === 'prem')
  const salt = Math.floor(origen / estat.mida) === Math.floor(index / estat.mida) ? 1 : origen % estat.mida === index % estat.mida ? estat.mida : 0
  if (!salt) return estat
  const direccio = Math.sign(index - origen) * salt
  let resultat = estat
  for (let i = origen + direccio; ; i += direccio) {
    const seguent = dibuixaCasella(resultat, i, false)
    if (seguent === resultat) return resultat
    resultat = seguent
    if (i === index || resultat.activa === null) return resultat
  }
}

function mosaicOrdenat(peces) {
  return peces.every((peça, i) => peça === (i + 1) % peces.length)
}

export function mosaicBase(llavor, ronda) {
  const mida = ronda < 2 ? 3 : ronda < 7 ? 4 : 5
  const peces = Array.from({ length: mida ** 2 }, (_, i) => (i + 1) % mida ** 2)
  let buit = peces.length - 1, anterior = -1
  const girs = []
  const mou = index => {
    girs.push(buit)
    ;[peces[index], peces[buit]] = [0, peces[index]]
    anterior = buit
    buit = index
  }
  const movimentsBarreja = Math.min(90, 12 + 5 * ronda + 3 * (mida - 3))
  for (let pas = 0; pas < movimentsBarreja; pas++) {
    const opcions = veinsGraella(buit, mida).filter(i => i >= 0 && i !== anterior)
    mou(opcions[tria(llavor, ronda * 128 + pas, opcions.length)])
  }
  if (mosaicOrdenat(peces)) mou(veinsGraella(buit, mida).find(i => i >= 0))
  return { mida, peces, buit, solucio: girs.reverse() }
}

function taulerMosaic(llavor, ronda) {
  const { mida, peces, buit, solucio } = mosaicBase(llavor, ronda)
  return { mida, peces, buit, moviments: solucio.length + Math.max(2, 12 - Math.floor(ronda * .75)), resolt: false }
}

function jugaMosaic(estat, index) {
  if (index === 'seguent' && estat.resolt) return { ...estat, ...taulerMosaic(estat.llavor, estat.punts) }
  if (estat.resolt || !Number.isInteger(index) || index < 0 || !veinsGraella(estat.buit, estat.mida).includes(index)) return estat
  const peces = [...estat.peces]
  ;[peces[index], peces[estat.buit]] = [0, peces[index]]
  const resolt = mosaicOrdenat(peces)
  const punts = estat.punts + Number(resolt)
  const moviments = estat.moviments - 1
  const final = !resolt && !moviments
  return { ...estat, peces, buit: index, moviments, resolt, punts, final, motiuFinal: final ? 'T’has quedat sense moviments.' : undefined }
}

export function iniciaJocLogic(estat) {
  switch (estat.joc) {
    case 'sudoku': return { ...estat, ...taulerSudoku(estat.llavor, 0) }
    case 'caminsdecolors': return { ...estat, ...taulerCamins(estat.llavor, 0) }
    case 'mosaiclliscant': return { ...estat, ...taulerMosaic(estat.llavor, 0) }
  }
}

export function avancaJocLogic(estat, dt) {
  if (estat.joc !== 'caminsdecolors' || estat.resolt) return estat
  const temps = Math.max(0, estat.temps - dt)
  return temps ? { ...estat, temps } : { ...estat, temps, final: true, motiuFinal: 'S’ha acabat el temps per completar el tauler.' }
}

export function jugaJocLogic(estat, boto) {
  switch (estat.joc) {
    case 'sudoku': return jugaSudoku(estat, boto)
    case 'caminsdecolors': return jugaCamins(estat, boto)
    case 'mosaiclliscant': return jugaMosaic(estat, boto)
  }
}
