import { barrejaAmbLlavor, triaAmbLlavor as tria } from './atzarJoc.js'
import { PREMIS_JOC } from './contingut.js'
import { avancaJocLogic, iniciaJocLogic, JOCS_LOGICA, jugaJocLogic, veinsGraella } from './jocsLogica.js'
import { XP_JOC } from './nivells.js'

export const JOCS_NOUS = {
  puzle: {
    nom: 'Plasma Puzzle', unitat: 'taulers', singular: 'tauler', gotes: PREMIS_JOC.puzle, xp: XP_JOC.puzle,
    instruccions: 'Memoritza on són les parelles abans que es tapin les cartes. Cada ronda té més cartes o menys temps per mirar-les. Una parella incorrecta acaba la partida.',
  },
  rebostexpress: {
    nom: 'Rebost exprés', unitat: 'provisions', singular: 'provisió', gotes: 2, xp: 1,
    instruccions: 'Toca un carril per recollir les provisions. Cada cop cauen més de pressa i hi ha més ressorts. La partida acaba si et deixes passar una provisió.',
  },
  codidellums: {
    nom: 'Codi de llums', unitat: 'seqüències', singular: 'seqüència', gotes: 5, xp: 4,
    instruccions: 'Repeteix l’ordre dels símbols. Cada ronda mostra més símbols i els llums van més de pressa. El primer símbol incorrecte acaba la partida.',
  },
  circuitdellum: {
    nom: 'Circuit de llum', unitat: 'circuits', singular: 'circuit', gotes: 7, xp: 5,
    instruccions: 'Gira les peces per connectar el llamp amb l’estrella. Els circuits es fan més grans i tens menys marge de girs.',
  },
  orbitaestellar: {
    nom: 'Òrbita estel·lar', unitat: 'estrelles', singular: 'estrella', gotes: 2, xp: 1,
    instruccions: 'Atrapa l’estrella dins la zona daurada. A cada encert gira més de pressa i la zona es fa més estreta. Un error acaba la partida.',
  },
  ...JOCS_LOGICA,
}

export const IDS_JOCS_NOUS = Object.keys(JOCS_NOUS)
export const SIMBOLS_LLUM = ['cor', 'estrella', 'aigua', 'energia']
export const COSTATS = ['dalt', 'dreta', 'baix', 'esquerra']
export const CARTES_PLASMA = [
  { nom: 'Gota blava', icona: 'aigua', color: 'blau' }, { nom: 'Bossa de sang', icona: 'sang', color: 'rosa' },
  { nom: 'Estrella groga', icona: 'estrella', color: 'groc' }, { nom: 'Cor rosa', icona: 'cor', color: 'lila' },
  { nom: 'Llamp', icona: 'energia', color: 'verd' }, { nom: 'Gota de sang', icona: 'gota', color: 'taronja' },
  { nom: 'Poma', icona: 'menjar', color: 'rosa' }, { nom: 'Ampolla', icona: 'ampolla', color: 'blau' },
  { nom: 'Lluna', icona: 'nit', color: 'lila' }, { nom: 'Entrepà', icona: 'entrepa', color: 'groc' },
]

export function premiMinijoc(joc, punts) {
  const { gotes, xp } = JOCS_NOUS[joc]
  return { gotes: Math.min(25, punts * gotes), experiencia: Math.min(30, punts * xp) }
}

function taulerPlasma(llavor, ronda) {
  const nombre = Math.min(CARTES_PLASMA.length, 6 + Math.floor(ronda / 2))
  const cartes = Array.from({ length: 2 * nombre }, (_, i) => Math.floor(i / 2))
  return { cartes: barrejaAmbLlavor(cartes, llavor, ronda * 32), oberta: null, trobades: [], resolt: false,
    temps: 1.8 + 4.2 / (1 + ronda / 6) }
}

