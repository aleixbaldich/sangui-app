import { VALOR_GOTA_CIRCUIT } from './contingut.js'

export const TERRENYS = [
  { id: 'prat', nom: 'Prat', detall: 'Turons suaus', longitud: 1550, temps: 17, ones: [34, 11, 6], escales: [104, 55, 27], fase: .2, adherencia: 1, girAire: 14, colors: ['#bce9f7', '#e6f7d2', '#8bbb8c', '#67a65f', '#aa7755', '#8b5a44'] },
  { id: 'neu', nom: 'Neu', detall: 'Baixades relliscoses', longitud: 1770, temps: 17, ones: [43, 13, 6], escales: [108, 57, 25], fase: 1.7, adherencia: .75, girAire: 15, colors: ['#b1d7f3', '#e9f8ff', '#a6c3dc', '#f3fbff', '#90adc7', '#6383a4'] },
  { id: 'fang', nom: 'Fang', detall: 'Pujades lentes i fondals', longitud: 1880, temps: 17, ones: [53, 17, 7], escales: [122, 57, 26], fase: 3.8, adherencia: .83, girAire: 16, colors: ['#edd1ac', '#ffe5b9', '#bf9474', '#b99c72', '#9b6752', '#73463d'] },
  { id: 'asfalt', nom: 'Asfalt', detall: 'Ràpid entre desnivells', longitud: 2020, temps: 18, ones: [55, 17, 6], escales: [117, 60, 23], fase: 5.3, adherencia: 1.07, girAire: 21, colors: ['#c8c7e9', '#ffe0bc', '#aca4bc', '#a9a5ac', '#626775', '#464952'] },
  { id: 'sorra', nom: 'Sorra', detall: 'Dunes i salts llargs', longitud: 2160, temps: 20, ones: [82, 39, 9], escales: [114, 64, 28], fase: 7.2, adherencia: .8, girAire: 18, colors: ['#f7c59e', '#fff0c0', '#dda274', '#eeb66e', '#c48d59', '#9e6a45'] },
]

export const VEHICLES = [
  {
    id: 'classic',
    nom: '4x4 Clàssic',
    descripcio: 'El cotxe vermell d’en Sangui. Equilibrat i de conducció fiable.',
    preu: 0,
    rodaR: 10,
    rodaX: 23,
    alçada: 17,
    girMult: 1.0,
    velocitatMult: 1.0,
    stats: { velocitat: 3, potencia: 3, salt: 3, gir: 3 },
  },
  {
    id: 'motocross',
    nom: 'Moto de Cros',
    descripcio: 'Molt lleugera i àgil. Fa voltes a l’aire amb gran facilitat.',
    preu: 120,
    rodaR: 10,
    rodaX: 20,
    alçada: 15,
    girMult: 1.45,
    velocitatMult: 1.06,
    stats: { velocitat: 4, potencia: 3, salt: 5, gir: 5 },
  },
  {
    id: 'monstertruck',
    nom: 'Monster Truck',
    descripcio: 'Rodes gegants i suspensió alta. Supera turons i pendents durs.',
    preu: 250,
    rodaR: 13,
    rodaX: 25,
    alçada: 22,
    girMult: 0.85,
    velocitatMult: 1.08,
    stats: { velocitat: 3, potencia: 5, salt: 4, gir: 2 },
  },
  {
    id: 'esportiu',
    nom: 'Fórmula Sangui',
    descripcio: 'Aerodinàmic i veloç. Domina les rectes a tota velocitat.',
    preu: 400,
    rodaR: 9,
    rodaX: 26,
    alçada: 14,
    girMult: 0.95,
    velocitatMult: 1.25,
    stats: { velocitat: 5, potencia: 4, salt: 2, gir: 3 },
  },
]

export const MILLORES_RODES = [
  { id: 'motor', nom: 'Motor', detall: 'Accelera més ràpid i guanya velocitat.', icona: 'energia' },
  { id: 'pneumatics', nom: 'Pneumàtics', detall: 'Millora l’adherència a les pujades.', icona: 'roda' },
  { id: 'suspensio', nom: 'Suspensió', detall: 'Recupera l’equilibri més ràpid en aterrar.', icona: 'molles' },
  { id: 'turbo', nom: 'Turbo / Aire', detall: 'Gira més ràpid per fer voltes a l’aire.', icona: 'estrella' },
]

