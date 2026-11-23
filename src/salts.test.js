import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ALCADA_SALT, avancaAigua, avancaCel, dificultatCel, GRAVETAT_CEL, IMPULS_CEL, iniciaAigua, iniciaCel, premiSalt, properNenufar, puntuacioSalt,
  saltaAigua, tempsNenufar, tramCel, TRAM_CEL_DIFICIL, VELOCITAT_CEL } from './salts.js'
import { partidaNova, recuperaPartida, redueix } from './estat.js'

test('Sky Jump compta cada núvol nou una vegada i manté la càmera', () => {
  const joc = iniciaCel('cel', 1)
  const nuvol = joc.plataformes[1]
  function aterra() {
    joc.x = nuvol.x + nuvol.ample / 2
    joc.y = nuvol.y + 17
    joc.vy = -100
    avancaCel(joc, 0, 1 / 60)
  }
  aterra()
  assert.equal(joc.vy, IMPULS_CEL)
  assert.equal(puntuacioSalt(joc), 1)
  aterra()
  assert.equal(puntuacioSalt(joc), 1)
  joc.camera = 100
  avancaCel(joc, 0, 1 / 120)
  assert.ok(joc.camera >= 100)
  joc.x = -17
  avancaCel(joc, -1, 1 / 120)
  assert.ok(joc.x > 360)
})

test('Sky Jump fa salts més alts amb poques plataformes a la pantalla', () => {
  const joc = iniciaCel('altura', 1)
  assert.ok(joc.plataformes.filter(p => p.y >= 0 && p.y <= ALCADA_SALT).length <= 5)
  joc.plataformes = [joc.plataformes[0]]
  for (let i = 0; i < 90; i++) avancaCel(joc, 0, 1 / 120)
  assert.ok(joc.maxim - 36 > 200, 'El salt puja més de 200 unitats des del punt inicial')
})

test('Sky Jump continua després de 1.200 m i de 100 segons sense acumular plataformes', () => {
  for (const llavor of [1, 42, 702]) {
    const joc = iniciaCel('infinit', llavor)
    let objectiu = 1
    for (let i = 0; i < 120 * 240 && !joc.resultat && joc.punts < 160; i++) {
      const desti = joc.plataformes.find(p => p.id === objectiu)
      assert.ok(desti, 'La següent plataforma és visible i està generada')
      if (tramCel(joc.punts) >= TRAM_CEL_DIFICIL) assert.equal(desti.fragil, true)
      const centre = desti.x + desti.ample / 2
      const baixava = joc.vy < 0
      avancaCel(joc, Math.abs(joc.x - centre) < 2 ? 0 : Math.sign(centre - joc.x), 1 / 120)
      if (baixava && joc.vy > 0) {
        const tocat = joc.plataformes.find(p => p.y + 16 === joc.y)
        if (tramCel(tocat.id - 1) >= TRAM_CEL_DIFICIL) assert.equal(tocat.trencat, true)
        objectiu = tocat.id + 1
      }
      assert.ok(joc.plataformes.length < 9)
    }
    assert.equal(joc.resultat, null)
    assert.equal(joc.punts, 160)
    assert.ok(joc.temps > 100)
    assert.ok(joc.maxim > 1200)
    assert.ok(!joc.plataformes.some(p => p.id === 0))
    assert.ok(joc.plataformes.some(p => p.mobil))
  }
})

test('el tram 8 obre la zona de núvols d’un sol ús i el tram 9 augmenta la separació', () => {
  const abans = dificultatCel(70)
  const tram8 = dificultatCel(71)
  const tram9 = dificultatCel(81)
  assert.equal(tramCel(70), TRAM_CEL_DIFICIL)
  assert.equal(tramCel(80), 9)
  assert.equal(abans.unSolUs, undefined)
  assert.ok(tram8.unSolUs && tram9.unSolUs)
  assert.ok(tram9.ample < tram8.ample && tram8.ample < abans.ample)
  assert.ok(tram8.salt > abans.salt + 20 && tram9.salt > tram8.salt + 10)
  assert.ok(tram8.separacio > abans.desplacament && tram9.separacio > tram8.separacio)

  const tard = dificultatCel(5000)
  const arribada = (IMPULS_CEL + Math.sqrt(IMPULS_CEL ** 2 - 2 * GRAVETAT_CEL * tard.salt)) / GRAVETAT_CEL
  assert.ok(tard.desplacament + tard.amplitud < arribada * VELOCITAT_CEL)
})

