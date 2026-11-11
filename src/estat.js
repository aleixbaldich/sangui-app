import {
  INSIGNIA_DONANT, LLICONS, MONEDES_INICIALS, OBJECTIUS_SOLIDARIS, PECES,
  PODI, PREMI_DONACIO, PREMI_LLICO, PREMIS_JOC,
} from './contingut.js'
import { garatgeNou, MAX_MONEDES_RODES, PREUS_RODES, recuperaGaratge, terrenyObert, VALOR_MONEDA } from './rodes.js'

export const CLAU = 'sangui.partida.v1'
export const CODI_DEMO = 'SANGUI-DEMO'
export { PREMI_LLICO, PREMIS_JOC } from './contingut.js'
export const SANG_DEMO_ML = 450
const ranures = ['cap', 'ulls', 'esquena', 'fons', 'pit', 'roba']
const limita = (x) => Math.max(0, Math.min(100, x))
const enter = (x, defecte = 0) => Number.isSafeInteger(x) && x >= 0 ? x : defecte

export function partidaNova() {
  return {
    monedes: MONEDES_INICIALS, aigua: 30, energia: 60, donacio: false, donacioPremiada: false, vot: null, nom: '',
    inventari: PECES.filter(p => p.inicial).map(p => p.id), aspecte: { roba: 'dessuadora' },
    lliçons: {}, partidesPremiades: [], jocs: { cursa: 0, puzle: 0 },
    garatge: garatgeNou(), objectiusCompletats: [],
  }
}

export function netejaAspecte(aspecte, inventari) {
  return Object.fromEntries(ranures.flatMap(ranura => {
    const id = aspecte?.[ranura] ?? (ranura === 'roba' ? 'dessuadora' : undefined)
    return inventari.includes(id) && PECES.some(p => p.id === id && p.ranura === ranura)
      ? [[ranura, id]] : []
  }))
}

export function notaMinima(llico) {
  return Math.ceil(llico.preguntes.length * 2 / 3)
}

export function esOberta(lliçons, id) {
  const index = LLICONS.findIndex(l => l.id === id)
  return index >= 0 && LLICONS.slice(0, index).every(l => lliçons[l.id]?.superada)
}

export function recuperaPartida(magatzem) {
  const base = partidaNova()
  try {
    const guardat = JSON.parse((magatzem ?? globalThis.localStorage).getItem(CLAU))
    if (!guardat || typeof guardat !== 'object') return base
    const donacio = guardat.donacio === true
    const premiPendent = donacio && guardat.donacioPremiada !== true
    const inventari = PECES.filter(p => p.inicial || (donacio && p.id === INSIGNIA_DONANT) ||
      (Array.isArray(guardat.inventari) && guardat.inventari.includes(p.id))).map(p => p.id)
    const aspecte = netejaAspecte(guardat.aspecte, inventari)
    if (premiPendent) aspecte.pit = INSIGNIA_DONANT
    const lliçons = {}
    for (const llico of LLICONS) {
      const anterior = guardat.lliçons?.[llico.id]
      if (!anterior || !esOberta(lliçons, llico.id)) break
      const millor = Math.min(enter(anterior.millor), llico.preguntes.length)
      lliçons[llico.id] = { millor, superada: millor >= notaMinima(llico) }
    }
    return {
      ...base, inventari, lliçons,
      monedes: enter(guardat.monedes, base.monedes) + (premiPendent ? PREMI_DONACIO : 0),
      aigua: limita(enter(guardat.aigua, base.aigua)),
      energia: limita(enter(guardat.energia, base.energia)), donacio, donacioPremiada: donacio,
      vot: PODI.some(p => p.id === guardat.vot) ? guardat.vot : null,
      aspecte,
      objectiusCompletats: OBJECTIUS_SOLIDARIS.filter(o => Array.isArray(guardat.objectiusCompletats) &&
        guardat.objectiusCompletats.includes(o.id)).map(o => o.id),
      nom: typeof guardat.nom === 'string' ? guardat.nom.trim().slice(0, 24) : '',
      jocs: { cursa: enter(guardat.jocs?.cursa), puzle: enter(guardat.jocs?.puzle) },
      garatge: recuperaGaratge(guardat.garatge),
      partidesPremiades: Array.isArray(guardat.partidesPremiades)
        ? guardat.partidesPremiades.filter(x => typeof x === 'string').slice(-40) : [],
    }
  } catch {
    return base
  }
}

