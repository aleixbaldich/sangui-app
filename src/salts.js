export const AMPLADA_SALT = 360
export const ALCADA_SALT = 520
export const IMPULS_CEL = 650
export const GRAVETAT_CEL = 1000
export const CARRILS = [76, 180, 284]
export const TRAM_CEL_DIFICIL = 8
export const VELOCITAT_CEL = 235

export const tramCel = punts => 1 + Math.floor(punts / 10)

export function dificultatCel(index) {
  if (tramCel(index - 1) >= TRAM_CEL_DIFICIL) {
    const extra = index - 10 * (TRAM_CEL_DIFICIL - 1) - 1
    const entrada = Math.min(1, extra / 10)
    const progres = extra / (extra + 75)
    return { ample: 52 - 12 * entrada - 9 * progres, salt: 183 + 11 * entrada + 7 * progres,
      separacio: 120 + 13 * entrada + 7 * progres, desplacament: 144 + 12 * entrada + 7 * progres,
      amplitud: 9 + 3 * progres, velocitat: 2.6 + entrada + 1.5 * progres, unSolUs: true }
  }
  const progres = index / (index + 45)
  return { ample: 120 - 76 * progres, salt: 132 + 48 * progres, desplacament: 75 + 35 * progres,
    amplitud: 10 + 18 * progres, velocitat: .9 + 2.4 * progres }
}

function aleatoriCel(estat) {
  estat.llavor = (Math.imul(1664525, estat.llavor) + 1013904223) >>> 0
  return estat.llavor / 4294967296
}

function generaNuvul(estat) {
  const index = ++estat.ultimNuvul
  const dificultat = dificultatCel(index)
  const aleatori = aleatoriCel(estat)
  const desplacament = dificultat.unSolUs
    ? (estat.ultimCentre <= AMPLADA_SALT / 2 ? 1 : -1) * (dificultat.separacio + aleatori * (dificultat.desplacament - dificultat.separacio))
    : (aleatori * 2 - 1) * dificultat.desplacament
  const marge = (dificultat.unSolUs ? 12 : 32) + dificultat.ample / 2
  const centre = Math.max(marge, Math.min(AMPLADA_SALT - marge, estat.ultimCentre + desplacament))
  estat.ultimaAltura += dificultat.salt
  estat.ultimCentre = centre
  const baseX = centre - dificultat.ample / 2
  estat.plataformes.push({ id: index, x: baseX, baseX, y: estat.ultimaAltura, ample: dificultat.ample,
    mobil: dificultat.unSolUs ? index % 2 === 0 : index >= 10 && index % 3 === 0,
    fragil: dificultat.unSolUs || (index >= 20 && index % 5 === 0),
    amplitud: dificultat.amplitud, velocitat: dificultat.velocitat, fase: aleatoriCel(estat) * Math.PI * 2,
    trepitjat: false, trencat: false })
}

export function iniciaCel(id, llavor = Math.floor(Math.random() * 4294967296)) {
  const estat = {
    id, joc: 'skyjump', x: 180, y: 36, vy: IMPULS_CEL, maxim: 36, camera: 0, temps: 0, punts: 0, resultat: null,
    llavor: llavor >>> 0, ultimNuvul: 0, ultimCentre: 180, ultimaAltura: 20,
    plataformes: [{ id: 0, x: 120, baseX: 120, y: 20, ample: 120, trepitjat: true }],
  }
  while (estat.ultimaAltura < ALCADA_SALT + 120) generaNuvul(estat)
  return estat
}

