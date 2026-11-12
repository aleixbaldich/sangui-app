let context
let generacio = 0
const veus = new Set()

export function aturaSons() {
  generacio++
  for (const veu of veus) {
    try { veu.stop() } catch { /* Ja s'ha acabat. */ }
  }
  veus.clear()
  context?.suspend().catch(() => {})
}

// Només es crida des d'una acció de l'usuari amb els sons activats.
export async function sona(tipus) {
  const torn = ++generacio
  try {
    const Audio = globalThis.AudioContext ?? globalThis.webkitAudioContext
    if (!Audio) return
    context ??= new Audio()
    await context.resume()
    if (torn !== generacio) return
    const notes = tipus === 'dormir' ? [330, 262, 196] : [330, 440, 554]
    const ara = context.currentTime
    notes.forEach((frequencia, index) => {
      const veu = context.createOscillator()
      const volum = context.createGain()
      const inici = ara + index * .13
      veu.type = 'sine'
      veu.frequency.value = frequencia
      volum.gain.setValueAtTime(0, inici)
      volum.gain.linearRampToValueAtTime(.035, inici + .025)
      volum.gain.exponentialRampToValueAtTime(.001, inici + .22)
      veu.connect(volum)
      volum.connect(context.destination)
      veus.add(veu)
      veu.onended = () => { veus.delete(veu); veu.disconnect(); volum.disconnect() }
      veu.start(inici)
      veu.stop(inici + .24)
    })
  } catch {
    // La cura continua si el navegador no permet reproduir so.
  }
}
