import { triaAmbLlavor as tria } from './atzarJoc.js'
import { iniciaJocLogic, JOCS_LOGICA, jugaJocLogic } from './jocsLogica.js'

export const JOCS_NOUS = {
  rebostexpress: {
    nom: 'Rebost exprés', unitat: 'provisions', maxim: 16, gotes: 2, xp: 1,
    instruccions: 'Toca un carril per recollir les provisions que cauen i esquiva els ressorts. Recull-ne 16 abans de perdre els tres cors.',
  },
  codidellums: {
    nom: 'Codi de llums', unitat: 'seqüències', maxim: 4, gotes: 5, xp: 4,
    instruccions: 'Fixa’t en l’ordre en què s’il·luminen els símbols i toca’ls en el mateix ordre. A cada ronda s’hi afegeix un símbol.',
  },
  circuitdellum: {
    nom: 'Circuit de llum', unitat: 'circuits', maxim: 3, gotes: 7, xp: 5,
    instruccions: 'Gira les peces per connectar el llamp amb l’estrella. Les peces connectades al llamp s’il·luminen. Completa tres taulers.',
  },
  orbitaestellar: {
    nom: 'Òrbita estel·lar', unitat: 'estrelles', maxim: 12, gotes: 2, xp: 1,
    instruccions: 'Atrapa l’estrella quan passi per la zona daurada. A cada encert girarà més de pressa. Pots fallar tres vegades.',
  },
  ...JOCS_LOGICA,
}

export const IDS_JOCS_NOUS = Object.keys(JOCS_NOUS)
export const SIMBOLS_LLUM = ['cor', 'estrella', 'aigua', 'energia']
export const MIDA_CIRCUIT = 4
export const COSTATS = ['dalt', 'dreta', 'baix', 'esquerra']
const DARRERA_PECA = MIDA_CIRCUIT ** 2 - 1
const TEMPS_SIMBOL = 0.8

export function premiMinijoc(joc, punts) {
  const { gotes, xp } = JOCS_NOUS[joc]
  return { gotes: Math.min(25, punts * gotes), experiencia: punts * xp }
}

export const tempsCaiguda = torn => Math.max(.67, 1.38 - torn * .043)

export function objectesRebost({ llavor, torn }) {
  const carril = tria(llavor, torn * 3, 3)
  const objecte = ['ampolla', 'menjar', 'entrepa'][tria(llavor, torn * 3 + 1, 3)]
  const entrebanc = torn >= 2 ? (carril + 1 + tria(llavor, torn * 3 + 2, 2)) % 3 : -1
  return Array.from({ length: 3 }, (_, i) => i === carril ? objecte : i === entrebanc ? 'molles' : null)
}

function avancarRebost(estat, dt) {
  const temps = estat.temps + dt
  if (temps < tempsCaiguda(estat.torn)) return { ...estat, temps }
  const objecte = objectesRebost(estat)[estat.carril]
  const encert = Boolean(objecte && objecte !== 'molles')
  const punts = estat.punts + Number(encert)
  const vides = estat.vides - Number(!encert)
  return { ...estat, temps: 0, torn: estat.torn + 1, punts, vides, final: punts === JOCS_NOUS.rebostexpress.maxim || vides === 0 }
}

export const llargadaCodi = estat => 3 + estat.punts

export function llumActiva(estat) {
  if (estat.fase !== 'mostra' || estat.temps % TEMPS_SIMBOL >= .55) return null
  return estat.codi[Math.floor(estat.temps / TEMPS_SIMBOL)] ?? null
}

function avancarCodi(estat, dt) {
  const temps = estat.temps + dt
  return temps < TEMPS_SIMBOL * llargadaCodi(estat) ? { ...estat, temps } : { ...estat, temps: 0, fase: 'resposta' }
}

function respondreCodi(estat, simbol) {
  if (estat.fase !== 'resposta') return estat
  if (simbol !== estat.codi[estat.respostes]) return { ...estat, final: true }
  if (estat.respostes + 1 < llargadaCodi(estat)) return { ...estat, respostes: estat.respostes + 1 }
  const punts = estat.punts + 1
  return { ...estat, punts, temps: 0, respostes: 0, fase: 'mostra', final: punts === JOCS_NOUS.codidellums.maxim }
}

function girarPeca(peca) {
  return ((peca << 1) | (peca >>> 3)) & 15
}

export function puntsConnectats(peces) {
  if (!(peces[0] & 8)) return new Set()
  const visitades = new Set([0])
  for (const i of visitades) {
    const veins = [i - MIDA_CIRCUIT, i % MIDA_CIRCUIT < MIDA_CIRCUIT - 1 ? i + 1 : -1,
      i + MIDA_CIRCUIT, i % MIDA_CIRCUIT > 0 ? i - 1 : -1]
    for (const [costat, vei] of veins.entries()) {
      if ((peces[i] & (1 << costat)) && (peces[vei] & (1 << ((costat + 2) % 4)))) visitades.add(vei)
    }
  }
  return visitades
}