export function avancaCel(estat, direccio, dt) {
  if (estat.resultat) return estat
  const abans = estat.y
  estat.temps += dt
  for (const plataforma of estat.plataformes) {
    if (plataforma.mobil) plataforma.x = Math.max(12, Math.min(348 - plataforma.ample,
      plataforma.baseX + Math.sin(estat.temps * plataforma.velocitat + plataforma.fase) * plataforma.amplitud))
    if (plataforma.desfeta !== undefined) plataforma.desfeta += dt
  }
  estat.x += Math.sign(direccio) * VELOCITAT_CEL * dt
  // Sortir per un costat permet tornar a entrar per l'altre.
  if (estat.x < -16) estat.x = AMPLADA_SALT + 16
  if (estat.x > AMPLADA_SALT + 16) estat.x = -16
  estat.vy -= GRAVETAT_CEL * dt
  estat.y += estat.vy * dt
  if (estat.vy <= 0) {
    for (const plataforma of estat.plataformes) {
      if (!plataforma.trencat && abans - 16 >= plataforma.y && estat.y - 16 <= plataforma.y
        && estat.x + 12 >= plataforma.x && estat.x - 12 <= plataforma.x + plataforma.ample) {
        estat.y = plataforma.y + 16
        estat.vy = IMPULS_CEL
        if (!plataforma.trepitjat) {
          plataforma.trepitjat = true
          estat.punts++
        }
        if (plataforma.fragil) { plataforma.trencat = true; plataforma.desfeta = 0 }
        break
      }
    }
  }
  estat.maxim = Math.max(estat.maxim, estat.y)
  estat.camera = Math.max(estat.camera, estat.maxim - 300)
  estat.plataformes = estat.plataformes.filter(p => p.y >= estat.camera - 80 && (p.desfeta === undefined || p.desfeta < .45))
  while (estat.ultimaAltura < estat.camera + ALCADA_SALT + 120) generaNuvul(estat)
  if (estat.y < estat.camera - 35) estat.resultat = 'caiguda'
  return estat
}

export function iniciaAigua(id, aleatori = Math.random) {
  const estat = { id, joc: 'waterhop', pas: 0, carril: 1, espera: 0, salt: null,
    nenufars: [{ id: 0, carril: 1 }], aleatori, resultat: null }
  generaNenufars(estat)
  return estat
}

function generaNenufars(estat) {
  while (estat.nenufars.at(-1).id < estat.pas + 5) {
    const anterior = estat.nenufars.at(-1)
    const opcions = [-1, 0, 1].filter(d => anterior.carril + d >= 0 && anterior.carril + d <= 2)
    const desplacament = opcions[Math.min(opcions.length - 1, Math.floor(estat.aleatori() * opcions.length))]
    estat.nenufars.push({ id: anterior.id + 1, carril: anterior.carril + desplacament })
  }
  estat.nenufars = estat.nenufars.filter(nenufar => nenufar.id >= estat.pas - 1)
}

// El temps disminueix sempre, apropant-se a mig segon sense fer salts impossibles.
export const tempsNenufar = pas => .5 + 2.7 / (1 + pas / 18)

export const properNenufar = estat => estat.nenufars.find(nenufar => nenufar.id === estat.pas + 1)

export function saltaAigua(estat, direccio) {
  if (estat.resultat || estat.salt || ![-1, 0, 1].includes(direccio)) return false
  estat.salt = { de: estat.carril, a: estat.carril + direccio, progres: 0 }
  return true
}

export function avancaAigua(estat, dt) {
  if (estat.resultat) return estat
  if (estat.salt) {
    estat.salt.progres = Math.min(1, estat.salt.progres + dt / .38)
    if (estat.salt.progres >= 1) {
      if (estat.salt.a !== properNenufar(estat).carril) estat.resultat = 'aigua'
      else {
        estat.carril = estat.salt.a
        estat.pas++
        estat.espera = 0
        generaNenufars(estat)
      }
      estat.salt = null
    }
  } else {
    estat.espera += dt
    if (estat.espera >= tempsNenufar(estat.pas)) estat.resultat = 'enfonsat'
  }
  return estat
}

export const puntuacioSalt = estat => estat.joc === 'skyjump'
  ? estat.punts
  : estat.pas

export const premiSalt = punts => ({ gotes: punts, experiencia: Math.min(30, Math.floor(punts / 5) * 5) })