export const PREUS_RODES = [80, 150, 260]
export const VALOR_GOTA = VALOR_GOTA_CIRCUIT
export const TEMPS_RELLOTGE = 5
const RECOLLIBLES = 20
const POSICIONS_RELLOTGES = [4, 10, 16]
export const MAX_GOTES_RODES = (RECOLLIBLES - POSICIONS_RELLOTGES.length) * VALOR_GOTA
const GRAVETAT = 315
const RODA = 24
const ALÇADA_COTXE = 17
const VELOCITAT_CIM = 105

const limita = (x, min, max) => Math.max(min, Math.min(max, x))
const angleNormal = (a) => Math.atan2(Math.sin(a), Math.cos(a))

export function milloresVehicleBuides() {
  return { motor: 0, pneumatics: 0, suspensio: 0, turbo: 0 }
}

export function milloresVehicle(garatge, vehicleId = 'classic') {
  if (!garatge) return milloresVehicleBuides()
  const dades = garatge.millores
  // Si té el format antic pla { motor, pneumatics, ... }
  if (dades && typeof dades === 'object' && ('motor' in dades || 'pneumatics' in dades)) {
    if (vehicleId === 'classic') {
      return {
        motor: dades.motor ?? 0,
        pneumatics: dades.pneumatics ?? 0,
        suspensio: dades.suspensio ?? 0,
        turbo: dades.turbo ?? 0,
      }
    }
    return milloresVehicleBuides()
  }

  const vMillores = dades?.[vehicleId]
  return {
    motor: vMillores?.motor ?? 0,
    pneumatics: vMillores?.pneumatics ?? 0,
    suspensio: vMillores?.suspensio ?? 0,
    turbo: vMillores?.turbo ?? 0,
  }
}

