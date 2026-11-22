import {
  INSIGNIA_DONANT, LLICONS, GOTES_INICIALS, OBJECTIUS_SOLIDARIS, PECES,
  PODI, PREMI_DONACIO, PREMI_LLICO, PREMIS_JOC,
} from './contingut.js'
import { garatgeNou, MAX_GOTES_RODES, milloresVehicle, PREUS_RODES, recuperaGaratge, terrenyObert, VALOR_GOTA, VEHICLES } from './rodes.js'
import { actualitzaCura, COST_JOC, curaNova, ENERGIA_MINIMA_DESPERT, potJugar, PROVISIONS, rebostNou, recuperaCura } from './cura.js'
import { afegeixExperiencia, estatNivell, nivellPecaObert, recuperaProgres, XP_DONACIO, XP_JOC, XP_LLICO, XP_OBJECTIU } from './nivells.js'
import { premiSalt } from './salts.js'
import { IDS_JOCS_NOUS, JOCS_NOUS, premiMinijoc } from './jocsNous.js'

export const CLAU = 'sangui.partida.v1'
export const CODI_DEMO = 'SANGUI-DEMO'
export { PREMI_LLICO, PREMIS_JOC } from './contingut.js'
export const SANG_DEMO_ML = 450
const ranures = ['cap', 'ulls', 'esquena', 'fons', 'pit', 'roba']
const limita = (x) => Math.max(0, Math.min(100, x))
const enter = (x, defecte = 0) => Number.isSafeInteger(x) && x >= 0 ? x : defecte
const nivell = (x, defecte) => Number.isFinite(x) ? limita(x) : defecte
const partidesPerJoc = [...Object.keys(PREMIS_JOC), ...IDS_JOCS_NOUS]
const idMinijocValid = (joc, id) => typeof id === 'string' && id.startsWith(joc + ':') && id.length > joc.length + 1

export function partidaNova() {
  return {
    gotes: GOTES_INICIALS, aigua: 100, menjar: 100, energia: 100, rebost: rebostNou(), donacio: false, donacioPremiada: false, vot: null, nom: '',
    inventari: PECES.filter(p => p.inicial).map(p => p.id), aspecte: { roba: 'dessuadora' },
    lliçons: {}, partidesPremiades: [], jocs: Object.fromEntries(partidesPerJoc.map(joc => [joc, 0])),
    records: { skyjump: 0, waterhop: 0, ...Object.fromEntries(IDS_JOCS_NOUS.map(joc => [joc, 0])) },
    versioSkyJump: 2, experienciaSkyJump: 0,
    versioWaterHop: 2, experienciaWaterHop: 0,
    garatge: garatgeNou(), objectiusCompletats: [], cura: curaNova(), partidesIniciades: [], experiencia: 0, nivellVist: 1,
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
    const partida = {
      ...base, inventari, lliçons,
      gotes: enter(guardat.gotes, enter(guardat.monedes, base.gotes)) + (premiPendent ? PREMI_DONACIO : 0),
      aigua: nivell(guardat.aigua, base.aigua),
      menjar: nivell(guardat.menjar, base.menjar),
      rebost: Object.fromEntries(PROVISIONS.map(p => [p.id, Math.min(99, enter(guardat.rebost?.[p.id]))])),
      energia: nivell(guardat.energia, base.energia), donacio, donacioPremiada: donacio,
      vot: PODI.some(p => p.id === guardat.vot) ? guardat.vot : null,
      aspecte,
      objectiusCompletats: OBJECTIUS_SOLIDARIS.filter(o => Array.isArray(guardat.objectiusCompletats) &&
        guardat.objectiusCompletats.includes(o.id)).map(o => o.id),
      nom: typeof guardat.nom === 'string' ? guardat.nom.trim().slice(0, 24) : '',
      jocs: Object.fromEntries(partidesPerJoc.map(joc => [joc, enter(guardat.jocs?.[joc])])),
      records: { skyjump: guardat.versioSkyJump === 2 ? enter(guardat.records?.skyjump) : 0,
        waterhop: enter(guardat.records?.waterhop),
        ...Object.fromEntries(IDS_JOCS_NOUS.map(joc => [joc, Math.min(JOCS_NOUS[joc].maxim, enter(guardat.records?.[joc]))])) },
      experienciaSkyJump: guardat.versioSkyJump === 2 ? enter(guardat.experienciaSkyJump)
        : enter(guardat.jocs?.skyjump) * XP_JOC.skyjump,
      experienciaWaterHop: guardat.versioWaterHop === 2 ? enter(guardat.experienciaWaterHop)
        : enter(guardat.jocs?.waterhop) * XP_JOC.waterhop,
      garatge: recuperaGaratge(guardat.garatge),
      partidesPremiades: Array.isArray(guardat.partidesPremiades)
        ? guardat.partidesPremiades.filter(x => typeof x === 'string').slice(-40) : [],
      cura: recuperaCura(guardat.cura),
      partidesIniciades: Array.isArray(guardat.partidesIniciades)
        ? guardat.partidesIniciades.filter(x => typeof x === 'string').slice(-40) : [],
    }
    return actualitzaCura({ ...partida, ...recuperaProgres(guardat, partida) })
  } catch {
    return base
  }
}

