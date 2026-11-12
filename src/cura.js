export const ENERGIA_PER_MINUT = 5
export const COST_JOC = { cursa: 10, puzle: 10 }
const MINUT = 60_000
const AVORRIMENT = 4 * 60 * MINUT
const ALEGRIA = 15 * MINUT
const limita = valor => Math.max(0, Math.min(100, valor))

export function curaNova(ara = Date.now()) {
  return { dormint: false, actualitzat: ara, ultimaDiversio: ara, ultimaAlegria: 0, sons: false }
}

export function recuperaCura(dades, ara = Date.now()) {
  const instant = (valor, defecte) => Number.isSafeInteger(valor) && valor >= 0 ? Math.min(valor, ara) : defecte
  return {
    dormint: dades?.dormint === true,
    actualitzat: instant(dades?.actualitzat, ara),
    ultimaDiversio: instant(dades?.ultimaDiversio, ara),
    ultimaAlegria: instant(dades?.ultimaAlegria, 0),
    sons: dades?.sons === true,
  }
}

// Fem servir dates: el descans també compta amb la pestanya o l'app tancades.
export function actualitzaCura(partida, ara = Date.now()) {
  const minuts = Math.max(0, ara - partida.cura.actualitzat) / MINUT
  if (!minuts) return partida
  return {
    ...partida,
    aigua: limita(partida.aigua - minuts / 5),
    energia: limita(partida.energia + (partida.cura.dormint ? minuts * ENERGIA_PER_MINUT : 0)),
    cura: { ...partida.cura, actualitzat: ara },
  }
}

export function potJugar(partida, joc) {
  return Boolean(COST_JOC[joc] && !partida.cura.dormint && partida.energia >= COST_JOC[joc])
}

export function estatMascota(partida, ara = Date.now()) {
  if (partida.cura.dormint) return 'dormint'
  if (partida.aigua < 35) return 'assedegat'
  if (partida.energia < 25) return 'cansat'
  if (partida.cura.ultimaAlegria > 0 && ara - partida.cura.ultimaAlegria < ALEGRIA) return 'content'
  if (ara - partida.cura.ultimaDiversio >= AVORRIMENT) return 'avorrit'
  return 'actiu'
}
