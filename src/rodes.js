import { VALOR_MONEDA_CIRCUIT } from './contingut.js'

export const TERRENYS = [
  { id: 'prat', nom: 'Prat', detall: 'Turons suaus', longitud: 1550, temps: 17, ones: [34, 11, 6], escales: [104, 55, 27], fase: .2, adherencia: 1, girAire: 14, colors: ['#bce9f7', '#e6f7d2', '#8bbb8c', '#67a65f', '#aa7755', '#8b5a44'] },
  { id: 'neu', nom: 'Neu', detall: 'Baixades relliscoses', longitud: 1770, temps: 17, ones: [43, 13, 6], escales: [108, 57, 25], fase: 1.7, adherencia: .75, girAire: 15, colors: ['#b1d7f3', '#e9f8ff', '#a6c3dc', '#f3fbff', '#90adc7', '#6383a4'] },
  { id: 'fang', nom: 'Fang', detall: 'Pujades lentes i fondals', longitud: 1880, temps: 17, ones: [53, 17, 7], escales: [122, 57, 26], fase: 3.8, adherencia: .83, girAire: 16, colors: ['#edd1ac', '#ffe5b9', '#bf9474', '#b99c72', '#9b6752', '#73463d'] },
  { id: 'asfalt', nom: 'Asfalt', detall: 'Ràpid entre desnivells', longitud: 2020, temps: 18, ones: [55, 17, 6], escales: [117, 60, 23], fase: 5.3, adherencia: 1.07, girAire: 21, colors: ['#c8c7e9', '#ffe0bc', '#aca4bc', '#a9a5ac', '#626775', '#464952'] },
  { id: 'sorra', nom: 'Sorra', detall: 'Dunes i salts llargs', longitud: 2160, temps: 20, ones: [82, 39, 9], escales: [114, 64, 28], fase: 7.2, adherencia: .8, girAire: 18, colors: ['#f7c59e', '#fff0c0', '#dda274', '#eeb66e', '#c48d59', '#9e6a45'] },
]

export const MILLORES_RODES = [
  { id: 'motor', nom: 'Motor', detall: 'Accelera més ràpid i guanya velocitat.', icona: 'energia' },
  { id: 'pneumatics', nom: 'Pneumàtics', detall: 'Millora l’adherència a les pujades.', icona: 'roda' },
  { id: 'suspensio', nom: 'Suspensió', detall: 'Recupera l’equilibri més ràpid en aterrar.', icona: 'molles' },
]

export const PREUS_RODES = [80, 150, 260]
export const VALOR_MONEDA = VALOR_MONEDA_CIRCUIT
export const TEMPS_RELLOTGE = 5
const RECOLLIBLES = 20
const POSICIONS_RELLOTGES = [4, 10, 16]
export const MAX_MONEDES_RODES = (RECOLLIBLES - POSICIONS_RELLOTGES.length) * VALOR_MONEDA
const GRAVETAT = 315
const RODA = 24
const ALÇADA_COTXE = 17
const VELOCITAT_CIM = 105

const limita = (x, min, max) => Math.max(min, Math.min(max, x))
const angleNormal = (a) => Math.atan2(Math.sin(a), Math.cos(a))

export function garatgeNou() {
  return { superats: [], millores: { motor: 0, pneumatics: 0, suspensio: 0 } }
}

export function terrenyObert(superats, id) {
  const i = TERRENYS.findIndex(terreny => terreny.id === id)
  return i >= 0 && TERRENYS.slice(0, i).every(terreny => superats.includes(terreny.id))
}

export function recuperaGaratge(dades) {
  const base = garatgeNou()
  const superats = Array.isArray(dades?.superats) ? dades.superats : []
  for (const { id } of TERRENYS) {
    if (!superats.includes(id)) break
    base.superats.push(id)
  }
  for (const { id } of MILLORES_RODES) {
    const nivell = dades?.millores?.[id]
    if (Number.isInteger(nivell)) base.millores[id] = limita(nivell, 0, PREUS_RODES.length)
  }
  return base
}

export function alturaTerreny(terreny, x) {
  const posicio = Math.max(0, x)
  const transicio = limita((posicio - 48) / 122, 0, 1)
  const pla = transicio * transicio * (3 - 2 * transicio)
  return pla * terreny.ones.reduce((altura, amplitud, i) =>
    altura + amplitud * Math.sin(posicio / terreny.escales[i] + terreny.fase * (i + 1)), 0)
}

function angleTerreny(terreny, x) {
  return Math.atan2(alturaTerreny(terreny, x + RODA) - alturaTerreny(terreny, x - RODA), 2 * RODA)
}

function alturaSuport(terreny, x, angle) {
  const dx = RODA * Math.cos(angle)
  const dy = RODA * Math.sin(angle)
  return Math.max(alturaTerreny(terreny, x + dx) - dy, alturaTerreny(terreny, x - dx) + dy) + ALÇADA_COTXE
}

