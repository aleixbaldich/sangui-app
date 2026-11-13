import { useEffect, useRef, useState } from 'react'
import { Repetidor } from './veu.js'

export function useVeu(dormint) {
  const [veu, posaVeu] = useState({ fase: 'inactiu', error: '' })
  const repetidor = useRef(null)
  useEffect(() => {
    const nou = new Repetidor(posaVeu)
    repetidor.current = nou
    const amagat = () => { if (document.hidden) nou.atura() }
    document.addEventListener('visibilitychange', amagat)
    return () => {
      document.removeEventListener('visibilitychange', amagat)
      repetidor.current = null
      nou.desconnecta()
    }
  }, [])
  useEffect(() => { if (dormint) repetidor.current?.atura() }, [dormint])
  function toca() {
    const actual = repetidor.current
    if (dormint || !actual) return
    if (veu.fase === 'inactiu') actual.inicia()
    else if (veu.fase === 'gravant') actual.acaba()
    else actual.atura()
  }
  return { ...veu, toca, atura: () => repetidor.current?.atura() }
}