export function redueix(estat, accio) {
  switch (accio.tipus) {
    case 'rellotge':
      return actualitzaCura(estat, accio.ara)
    case 'aigua':
      return redueix(estat, { tipus: 'donaCura', id: 'aigua', ara: accio.ara })
    case 'compraCura': {
      const producte = PROVISIONS.find(p => p.id === accio.id)
      if (!producte || estat.gotes < producte.preu || (estat.rebost[producte.id] ?? 0) >= 99) return estat
      return {
        ...estat, gotes: estat.gotes - producte.preu,
        rebost: { ...estat.rebost, [producte.id]: (estat.rebost[producte.id] ?? 0) + 1 },
      }
    }
    case 'donaCura': {
      const actual = actualitzaCura(estat, accio.ara)
      const producte = PROVISIONS.find(p => p.id === accio.id)
      if (!producte || actual.cura.dormint || (actual.rebost[producte.id] ?? 0) < 1 || actual[producte.nivell] >= 99.5) return actual
      const resultat = {
        ...actual, [producte.nivell]: limita(actual[producte.nivell] + producte.quantitat),
        rebost: { ...actual.rebost, [producte.id]: actual.rebost[producte.id] - 1 },
        cura: { ...actual.cura, ultimaAlegria: actual.cura.actualitzat },
      }
      if (producte.extra) return { ...resultat, [producte.extra.nivell]: limita(resultat[producte.extra.nivell] + producte.extra.quantitat) }
      return resultat
    }
    case 'caricia': {
      const actual = actualitzaCura(estat, accio.ara)
      return actual.cura.dormint ? actual : { ...actual,
        cura: { ...actual.cura, ultimaAlegria: actual.cura.actualitzat, ultimaDiversio: actual.cura.actualitzat } }
    }
    case 'descans': {
      const actual = actualitzaCura(estat, accio.ara)
      return { ...actual, cura: { ...actual.cura, dormint: !actual.cura.dormint } }
    }
    case 'sons':
      return { ...estat, cura: { ...estat.cura, sons: accio.activats === true } }
    case 'iniciaJoc': {
      const actual = actualitzaCura(estat, accio.ara)
      if (typeof accio.id !== 'string' || !accio.id || actual.partidesIniciades.includes(accio.id) || !potJugar(actual, accio.joc)) return actual
      if (Object.hasOwn(JOCS_NOUS, accio.joc) ? !idMinijocValid(accio.joc, accio.id)
        : Object.hasOwn(JOCS_NOUS, accio.id.split(':', 1)[0])) return actual
      return {
        ...actual, energia: Math.max(ENERGIA_MINIMA_DESPERT, limita(actual.energia - COST_JOC[accio.joc])),
        cura: { ...actual.cura, ultimaDiversio: actual.cura.actualitzat, ultimaAlegria: actual.cura.actualitzat },
        partidesIniciades: [...actual.partidesIniciades.slice(-39), accio.id],
      }
    }
    case 'compra': {
      const peca = PECES.find(p => p.id === accio.id)
      if (!peca?.preu || estat.inventari.includes(peca.id) || estat.gotes < peca.preu || !nivellPecaObert(estat, peca)) return estat
      return { ...estat, gotes: estat.gotes - peca.preu, inventari: [...estat.inventari, peca.id] }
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
      const novaSuperada = superada && !anterior?.superada
      return afegeixExperiencia({
        ...estat, gotes: estat.gotes + (superada && !anterior?.superada ? PREMI_LLICO : 0),
        lliçons: { ...estat.lliçons, [llico.id]: { millor, superada } },
        cura: { ...estat.cura, ultimaDiversio: accio.ara ?? Date.now(),
          ultimaAlegria: puntuacio >= notaMinima(llico) ? (accio.ara ?? Date.now()) : estat.cura.ultimaAlegria },
      }, novaSuperada ? XP_LLICO : 0)
    }
    case 'premiJoc': {
      const premi = PREMIS_JOC[accio.joc]
      if (['skyjump', 'waterhop'].includes(accio.joc) || !premi || !accio.id || estat.partidesPremiades.includes(accio.id)) return estat
      return afegeixExperiencia({
        ...estat, gotes: estat.gotes + premi,
        cura: { ...estat.cura, ultimaAlegria: accio.ara ?? Date.now() },
        jocs: { ...estat.jocs, [accio.joc]: estat.jocs[accio.joc] + 1 },
        partidesPremiades: [...estat.partidesPremiades.slice(-39), accio.id],
      }, XP_JOC[accio.joc])
    }
    case 'resultatSalt': {
      const cel = accio.joc === 'skyjump'
      if ((!cel && accio.joc !== 'waterhop') || !accio.id || !estat.partidesIniciades.includes(accio.id) || estat.partidesPremiades.includes(accio.id)
        || !Number.isSafeInteger(accio.puntuacio) || accio.puntuacio < 0) return estat
      const superat = accio.puntuacio > 0
      const premi = premiSalt(accio.puntuacio)
      const campXP = cel ? 'experienciaSkyJump' : 'experienciaWaterHop'
      const versio = cel ? 'versioSkyJump' : 'versioWaterHop'
      const recordAnterior = cel && estat.versioSkyJump !== 2 ? 0 : estat.records?.[accio.joc] ?? 0
      return afegeixExperiencia({
        ...estat,
        gotes: Math.min(Number.MAX_SAFE_INTEGER, estat.gotes + premi.gotes),
        records: { ...estat.records, [accio.joc]: Math.max(recordAnterior, accio.puntuacio) },
        [versio]: 2, [campXP]: Math.min(Number.MAX_SAFE_INTEGER, (estat[campXP] ?? (estat.jocs[accio.joc] ?? 0) * XP_JOC[accio.joc]) + premi.experiencia),
        jocs: { ...estat.jocs, [accio.joc]: (estat.jocs[accio.joc] ?? 0) + Number(superat) },
        cura: superat ? { ...estat.cura, ultimaAlegria: accio.ara ?? Date.now() } : estat.cura,
        partidesPremiades: [...estat.partidesPremiades.slice(-39), accio.id],
      }, premi.experiencia)
    }
    case 'resultatMinijoc': {
      const { joc, id, puntuacio } = accio
      if (!Object.hasOwn(JOCS_NOUS, joc) || !idMinijocValid(joc, id) || !estat.partidesIniciades.includes(id) || estat.partidesPremiades.includes(id)
        || !Number.isSafeInteger(puntuacio) || puntuacio < 0 || puntuacio > JOCS_NOUS[joc].maxim) return estat
      const premi = premiMinijoc(joc, puntuacio)
      return afegeixExperiencia({
        ...estat, gotes: Math.min(Number.MAX_SAFE_INTEGER, estat.gotes + premi.gotes),
        records: { ...estat.records, [joc]: Math.max(estat.records[joc], puntuacio) },
        jocs: { ...estat.jocs, [joc]: estat.jocs[joc] + Number(puntuacio > 0) },
        partidesPremiades: [...estat.partidesPremiades.slice(-39), id],
      }, premi.experiencia)
    }
    case 'resultatRodes': {
      const { superats, recordsDistancia = {} } = estat.garatge
      if (!accio.id || estat.partidesPremiades.includes(accio.id) || !terrenyObert(superats, accio.terreny)) return estat
      const meta = accio.meta === true
      const recollides = Math.floor(Math.min(enter(accio.gotes), MAX_GOTES_RODES) / VALOR_GOTA) * VALOR_GOTA
      const bonusTrucs = enter(accio.bonusTrucs, 0)
      const distancia = Math.floor(enter(accio.distancia, 0))
      const recordActual = recordsDistancia[accio.terreny] ?? 0
      const nouRecord = Math.max(recordActual, distancia)
      return afegeixExperiencia({
        ...estat, gotes: estat.gotes + recollides + (meta ? PREMIS_JOC.cursa : 0) + bonusTrucs,
        cura: meta ? { ...estat.cura, ultimaAlegria: accio.ara ?? Date.now() } : estat.cura,
        jocs: { ...estat.jocs, cursa: estat.jocs.cursa + Number(meta) },
        garatge: {
          ...estat.garatge,
          superats: meta && !superats.includes(accio.terreny) ? [...superats, accio.terreny] : superats,
          recordsDistancia: { ...recordsDistancia, [accio.terreny]: nouRecord },
        },
        partidesPremiades: [...estat.partidesPremiades.slice(-39), accio.id],
      }, meta ? XP_JOC.cursa : 0)
    }
    case 'milloraRodes': {
      const vehicleId = accio.vehicle ?? estat.garatge.vehicle ?? 'classic'
      const milloresActuals = milloresVehicle(estat.garatge, vehicleId)
      const nivell = milloresActuals[accio.id] ?? 0
      const preu = PREUS_RODES[nivell]
      if (!preu || preu > estat.gotes) return estat

      const totesMillores = typeof estat.garatge.millores === 'object' && !('motor' in estat.garatge.millores)
        ? { ...estat.garatge.millores }
        : {
          classic: milloresVehicle(estat.garatge, 'classic'),
          motocross: milloresVehicle(estat.garatge, 'motocross'),
          monstertruck: milloresVehicle(estat.garatge, 'monstertruck'),
          esportiu: milloresVehicle(estat.garatge, 'esportiu'),
        }

      totesMillores[vehicleId] = {
        ...milloresActuals,
        [accio.id]: nivell + 1,
      }

      return {
        ...estat,
        gotes: estat.gotes - preu,
        garatge: {
          ...estat.garatge,
          millores: totesMillores,
        },
      }
    }
    case 'canviaVehicleRodes': {
      return {
        ...estat,
        garatge: { ...estat.garatge, vehicle: accio.id },
      }
    }
    case 'compraVehicleRodes': {
      const v = VEHICLES.find(item => item.id === accio.id)
      const desbloquejats = estat.garatge.vehiclesDesbloquejats ?? ['classic']
      if (!v || desbloquejats.includes(v.id) || estat.gotes < v.preu) return estat
      return {
        ...estat,
        gotes: estat.gotes - v.preu,
        garatge: {
          ...estat.garatge,
          vehicle: v.id,
          vehiclesDesbloquejats: [...desbloquejats, v.id],
        },
      }
    }
    case 'vot':
      return !estat.vot && PODI.some(p => p.id === accio.id) ? { ...estat, vot: accio.id } : estat
    case 'objectiu': {
      const objectiu = OBJECTIUS_SOLIDARIS.find(o => o.id === accio.id)
      if (!objectiu || estat.objectiusCompletats.includes(objectiu.id)) return estat
      return afegeixExperiencia({
        ...estat, gotes: estat.gotes + objectiu.premi,
        objectiusCompletats: [...estat.objectiusCompletats, objectiu.id],
      }, XP_OBJECTIU)
    }
    case 'donacio': {
      if (estat.donacio || typeof accio.codi !== 'string' || accio.codi.trim().toUpperCase() !== CODI_DEMO) return estat
      return afegeixExperiencia({
        ...estat, donacio: true, donacioPremiada: true, gotes: estat.gotes + PREMI_DONACIO,
        inventari: [...new Set([...estat.inventari, INSIGNIA_DONANT])],
        aspecte: { ...estat.aspecte, pit: INSIGNIA_DONANT },
      }, XP_DONACIO)
    }
    case 'nom':
      return { ...estat, nom: accio.nom.trim().slice(0, 24) }
    case 'nivellVist':
      return { ...estat, nivellVist: estatNivell(estat.experiencia).nivell }
    case 'reinicia':
      return partidaNova()
    default:
      return estat
  }
}