function jugaPlasma(estat, index) {
  if (estat.resolt) return index === 'seguent' ? { ...estat, ...taulerPlasma(estat.llavor, estat.punts) } : estat
  if (estat.temps > 0 || !Number.isInteger(index) || index < 0 || index >= estat.cartes.length
    || estat.oberta === index || estat.trobades.includes(index)) return estat
  if (estat.oberta === null) return { ...estat, oberta: index }
  if (estat.cartes[estat.oberta] !== estat.cartes[index]) return { ...estat, final: true, motiuFinal: 'Les dues cartes no feien parella.' }
  const trobades = [...estat.trobades, estat.oberta, index]
  const resolt = trobades.length === estat.cartes.length
  return { ...estat, oberta: null, trobades, resolt, punts: estat.punts + Number(resolt) }
}

export const tempsCaiguda = torn => .43 + .95 / (1 + torn / 9)

export function objectesRebost({ llavor, torn }) {
  const carril = tria(llavor, torn * 3, 3)
  const objecte = ['ampolla', 'menjar', 'entrepa'][tria(llavor, torn * 3 + 1, 3)]
  const entrebanc = torn >= 2 ? (carril + 1 + tria(llavor, torn * 3 + 2, 2)) % 3 : -1
  return Array.from({ length: 3 }, (_, i) => i === carril ? objecte : torn >= 12 || i === entrebanc ? 'molles' : null)
}

function avancarRebost(estat, dt) {
  const temps = estat.temps + dt
  if (temps < tempsCaiguda(estat.torn)) return { ...estat, temps }
  const objecte = objectesRebost(estat)[estat.carril]
  const encert = Boolean(objecte && objecte !== 'molles')
  if (!encert) return { ...estat, final: true, motiuFinal: objecte ? 'Has topat amb un ressort.' : 'Se t’ha escapat una provisió.' }
  return { ...estat, temps: temps - tempsCaiguda(estat.torn), torn: estat.torn + 1, punts: estat.punts + 1 }
}

export const llargadaCodi = estat => 3 + estat.punts
export const tempsSimbol = estat => .3 + .5 / (1 + estat.punts / 7)
export const simbolCodi = (estat, index) => tria(estat.llavor, index + (estat.punts >= 5 ? 128 * estat.punts : 0), SIMBOLS_LLUM.length)

export function llumActiva(estat) {
  const temps = tempsSimbol(estat)
  if (estat.fase !== 'mostra' || estat.temps % temps >= temps * .68) return null
  return simbolCodi(estat, Math.floor(estat.temps / temps))
}

function avancarCodi(estat, dt) {
  const temps = estat.temps + dt
  return temps < tempsSimbol(estat) * llargadaCodi(estat) ? { ...estat, temps } : { ...estat, temps: 0, fase: 'resposta' }
}

function respondreCodi(estat, simbol) {
  if (estat.fase !== 'resposta') return estat
  if (simbol !== simbolCodi(estat, estat.respostes)) return { ...estat, final: true, motiuFinal: 'El símbol no era el que tocava.' }
  if (estat.respostes + 1 < llargadaCodi(estat)) return { ...estat, respostes: estat.respostes + 1 }
  const punts = estat.punts + 1
  return { ...estat, punts, temps: 0, respostes: 0, fase: 'mostra' }
}

function girarPeca(peca) {
  return ((peca << 1) | (peca >>> 3)) & 15
}

export function puntsConnectats(peces, mida = Math.sqrt(peces.length)) {
  if (!(peces[0] & 8)) return new Set()
  const visitades = new Set([0])
  for (const i of visitades) {
    const veins = veinsGraella(i, mida)
    for (const [costat, vei] of veins.entries()) {
      if ((peces[i] & (1 << costat)) && (peces[vei] & (1 << ((costat + 2) % 4)))) visitades.add(vei)
    }
  }
  return visitades
}

function circuitTancat(peces, mida) {
  return Boolean((peces.at(-1) & 2) && puntsConnectats(peces, mida).has(peces.length - 1))
}