export function iniciaCursa(terreny, millores, id) {
  const x = 45
  const peces = []
  for (let i = 0; i < RECOLLIBLES; i++) {
    const posicio = 145 + (terreny.longitud - 285) * i / (RECOLLIBLES - 1)
    const tipus = POSICIONS_RELLOTGES.includes(i) ? 'rellotge' : 'moneda'
    peces.push({ id: i, tipus, x: posicio, y: alturaTerreny(terreny, posicio) + (tipus === 'rellotge' ? 27 : 21) })
  }
  return {
    id, terreny, millores, peces, x, y: alturaSuport(terreny, x, 0), angle: 0,
    vx: 0, vy: 0, gir: 0, aTerra: true, temps: terreny.temps, monedes: 0, rellotges: 0,
    recollides: new Set(), resultat: null,
  }
}

export function avancaCursa(cursa, control, pas) {
  if (cursa.resultat) return
  const { terreny, millores } = cursa
  const adherencia = terreny.adherencia + millores.pneumatics * .12
  const pendent = angleTerreny(terreny, cursa.x)
  const acceleracio = control > 0
    ? 110 + 17 * millores.motor
    : control < 0 ? (cursa.vx > 4 ? -185 : -75) : 0
  const fre = control < 0 && cursa.vx > 4
  const traccio = cursa.aTerra ? adherencia * (fre ? 1.15 : 1) : .13
  cursa.vx += (acceleracio * traccio - (cursa.aTerra ? 82 * Math.sin(pendent) : 0) - cursa.vx * .47) * pas
  cursa.vx = limita(cursa.vx, -49, 137 + 14 * millores.motor)
  if (!control && Math.abs(cursa.vx) < 2 && Math.abs(pendent) < .065) cursa.vx = 0
  cursa.x += cursa.vx * pas
  if (cursa.x < 27) {
    cursa.x = 27
    cursa.vx = Math.max(0, cursa.vx)
  }

  const sostingut = cursa.aTerra
  const pendentNou = angleTerreny(terreny, cursa.x)
  const pendentDavant = angleTerreny(terreny, cursa.x + RODA * 1.4)
  const canviRasant = pendentNou - pendentDavant
  const excésVelocitat = cursa.vx - VELOCITAT_CIM - millores.suspensio * 2
  const salta = sostingut && pendentNou > .05 && canviRasant > .10 && excésVelocitat > 0
  if (salta) {
    // Les rodes perden el contacte en un canvi de rasant agafat massa de pressa.
    cursa.vy = Math.max(cursa.vy, cursa.vx * Math.sin(pendentNou) + 83 + excésVelocitat * .65)
    cursa.gir += Math.min(1.5, canviRasant * 3 + excésVelocitat * .02)
  }

  const diferencia = angleNormal(pendentNou - cursa.angle)
  const enganxat = sostingut && !salta
  const impuls = enganxat ? diferencia * (28 + millores.suspensio * 6) + control * .65 : control * terreny.girAire
  cursa.gir += impuls * pas
  cursa.gir *= Math.exp(-(enganxat ? 6.7 + millores.suspensio : 1.45) * pas)
  cursa.angle = angleNormal(cursa.angle + cursa.gir * pas)

  cursa.vy -= GRAVETAT * pas
  cursa.y += cursa.vy * pas
  const suport = alturaSuport(terreny, cursa.x, cursa.angle)
  if (salta) cursa.y = Math.max(cursa.y, suport + 2)
  cursa.aTerra = cursa.y <= suport + .35
  if (cursa.aTerra) {
    const marge = millores.suspensio * .06
    const angleRelatiu = angleNormal(cursa.angle - pendentNou)
    const limit = sostingut ? 1.58 : 1.05
    if (Math.abs(angleRelatiu) > limit + marge) {
      cursa.y = suport
      cursa.resultat = 'bolcada'
      return
    }
    cursa.y = suport
    const abans = alturaSuport(terreny, cursa.x - .5, cursa.angle)
    const despres = alturaSuport(terreny, cursa.x + .5, cursa.angle)
    const velocitatSuport = (despres - abans) * cursa.vx
    const rebot = !sostingut && cursa.vy < velocitatSuport - 75
      ? Math.min(35, (velocitatSuport - cursa.vy) * (.15 - millores.suspensio * .025)) : 0
    cursa.vy = limita(velocitatSuport + rebot, -140, 140)
  }

  cursa.temps = Math.max(0, cursa.temps - pas)
  for (const peca of cursa.peces) {
    if (cursa.recollides.has(peca.id) || Math.abs(cursa.x - peca.x) > 25 || Math.abs(cursa.y - peca.y) > 27) continue
    cursa.recollides.add(peca.id)
    if (peca.tipus === 'rellotge') {
      cursa.temps += TEMPS_RELLOTGE
      cursa.rellotges += 1
    } else cursa.monedes += VALOR_MONEDA
  }
  if (cursa.x >= terreny.longitud) cursa.resultat = 'meta'
  else if (cursa.temps <= 0) cursa.resultat = 'temps'
}
