export const METES_SALT = { skyjump: 1200, waterhop: 24 }
export const AMPLADA_SALT = 360
export const ALCADA_SALT = 520
export const TEMPS_CEL = 100
export const CARRILS = [76, 180, 284]

export function iniciaCel(id) {
  return {
    id, joc: 'skyjump', x: 180, y: 36, vy: 480, maxim: 36, camera: 0, temps: 0, resultat: null,
    plataformes: Array.from({ length: 20 }, (_, i) => ({
      id: i, x: i === 0 ? 120 : 132 + Math.sin(i * 1.7) * 73,
      y: 20 + i * 74, ample: i < 5 ? 120 : i < 11 ? 100 : 84,
    })),
  }
}

export function avancaCel(estat, direccio, dt) {
  if (estat.resultat) return estat
  const abans = estat.y
  estat.temps += dt
  estat.x += Math.sign(direccio) * 235 * dt
  // Sortir per un costat permet tornar a entrar per l'altre.
  if (estat.x < -16) estat.x = AMPLADA_SALT + 16
  if (estat.x > AMPLADA_SALT + 16) estat.x = -16
  estat.vy -= 1000 * dt
  estat.y += estat.vy * dt
  if (estat.vy <= 0) {
    for (const plataforma of estat.plataformes) {
      if (abans - 16 >= plataforma.y && estat.y - 16 <= plataforma.y
        && estat.x + 12 >= plataforma.x && estat.x - 12 <= plataforma.x + plataforma.ample) {
        estat.y = plataforma.y + 16
        estat.vy = 480
        break
      }
    }
  }
  estat.maxim = Math.max(estat.maxim, estat.y)
  estat.camera = Math.max(estat.camera, estat.maxim - 300)
  if (puntuacioSalt(estat) >= METES_SALT.skyjump) estat.resultat = 'meta'
  else if (estat.y < estat.camera - 35) estat.resultat = 'caiguda'
  else if (estat.temps >= TEMPS_CEL) estat.resultat = 'temps'
  return estat
}

export function iniciaAigua(id, aleatori = Math.random) {
  const nenufars = [1]
  for (let i = 1; i <= METES_SALT.waterhop + 4; i++) {
    const anterior = nenufars[i - 1]
    const opcions = [-1, 0, 1].filter(d => anterior + d >= 0 && anterior + d <= 2)
    nenufars.push(anterior + opcions[Math.min(opcions.length - 1, Math.floor(aleatori() * opcions.length))])
  }
  return { id, joc: 'waterhop', pas: 0, carril: 1, espera: 0, salt: null, nenufars, resultat: null }
}

export const tempsNenufar = pas => Math.max(1.5, 3.2 - pas * .055)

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
      if (estat.salt.a !== estat.nenufars[estat.pas + 1]) estat.resultat = 'aigua'
      else {
        estat.carril = estat.salt.a
        estat.pas++
        estat.espera = 0
        if (estat.pas >= METES_SALT.waterhop) estat.resultat = 'meta'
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
  ? Math.min(METES_SALT.skyjump, Math.max(0, Math.floor(estat.maxim - 36)))
  : estat.pas