function taulerCircuit(llavor, ronda) {
  const mida = 4 + Math.min(2, Math.floor(ronda / 3))
  const inici = ronda * 128
  const ruta = Array(mida ** 2).fill(0)
  ruta[0] = 8
  ruta[ruta.length - 1] = 2
  let x = 0, y = 0
  for (let pas = 0; pas < (mida - 1) * 2; pas++) {
    const i = y * mida + x
    const dreta = x < mida - 1 && (y === mida - 1 || tria(llavor, inici + pas, 2) === 0)
    if (dreta) {
      ruta[i] |= 2
      ruta[i + 1] |= 8
      x++
    } else {
      ruta[i] |= 4
      ruta[i + mida] |= 1
      y++
    }
  }
  const peces = ruta.map((linia, i) => {
    let peca = linia || [3, 5, 6, 9, 10, 12][tria(llavor, inici + 12 + i, 6)]
    const girs = tria(llavor, inici + 48 + i, 4)
    for (let gir = 0; gir < girs; gir++) peca = girarPeca(peca)
    return peca
  })
  if (circuitTancat(peces, mida)) while (peces[0] & 8) peces[0] = girarPeca(peces[0])
  let necessaris = 0
  for (const [i, linia] of ruta.entries()) {
    if (!linia) continue
    for (let peca = peces[i]; peca !== linia; peca = girarPeca(peca)) necessaris++
  }
  return { mida, peces, moviments: necessaris + Math.max(1, 11 - Math.floor(ronda / 2)), resolt: false }
}

function tornarAGirar(estat, index) {
  if (estat.resolt || !Number.isInteger(index) || index < 0 || index >= estat.peces.length) return estat
  const peces = estat.peces.map((peca, i) => i === index ? girarPeca(peca) : peca)
  const moviments = estat.moviments - 1
  const resolt = circuitTancat(peces, estat.mida)
  const punts = estat.punts + Number(resolt)
  const final = !resolt && moviments === 0
  return { ...estat, peces, moviments, resolt, punts, final, motiuFinal: final ? 'T’has quedat sense girs.' : undefined }
}

export const margeOrbita = punts => Math.max(15, 42 - punts * 2.25)
export const velocitatOrbita = punts => 120 + 470 * punts / (punts + 16)

function capturarEstrella(estat) {
  const distancia = Math.abs((estat.angle - estat.objectiu + 540) % 360 - 180)
  const encert = distancia <= margeOrbita(estat.punts)
  if (!encert) return { ...estat, final: true, motiuFinal: 'L’estrella era fora de la zona daurada.' }
  const punts = estat.punts + 1
  return { ...estat, punts, objectiu: (estat.angle + 80 + tria(estat.llavor, punts, 155)) % 360 }
}

export function iniciaMinijoc(joc, id, llavor) {
  const estat = { joc, id, llavor, punts: 0, final: false }
  switch (joc) {
    case 'puzle':
      return { ...estat, ...taulerPlasma(llavor, 0) }
    case 'rebostexpress':
      return { ...estat, torn: 0, temps: 0, carril: 1 }
    case 'codidellums':
      return { ...estat, fase: 'mostra', temps: 0, respostes: 0 }
    case 'circuitdellum':
      return { ...estat, ...taulerCircuit(llavor, 0) }
    case 'orbitaestellar':
      return { ...estat, angle: 0, objectiu: 50 + tria(llavor, 0, 260) }
    default:
      return iniciaJocLogic(estat)
  }
}

export function avancaMinijoc(estat, dt) {
  if (estat.final) return estat
  switch (estat.joc) {
    case 'puzle': return estat.temps > 0 ? { ...estat, temps: Math.max(0, estat.temps - dt) } : estat
    case 'rebostexpress': return avancarRebost(estat, dt)
    case 'codidellums': return estat.fase === 'mostra' ? avancarCodi(estat, dt) : estat
    case 'orbitaestellar': return { ...estat, angle: (estat.angle + dt * velocitatOrbita(estat.punts)) % 360 }
    default: return avancaJocLogic(estat, dt)
  }
}

export function jugaMinijoc(estat, boto) {
  if (estat.final) return estat
  switch (estat.joc) {
    case 'puzle': return jugaPlasma(estat, boto)
    case 'rebostexpress': return { ...estat, carril: boto }
    case 'codidellums': return respondreCodi(estat, boto)
    case 'circuitdellum': return boto === 'seguent' && estat.resolt
      ? { ...estat, ...taulerCircuit(estat.llavor, estat.punts) }
      : tornarAGirar(estat, boto)
    case 'orbitaestellar': return capturarEstrella(estat)
    default: return jugaJocLogic(estat, boto)
  }
}