export function redueix(estat, accio) {
  switch (accio.tipus) {
    case 'aigua':
      return estat.aigua < 100 ? { ...estat, aigua: limita(estat.aigua + 50), energia: limita(estat.energia + 20) } : estat
    case 'descans':
      return { ...estat, energia: limita(estat.energia + 30) }
    case 'compra': {
      const peca = PECES.find(p => p.id === accio.id)
      if (!peca?.preu || estat.inventari.includes(peca.id) || estat.monedes < peca.preu) return estat
      return { ...estat, monedes: estat.monedes - peca.preu, inventari: [...estat.inventari, peca.id] }
    }
    case 'aspecte':
      return { ...estat, aspecte: netejaAspecte(accio.aspecte, estat.inventari) }
    case 'lliço': {
      const llico = LLICONS.find(l => l.id === accio.id)
      if (!llico || !esOberta(estat.lliçons, llico.id)) return estat
      const puntuacio = Math.min(enter(accio.puntuacio), llico.preguntes.length)
      const anterior = estat.lliçons[llico.id]
      const millor = Math.max(anterior?.millor ?? 0, puntuacio)
      const superada = millor >= notaMinima(llico)
      return {
        ...estat, monedes: estat.monedes + (superada && !anterior?.superada ? PREMI_LLICO : 0),
        lliçons: { ...estat.lliçons, [llico.id]: { millor, superada } },
      }
    }
    case 'premiJoc': {
      const premi = PREMIS_JOC[accio.joc]
      if (!premi || !accio.id || estat.partidesPremiades.includes(accio.id)) return estat
      return {
        ...estat, monedes: estat.monedes + premi,
        jocs: { ...estat.jocs, [accio.joc]: estat.jocs[accio.joc] + 1 },
        partidesPremiades: [...estat.partidesPremiades.slice(-39), accio.id],
      }
    }
    case 'resultatRodes': {
      const { superats } = estat.garatge
      if (!accio.id || estat.partidesPremiades.includes(accio.id) || !terrenyObert(superats, accio.terreny)) return estat
      const meta = accio.meta === true
      const recollides = Math.floor(Math.min(enter(accio.monedes), MAX_MONEDES_RODES) / VALOR_MONEDA) * VALOR_MONEDA
      return {
        ...estat, monedes: estat.monedes + recollides + (meta ? PREMIS_JOC.cursa : 0),
        jocs: { ...estat.jocs, cursa: estat.jocs.cursa + Number(meta) },
        garatge: meta && !superats.includes(accio.terreny) ? { ...estat.garatge, superats: [...superats, accio.terreny] } : estat.garatge,
        partidesPremiades: [...estat.partidesPremiades.slice(-39), accio.id],
      }
    }
    case 'milloraRodes': {
      const { millores } = estat.garatge
      const nivell = millores[accio.id]
      const preu = PREUS_RODES[nivell]
      if (!preu || preu > estat.monedes) return estat
      return {
        ...estat, monedes: estat.monedes - preu,
        garatge: { ...estat.garatge, millores: { ...millores, [accio.id]: nivell + 1 } },
      }
    }
    case 'vot':
      return !estat.vot && PODI.some(p => p.id === accio.id) ? { ...estat, vot: accio.id } : estat
    case 'objectiu': {
      const objectiu = OBJECTIUS_SOLIDARIS.find(o => o.id === accio.id)
      if (!objectiu || estat.objectiusCompletats.includes(objectiu.id)) return estat
      return {
        ...estat, monedes: estat.monedes + objectiu.premi,
        objectiusCompletats: [...estat.objectiusCompletats, objectiu.id],
      }
    }
    case 'donacio': {
      if (estat.donacio || typeof accio.codi !== 'string' || accio.codi.trim().toUpperCase() !== CODI_DEMO) return estat
      return {
        ...estat, donacio: true, donacioPremiada: true, monedes: estat.monedes + PREMI_DONACIO,
        inventari: [...new Set([...estat.inventari, INSIGNIA_DONANT])],
        aspecte: { ...estat.aspecte, pit: INSIGNIA_DONANT },
      }
    }
    case 'nom':
      return { ...estat, nom: accio.nom.trim().slice(0, 24) }
    case 'reinicia':
      return partidaNova()
    default:
      return estat
  }
}
