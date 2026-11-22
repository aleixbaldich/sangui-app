import { IDS_JOCS_NOUS } from './jocsNous.js'

export const ENERGIA_PER_MINUT = 5
export const ENERGIA_DESPERT_PER_HORA = 5
export const ENERGIA_MINIMA_DESPERT = 10
export const DURADA_CONSUM = 2200
export const COST_JOC = { cursa: 10, puzle: 10, skyjump: 10, waterhop: 10,
  ...Object.fromEntries(IDS_JOCS_NOUS.map(joc => [joc, 10])) }
export const PROVISIONS = [
  { id: 'aigua', nom: 'Aigua', preu: 3, nivell: 'aigua', quantitat: 50, icona: 'ampolla', color: 'blau' },
  { id: 'poma', nom: 'Poma', preu: 5, nivell: 'menjar', quantitat: 40, icona: 'menjar', color: 'verd' },
  { id: 'entrepa', nom: 'Entrepà', preu: 8, nivell: 'menjar', quantitat: 70, icona: 'entrepa', color: 'groc' },
  { id: 'energetica', nom: 'Beguda energètica', preu: 15, nivell: 'energia', quantitat: 50, icona: 'energetica', color: 'lila', beguda: true, extra: { nivell: 'aigua', quantitat: 20 } },
]
export const rebostNou = () => Object.fromEntries(PROVISIONS.map(p => [p.id, 0]))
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
    menjar: limita(partida.menjar - minuts / 10),
    energia: partida.cura.dormint
      ? limita(partida.energia + minuts * ENERGIA_PER_MINUT)
      : (partida.energia > ENERGIA_MINIMA_DESPERT
          ? Math.max(ENERGIA_MINIMA_DESPERT, partida.energia - (minuts * ENERGIA_DESPERT_PER_HORA) / 60)
          : partida.energia),
    cura: { ...partida.cura, actualitzat: ara },
  }
}

export function potJugar(partida, joc) {
  return Boolean(COST_JOC[joc] && !partida.cura.dormint && partida.energia > ENERGIA_MINIMA_DESPERT && partida.energia >= COST_JOC[joc])
}

export function estatMascota(partida, ara = Date.now()) {
  if (partida.cura.dormint) return 'dormint'
  if (partida.energia <= 25) return 'cansat'
  if (partida.aigua < 35) return 'assedegat'
  if (partida.menjar < 30) return 'afamat'
  if (partida.cura.ultimaAlegria > 0 && ara - partida.cura.ultimaAlegria < ALEGRIA) return 'content'
  if (ara - partida.cura.ultimaDiversio >= AVORRIMENT) return 'avorrit'
  return 'actiu'
}