function circuitTancat(peces) {
  return Boolean((peces[DARRERA_PECA] & 2) && puntsConnectats(peces).has(DARRERA_PECA))
}

function taulerCircuit(llavor, ronda) {
  const inici = ronda * 64
  const ruta = Array(DARRERA_PECA + 1).fill(0)
  ruta[0] = 8
  ruta[DARRERA_PECA] = 2
  let x = 0, y = 0
  for (let pas = 0; pas < (MIDA_CIRCUIT - 1) * 2; pas++) {
    const i = y * MIDA_CIRCUIT + x
    const dreta = x < MIDA_CIRCUIT - 1 && (y === MIDA_CIRCUIT - 1 || tria(llavor, inici + pas, 2) === 0)
    if (dreta) {
      ruta[i] |= 2
      ruta[i + 1] |= 8
      x++
    } else {
      ruta[i] |= 4
      ruta[i + MIDA_CIRCUIT] |= 1
      y++
    }
  }
  const peces = ruta.map((linia, i) => {
    let peca = linia || [3, 5, 6, 9, 10, 12][tria(llavor, inici + 8 + i, 6)]
    const girs = tria(llavor, inici + 24 + i, 4)
    for (let gir = 0; gir < girs; gir++) peca = girarPeca(peca)
    return peca
  })
  if (circuitTancat(peces)) while (peces[0] & 8) peces[0] = girarPeca(peces[0])
  return peces
}

function tornarAGirar(estat, index) {
  if (estat.resolt || !Number.isInteger(index) || index < 0 || index > DARRERA_PECA) return estat
  const peces = estat.peces.map((peca, i) => i === index ? girarPeca(peca) : peca)
  const moviments = estat.moviments - 1
  const resolt = circuitTancat(peces)
  const punts = estat.punts + Number(resolt)
  return { ...estat, peces, moviments, resolt, punts, final: punts === JOCS_NOUS.circuitdellum.maxim || (!resolt && moviments === 0) }
}

export const margeOrbita = punts => 42 - punts * 2

function capturarEstrella(estat) {
  const distancia = Math.abs((estat.angle - estat.objectiu + 540) % 360 - 180)
  const encert = distancia <= margeOrbita(estat.punts)
  const punts = estat.punts + Number(encert)
  const vides = estat.vides - Number(!encert)
  return { ...estat, punts, vides, encert, torn: estat.torn + 1,
    objectiu: (estat.angle + 80 + tria(estat.llavor, estat.torn + 1, 155)) % 360,
    final: punts === JOCS_NOUS.orbitaestellar.maxim || vides === 0 }
}

export function iniciaMinijoc(joc, id, llavor) {
  const estat = { joc, id, llavor, punts: 0, final: false }
  switch (joc) {
    case 'rebostexpress':
      return { ...estat, torn: 0, temps: 0, vides: 3, carril: 1 }
    case 'codidellums':
      return { ...estat, fase: 'mostra', temps: 0, respostes: 0, codi: Array.from({ length: 6 }, (_, i) => tria(llavor, i, 4)) }
    case 'circuitdellum':
      return { ...estat, peces: taulerCircuit(llavor, 0), moviments: 26, resolt: false }
    case 'orbitaestellar':
      return { ...estat, angle: 0, objectiu: 50 + tria(llavor, 0, 260), torn: 0, vides: 3, encert: null }
    default:
      return iniciaJocLogic(estat)
  }
}

export function avancaMinijoc(estat, dt) {
  if (estat.final) return estat
  switch (estat.joc) {
    case 'rebostexpress': return avancarRebost(estat, dt)
    case 'codidellums': return estat.fase === 'mostra' ? avancarCodi(estat, dt) : estat
    case 'orbitaestellar': return { ...estat, angle: (estat.angle + dt * (120 + estat.punts * 15)) % 360 }
    default: return estat
  }
}

export function jugaMinijoc(estat, boto) {
  if (estat.final) return estat
  switch (estat.joc) {
    case 'rebostexpress': return { ...estat, carril: boto }
    case 'codidellums': return respondreCodi(estat, boto)
    case 'circuitdellum': return boto === 'seguent' && estat.resolt
      ? { ...estat, peces: taulerCircuit(estat.llavor, estat.punts), moviments: 26 - 2 * estat.punts, resolt: false }
      : tornarAGirar(estat, boto)
    case 'orbitaestellar': return capturarEstrella(estat)
    default: return jugaJocLogic(estat, boto)
  }
}