test('la dificultat augmenta amb salts possibles i els núvols fràgils es desfan', () => {
  const inici = dificultatCel(1)
  const mig = dificultatCel(50)
  const alt = dificultatCel(500)
  assert.ok(inici.ample > mig.ample && mig.ample > alt.ample)
  assert.ok(inici.salt < mig.salt && mig.salt < alt.salt)
  assert.ok(alt.salt < IMPULS_CEL ** 2 / (2 * GRAVETAT_CEL))
  assert.ok(alt.velocitat > mig.velocitat && mig.velocitat > inici.velocitat)
  const joc = iniciaCel('fragil', 1)
  const nuvol = joc.plataformes[1]
  nuvol.fragil = true
  joc.x = nuvol.x + nuvol.ample / 2; joc.y = nuvol.y + 17; joc.vy = -100
  avancaCel(joc, 0, 1 / 60)
  assert.equal(nuvol.trencat, true)
  assert.equal(joc.punts, 1)
  joc.y = nuvol.y + 17; joc.vy = -100
  avancaCel(joc, 0, 1 / 60)
  assert.ok(joc.vy < 0)
  assert.equal(joc.punts, 1)
  for (let i = 0; i < 60; i++) avancaCel(joc, 0, 1 / 120)
  assert.ok(!joc.plataformes.includes(nuvol))
})

test('Sky Jump acaba en caure i conserva punts, rècord i recompensa sense duplicar-la', () => {
  const joc = iniciaCel('caiguda')
  joc.y = -40; joc.vy = -100
  avancaCel(joc, 0, 1 / 120)
  assert.equal(joc.resultat, 'caiguda')
  const iniciada = redueix(partidaNova(), { tipus: 'iniciaJoc', joc: 'skyjump', id: 'run' })
  const ordre = { tipus: 'resultatSalt', joc: 'skyjump', id: 'run', puntuacio: 17 }
  const final = redueix(iniciada, ordre)
  assert.equal(final.gotes, iniciada.gotes + 17)
  assert.equal(final.experiencia, 15)
  assert.equal(final.experienciaSkyJump, 15)
  assert.equal(final.records.skyjump, 17)
  assert.equal(redueix(final, ordre), final)
  assert.equal(redueix(partidaNova(), ordre).gotes, 60)
  assert.deepEqual(premiSalt(0), { gotes: 0, experiencia: 0 })
  assert.deepEqual(premiSalt(4), { gotes: 4, experiencia: 0 })
  assert.deepEqual(premiSalt(100), { gotes: 100, experiencia: 30 })
  const recuperada = recuperaPartida({ getItem: () => JSON.stringify({ ...final, experiencia: undefined }) })
  assert.equal(recuperada.experiencia, 15)
})

test('els rècords en punts de Sky Jump no tenen el límit antic de metres', () => {
  const iniciada = redueix(partidaNova(), { tipus: 'iniciaJoc', joc: 'skyjump', id: 'llarga' })
  const final = redueix(iniciada, { tipus: 'resultatSalt', joc: 'skyjump', id: 'llarga', puntuacio: 1500 })
  const recuperada = recuperaPartida({ getItem: () => JSON.stringify(final) })
  assert.equal(recuperada.records.skyjump, 1500)
  assert.equal(recuperada.gotes, 1560)
  assert.equal(recuperada.experiencia, 30)
})

test('Water Hop continua indefinidament després de 24 salts i només conserva els nenúfars propers', () => {
  for (const aleatori of [() => 0, () => .5, () => .99]) {
    const joc = iniciaAigua('aigua', aleatori)
    for (let i = 0; i < 1000; i++) {
      const proper = properNenufar(joc)
      assert.ok(proper.carril >= 0 && proper.carril <= 2)
      assert.ok(saltaAigua(joc, proper.carril - joc.carril))
      assert.equal(saltaAigua(joc, 0), false)
      for (let frame = 0; frame < 48; frame++) avancaAigua(joc, 1 / 120)
      assert.equal(joc.resultat, null)
      assert.equal(puntuacioSalt(joc), i + 1)
      assert.ok(joc.nenufars.length <= 7)
    }
    assert.ok(!joc.nenufars.some(n => n.id === 0))
  }
})

