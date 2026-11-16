export const LLINDARS_NIVELL = [0, 50, 120, 220, 360, 550, 800, 1100]
export const XP_LLICO = 30
export const XP_JOC = { puzle: 10, cursa: 15, skyjump: 15, waterhop: 15 }
export const XP_OBJECTIU = 60
export const XP_DONACIO = 100
const MAX_XP = Number.MAX_SAFE_INTEGER
const enter = valor => Number.isSafeInteger(valor) && valor >= 0

export function estatNivell(experiencia = 0) {
  const xp = enter(experiencia) ? Math.min(experiencia, MAX_XP) : 0
  const index = LLINDARS_NIVELL.findLastIndex(llindar => xp >= llindar)
  const seguent = LLINDARS_NIVELL[index + 1]
  return {
    nivell: index + 1, experiencia: xp, actual: xp - LLINDARS_NIVELL[index],
    necessaria: seguent === undefined ? 0 : seguent - LLINDARS_NIVELL[index],
    maxim: seguent === undefined,
  }
}

export function afegeixExperiencia(partida, quantitat) {
  if (!enter(quantitat) || !quantitat) return partida
  return { ...partida, experiencia: Math.min(MAX_XP, partida.experiencia + quantitat) }
}

export function recuperaProgres(guardat, partida) {
  const anterior = Object.values(partida.lliçons).filter(llico => llico.superada).length * XP_LLICO
    + Object.entries(XP_JOC).reduce((total, [joc, xp]) => {
      if (joc === 'skyjump' && guardat.versioSkyJump === 2) return total + partida.experienciaSkyJump
      if (joc === 'waterhop' && guardat.versioWaterHop === 2) return total + partida.experienciaWaterHop
      return total + (partida.jocs[joc] ?? 0) * xp
    }, 0)
    + partida.objectiusCompletats.length * XP_OBJECTIU + Number(partida.donacio) * XP_DONACIO
  const experiencia = Math.min(MAX_XP, enter(guardat.experiencia) ? guardat.experiencia : anterior)
  const { nivell } = estatNivell(experiencia)
  return {
    experiencia,
    nivellVist: enter(guardat.nivellVist) && guardat.nivellVist > 0 ? Math.min(guardat.nivellVist, nivell) : nivell,
  }
}

export const nivellPecaObert = (partida, peca) => estatNivell(partida.experiencia).nivell >= (peca.nivell ?? 1)