export function garatgeNou() {
  const millores = {}
  for (const v of VEHICLES) {
    millores[v.id] = milloresVehicleBuides()
  }
  return {
    superats: [],
    millores,
    vehicle: 'classic',
    vehiclesDesbloquejats: ['classic'],
    recordsDistancia: {},
  }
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

  const dadesMillores = dades?.millores
  const esFormatAntic = dadesMillores && typeof dadesMillores === 'object' && ('motor' in dadesMillores || 'pneumatics' in dadesMillores)
  if (esFormatAntic) {
    // Si les dades venien del format global compartit, les millores antigues es queden al cotxe clàssic, deixant la moto i la resta buits
    for (const { id } of MILLORES_RODES) {
      const nivell = dadesMillores[id]
      if (Number.isInteger(nivell)) base.millores.classic[id] = limita(nivell, 0, PREUS_RODES.length)
    }
  } else if (dadesMillores && typeof dadesMillores === 'object') {
    for (const v of VEHICLES) {
      const milloresV = dadesMillores[v.id]
      if (milloresV && typeof milloresV === 'object') {
        for (const { id } of MILLORES_RODES) {
          const nivell = milloresV[id]
          if (Number.isInteger(nivell)) base.millores[v.id][id] = limita(nivell, 0, PREUS_RODES.length)
        }
      }
    }
  }

  if (typeof dades?.vehicle === 'string' && VEHICLES.some(v => v.id === dades.vehicle)) {
    base.vehicle = dades.vehicle
  }
  if (Array.isArray(dades?.vehiclesDesbloquejats)) {
    base.vehiclesDesbloquejats = [...new Set(['classic', ...dades.vehiclesDesbloquejats.filter(id => VEHICLES.some(v => v.id === id))])]
  }
  if (typeof dades?.recordsDistancia === 'object' && dades.recordsDistancia !== null) {
    base.recordsDistancia = dades.recordsDistancia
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

function alturaSuport(terreny, x, angle, vehicle = VEHICLES[0]) {
  const rodaX = vehicle?.rodaX ?? RODA
  const alçada = vehicle?.alçada ?? ALÇADA_COTXE
  const dx = rodaX * Math.cos(angle)
  const dy = rodaX * Math.sin(angle)
  return Math.max(alturaTerreny(terreny, x + dx) - dy, alturaTerreny(terreny, x - dx) + dy) + alçada
}

export function iniciaCursa(terreny, millores, id, vehicleId = 'classic') {
  const vehicle = VEHICLES.find(v => v.id === vehicleId) ?? VEHICLES[0]
  const milloresReals = millores && ('motor' in millores) ? millores : (millores?.[vehicle.id] ?? milloresVehicleBuides())
  const x = 45
  const peces = []
  for (let i = 0; i < RECOLLIBLES; i++) {
    const posicio = 145 + (terreny.longitud - 285) * i / (RECOLLIBLES - 1)
    const tipus = POSICIONS_RELLOTGES.includes(i) ? 'rellotge' : 'gota'
    peces.push({ id: i, tipus, x: posicio, y: alturaTerreny(terreny, posicio) + (tipus === 'rellotge' ? 27 : 21) })
  }
  return {
    id, terreny, millores: milloresReals, vehicle, peces, x, y: alturaSuport(terreny, x, 0, vehicle), angle: 0,
    vx: 0, vy: 0, gir: 0, aTerra: true, temps: terreny.temps, gotes: 0, rellotges: 0,
    recollides: new Set(), resultat: null,
    rotacioAire: 0, trucsGotes: 0, ultimTruc: null, distanciaMax: x,
  }
}

export function avancaCursa(cursa, control, pas) {
  if (cursa.resultat) return
  const { terreny, millores, vehicle = VEHICLES[0] } = cursa
  const adherencia = terreny.adherencia + (millores.pneumatics ?? 0) * .12
  const pendent = angleTerreny(terreny, cursa.x)
  const velMult = vehicle.velocitatMult ?? 1
  const sostingut = cursa.aTerra

  if (sostingut) {
    const acceleracio = control > 0
      ? (112 + 18 * (millores.motor ?? 0)) * velMult
      : control < 0 ? (cursa.vx > 4 ? -195 : -80) : 0
    const fre = control < 0 && cursa.vx > 4
    const traccio = adherencia * (fre ? 1.2 : 1)
    cursa.vx += (acceleracio * traccio - 82 * Math.sin(pendent) - cursa.vx * .47) * pas
  } else {
    cursa.vx += (control * 12 - cursa.vx * .2) * pas
  }

  cursa.vx = limita(cursa.vx, -49, (138 + 15 * (millores.motor ?? 0)) * velMult)
  if (sostingut && !control && Math.abs(cursa.vx) < 2 && Math.abs(pendent) < .065) cursa.vx = 0
  cursa.x += cursa.vx * pas
  cursa.distanciaMax = Math.max(cursa.distanciaMax || 0, cursa.x)
  if (cursa.x < 27) {
    cursa.x = 27
    cursa.vx = Math.max(0, cursa.vx)
  }

  const pendentNou = angleTerreny(terreny, cursa.x)
  const pendentDavant = angleTerreny(terreny, cursa.x + (vehicle.rodaX ?? RODA) * 1.4)
  const canviRasant = pendentNou - pendentDavant
  const excésVelocitat = cursa.vx - VELOCITAT_CIM - (millores.suspensio ?? 0) * 2
  const salta = sostingut && pendentNou > .05 && canviRasant > .10 && excésVelocitat > 0
  if (salta) {
    cursa.vy = Math.max(cursa.vy, cursa.vx * Math.sin(pendentNou) + 84 + excésVelocitat * .65)
    cursa.gir += Math.min(1.5, canviRasant * 3 + excésVelocitat * .02)
  }

  const enganxat = sostingut && !salta
  if (enganxat) {
    const diferencia = angleNormal(pendentNou - cursa.angle)
    const impuls = diferencia * (28 + (millores.suspensio ?? 0) * 6) + control * .65
    cursa.gir += impuls * pas
    cursa.gir *= Math.exp(-(6.7 + (millores.suspensio ?? 0)) * pas)
    cursa.rotacioAire = 0
  } else {
    // EN L'AIRE (Controls estil Hill Climb Racing amb correcció activa i maniobrabilitat):
    // Accelerador (control > 0): inclina cap endavant (frontflip / morro avall, gir < 0)
    // Fre (control < 0): inclina cap enrere (backflip / morro amunt, gir > 0)
    const girMult = vehicle.girMult ?? 1
    const potGir = (34 + (millores.turbo ?? 0) * 5) * girMult
    const girMax = (5.0 + (millores.turbo ?? 0) * 0.4) * girMult

    if (control === 0) {
      // Quan es deixen anar els pedals, el vehicle estabilitza el gir ràpidament per no seguir rodant sense fi
      cursa.gir *= Math.exp(-10.0 * pas)
      if (Math.abs(cursa.gir) < 0.20) cursa.gir = 0
    } else {
      // Comprovar si el control s'oposa a la direcció de gir actual per permetre corregir en sec:
      // Si està rodant cap enrere (gir > 0) i s'accelera (control > 0), o si roda cap endavant (gir < 0) i es frena (control < 0)
      const oposat = (control > 0 && cursa.gir > 0) || (control < 0 && cursa.gir < 0)
      if (oposat) {
        // Fre aeri d'alta reactivitat: talla en sec el gir contrari i corregeix la trajectòria
        cursa.gir *= Math.exp(-16.0 * pas)
        cursa.gir += (-control * potGir * 3.5) * pas
      } else {
        // Rotació normal en la direcció de la comanda
        cursa.gir += (-control * potGir) * pas
        cursa.gir *= Math.exp(-2.2 * pas)
      }
      cursa.gir = limita(cursa.gir, -girMax, girMax)
    }

    cursa.rotacioAire = (cursa.rotacioAire || 0) + cursa.gir * pas
  }

  cursa.angle = angleNormal(cursa.angle + cursa.gir * pas)

  cursa.vy -= GRAVETAT * pas
  cursa.y += cursa.vy * pas
  const suport = alturaSuport(terreny, cursa.x, cursa.angle, vehicle)
  if (salta) cursa.y = Math.max(cursa.y, suport + 2)
  cursa.aTerra = cursa.y <= suport + .35
  if (cursa.aTerra) {
    const marge = (millores.suspensio ?? 0) * .06
    const angleRelatiu = angleNormal(cursa.angle - pendentNou)
    const limit = sostingut ? 1.58 : 1.15
    if (Math.abs(angleRelatiu) > limit + marge) {
      cursa.y = suport
      cursa.resultat = 'bolcada'
      return
    }

    // Aterratge segur: comprovar si s'ha fet una volta completa a l'aire (flip)
    if (!sostingut && Math.abs(cursa.rotacioAire) >= 5.5) {
      const voltes = Math.floor(Math.abs(cursa.rotacioAire) / (2 * Math.PI - 0.6))
      if (voltes >= 1) {
        const nom = cursa.rotacioAire < 0 ? 'Volta cap endavant' : 'Volta cap enrere'
        const bonus = voltes * 5
        cursa.trucsGotes = (cursa.trucsGotes || 0) + bonus
        cursa.ultimTruc = { id: (Date.now() + Math.random()).toString(), nom, bonus, text: `${nom}! +${bonus} gotes`, ara: Date.now() }
      }
    }
    cursa.rotacioAire = 0

    cursa.y = suport
    const abans = alturaSuport(terreny, cursa.x - .5, cursa.angle, vehicle)
    const despres = alturaSuport(terreny, cursa.x + .5, cursa.angle, vehicle)
    const velocitatSuport = (despres - abans) * cursa.vx
    const rebot = !sostingut && cursa.vy < velocitatSuport - 75
      ? Math.min(35, (velocitatSuport - cursa.vy) * (.15 - (millores.suspensio ?? 0) * .025)) : 0
    cursa.vy = limita(velocitatSuport + rebot, -140, 140)
  }

  cursa.temps = Math.max(0, cursa.temps - pas)
  for (const peca of cursa.peces) {
    if (cursa.recollides.has(peca.id) || Math.abs(cursa.x - peca.x) > 25 || Math.abs(cursa.y - peca.y) > 27) continue
    cursa.recollides.add(peca.id)
    if (peca.tipus === 'rellotge') {
      cursa.temps += TEMPS_RELLOTGE
      cursa.rellotges += 1
    } else cursa.gotes += VALOR_GOTA
  }
  if (cursa.x >= terreny.longitud) cursa.resultat = 'meta'
  else if (cursa.temps <= 0) cursa.resultat = 'temps'
}