test('Water Hop redueix el temps amb cada salt i encara permet reaccionar', () => {
  assert.equal(tempsNenufar(0), 3.2)
  for (let i = 1; i <= 1000; i++) {
    assert.ok(tempsNenufar(i) < tempsNenufar(i - 1))
    assert.ok(tempsNenufar(i) > .5)
  }
  const joc = iniciaAigua('temps', () => .5)
  for (let i = 0; i < 100; i++) {
    saltaAigua(joc, properNenufar(joc).carril - joc.carril)
    for (let frame = 0; frame < 48; frame++) avancaAigua(joc, 1 / 120)
  }
  for (let i = 0; i < 120; i++) avancaAigua(joc, 1 / 120)
  assert.equal(joc.resultat, 'enfonsat')
  assert.equal(joc.pas, 100)
})

test('Water Hop premia cada salt una vegada i desa rècords de més de 24 salts', () => {
  const iniciada = redueix(partidaNova(), { tipus: 'iniciaJoc', joc: 'waterhop', id: 'aigua' })
  const ordre = { tipus: 'resultatSalt', joc: 'waterhop', id: 'aigua', puntuacio: 150 }
  const guanyada = redueix(iniciada, ordre)
  assert.equal(guanyada.gotes, 210)
  assert.equal(guanyada.experiencia, 30)
  assert.equal(guanyada.experienciaWaterHop, 30)
  assert.equal(redueix(guanyada, ordre), guanyada)
  assert.equal(redueix(iniciada, { ...ordre, puntuacio: -1 }), iniciada)
  assert.equal(redueix(iniciada, { ...ordre, puntuacio: Infinity }), iniciada)
  const recuperada = recuperaPartida({ getItem: () => JSON.stringify({ ...guanyada, experiencia: undefined }) })
  assert.equal(recuperada.records.waterhop, 150)
  assert.equal(recuperada.experiencia, 30)
})

test('Water Hop falla si es tria aigua o si el nenúfar s’enfonsa', () => {
  const error = iniciaAigua('error', () => 0)
  saltaAigua(error, 1)
  for (let i = 0; i < 48; i++) avancaAigua(error, 1 / 120)
  assert.equal(error.resultat, 'aigua')
  assert.equal(error.pas, 0)
  const lent = iniciaAigua('lent')
  for (let i = 0; i < 400; i++) avancaAigua(lent, 1 / 120)
  assert.equal(lent.resultat, 'enfonsat')
})

test('no es pot jugar dormint, amb poca energia ni cobrar intents inexistents', () => {
  for (const joc of ['skyjump', 'waterhop']) {
    const nova = partidaNova()
    const iniciada = redueix(nova, { tipus: 'iniciaJoc', joc, id: joc })
    assert.equal(iniciada.energia, 90)
    assert.equal(redueix(iniciada, { tipus: 'iniciaJoc', joc, id: joc }).energia, 90)
    assert.equal(redueix({ ...nova, energia: 9 }, { tipus: 'iniciaJoc', joc, id: 'poca-energia' }).energia, 9)
    assert.equal(redueix(nova, { tipus: 'resultatSalt', joc, id: joc, puntuacio: 10 }), nova)
    assert.equal(redueix({ ...nova, cura: { ...nova.cura, dormint: true } }, { tipus: 'iniciaJoc', joc, id: 'dorm' }).energia, 100)
  }
})

test('els desats antics conserven compres i XP i separen els metres antics dels punts nous', () => {
  const antiga = { ...partidaNova(), gotes: 28, experiencia: 60, versioSkyJump: undefined,
    versioWaterHop: undefined, experienciaWaterHop: undefined,
    records: { skyjump: 1200, waterhop: 24 }, jocs: { cursa: 2, puzle: 1, waterhop: 2 } }
  const recuperada = recuperaPartida({ getItem: () => JSON.stringify(antiga) })
  assert.equal(recuperada.gotes, 28)
  assert.equal(recuperada.experiencia, 60)
  assert.equal(recuperada.records.skyjump, 0)
  assert.equal(recuperada.records.waterhop, 24)
  assert.equal(recuperada.experienciaWaterHop, 30)
  const fallback = recuperaPartida({ getItem: () => JSON.stringify({ ...recuperada, experiencia: undefined }) })
  assert.equal(fallback.experiencia, 70)
})
