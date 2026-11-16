import assert from 'node:assert/strict'
import { test } from 'node:test'
import { avancaCursa, iniciaCursa, milloresVehicle, recuperaGaratge, TERRENYS, VEHICLES } from './rodes.js'
import { partidaNova, redueix } from './estat.js'

test('en l’aire l’accelerador dóna voltes cap endavant i el fre cap enrere', () => {
  const terreny = TERRENYS[0]
  const cursa = iniciaCursa(terreny, { motor: 0, pneumatics: 0, suspensio: 0, turbo: 0 }, 'test-aire', 'classic')
  cursa.aTerra = false
  cursa.y = 100 // Elevat a l'aire

  // Prémer Accelerador (control = 1): gir ha de ser negatiu (cap endavant / frontflip)
  avancaCursa(cursa, 1, 0.1)
  assert.ok(cursa.gir < 0, `El gir hauria de ser negatiu amb accelerador a l'aire, però és ${cursa.gir}`)

  // Reset i prémer Fre (control = -1): gir ha de ser positiu (cap enrere / backflip)
  cursa.gir = 0
  avancaCursa(cursa, -1, 0.1)
  assert.ok(cursa.gir > 0, `El gir hauria de ser positiu amb fre a l'aire, però és ${cursa.gir}`)
})

test('es pot corregir en sec la rotació a l’aire frenant o accelerant en sentit contrari', () => {
  const terreny = TERRENYS[0]
  const cursa = iniciaCursa(terreny, { motor: 0, pneumatics: 0, suspensio: 0, turbo: 0 }, 'test-correccio', 'classic')
  cursa.aTerra = false
  cursa.y = 100

  // CAS 1: El vehicle està girant fort cap enrere (gir = +4.0 rad/s)
  cursa.gir = 4.0
  // El jugador corregeix prement accelerador (control = 1) durant una fracció de segon
  avancaCursa(cursa, 1, 0.05)
  // Gràcies al fre aeri correctiu, el gir ha d'haver canviat ràpidament de sentit
  assert.ok(cursa.gir < 0, `Accelerant a l'aire hauria de frenar el gir enrere i passar a girar endavant, però és ${cursa.gir}`)

  // CAS 2: El vehicle està girant fort cap endavant (gir = -4.0 rad/s)
  cursa.gir = -4.0
  // El jugador corregeix prement fre (control = -1) durant una fracció de segon
  avancaCursa(cursa, -1, 0.05)
  // Ha de frenar el frontflip i passar a girar enrere
  assert.ok(cursa.gir > 0, `Frenant a l'aire hauria de frenar el gir endavant i passar a girar enrere, però és ${cursa.gir}`)
})

test('quan es deixen anar els pedals a l’aire el gir s’estabilitza i no roda sense fi', () => {
  const terreny = TERRENYS[0]
  const cursa = iniciaCursa(terreny, { motor: 0, pneumatics: 0, suspensio: 0, turbo: 0 }, 'test-estabilitat', 'classic')
  cursa.aTerra = false
  cursa.y = 100
  cursa.gir = 3.5

  // Deixem anar pedals (control = 0) durant 0.35s
  for (let i = 0; i < 42; i++) {
    avancaCursa(cursa, 0, 1 / 120)
  }
  assert.equal(cursa.gir, 0, `Sense prémer pedals el gir s'hauria d'haver estabilitzat a 0, però és ${cursa.gir}`)
})

test('canviar i comprar vehicles al garatge', () => {
  const base = partidaNova()
  assert.equal(base.garatge.vehicle, 'classic')
  assert.deepEqual(base.garatge.vehiclesDesbloquejats, ['classic'])

  // Canviar a un vehicle propi
  const canviat = redueix(base, { tipus: 'canviaVehicleRodes', id: 'classic' })
  assert.equal(canviat.garatge.vehicle, 'classic')

  // Comprar la moto de cros (costa 120 gotes, en tenim 60 inicialment)
  const ric = { ...base, gotes: 200 }
  const comprat = redueix(ric, { tipus: 'compraVehicleRodes', id: 'motocross' })
  assert.equal(comprat.gotes, 80)
  assert.equal(comprat.garatge.vehicle, 'motocross')
  assert.ok(comprat.garatge.vehiclesDesbloquejats.includes('motocross'))
})

test('les millores són independents per a cada vehicle', () => {
  const base = { ...partidaNova(), gotes: 500 }
  // Millorem el motor del cotxe clàssic (vehicle actual per defecte)
  const milloratClassic = redueix(base, { tipus: 'milloraRodes', id: 'motor', vehicle: 'classic' })
  assert.equal(milloresVehicle(milloratClassic.garatge, 'classic').motor, 1)
  assert.equal(milloresVehicle(milloratClassic.garatge, 'motocross').motor, 0, 'La moto ha de continuar buida')

  // Canviem a la moto i la millorem
  const ambMoto = redueix(milloratClassic, { tipus: 'canviaVehicleRodes', id: 'motocross' })
  const milloradaMoto = redueix(ambMoto, { tipus: 'milloraRodes', id: 'motor', vehicle: 'motocross' })
  assert.equal(milloresVehicle(milloradaMoto.garatge, 'classic').motor, 1, 'El cotxe manté les seves millores')
  assert.equal(milloresVehicle(milloradaMoto.garatge, 'motocross').motor, 1, 'La moto ara té la seva pròpia millora')
  assert.equal(milloresVehicle(milloradaMoto.garatge, 'monstertruck').motor, 0, 'El monstertruck continua buit')
})

test('recuperaGaratge migra les millores globals antigues només al cotxe clàssic deixant la moto buida', () => {
  const dadesAntigues = {
    superats: ['prat'],
    vehicle: 'motocross',
    vehiclesDesbloquejats: ['classic', 'motocross'],
    millores: { motor: 3, pneumatics: 3, suspensio: 3, turbo: 3 },
  }
  const recuperat = recuperaGaratge(dadesAntigues)
  // El cotxe clàssic manté el nivell 3
  assert.deepEqual(milloresVehicle(recuperat, 'classic'), {
    motor: 3,
    pneumatics: 3,
    suspensio: 3,
    turbo: 3,
  })
  // La moto de cros comença buida a 0 com ha demanat l'usuari
  assert.deepEqual(milloresVehicle(recuperat, 'motocross'), {
    motor: 0,
    pneumatics: 0,
    suspensio: 0,
    turbo: 0,
  })
})

