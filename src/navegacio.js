import { useRef } from 'react'

export const SALES = [
  { id: 'armari', nom: 'Armari' },
  { id: 'botiga', nom: 'Tenda de roba' },
  { id: 'mercat', nom: 'Mercat' },
  { id: 'habitacio', nom: 'Casa' },
  { id: 'jocs', nom: 'Jocs' },
  { id: 'objectius', nom: 'Reptes' },
  { id: 'social', nom: 'Social' },
]

export function salaVeina(pagina, direccio) {
  const posicio = SALES.findIndex(sala => sala.id === pagina)
  return posicio >= 0 ? SALES[posicio + direccio] : undefined
}

export function direccioDelGest({ x, y, inici }, { x: finalX, y: finalY, ara }) {
  const dx = finalX - x
  const dy = finalY - y
  if (ara - inici > 1200 || Math.abs(dx) < 64 || Math.abs(dx) < Math.abs(dy) * 1.5) return 0
  return dx < 0 ? 1 : -1
}

export function useNavegacioLateral(pagina, navega) {
  const gest = useRef(null)
  const suprimeixClicFins = useRef(0)
  const principal = SALES.some(sala => sala.id === pagina)

  function comenca(event) {
    gest.current = null
    if (!principal || !event.isPrimary || event.button !== 0 || document.querySelector('dialog[open]')) return
    // La mascota conserva el seu gest de carícia i els formularis es poden editar.
    if (event.target.closest('.nino-interactiu, input, textarea, select, dialog, [data-no-lliscar]')) return
    gest.current = { id: event.pointerId, pagina, x: event.clientX, y: event.clientY, inici: performance.now() }
  }

  function mou(event) {
    const inicial = gest.current
    if (!inicial || inicial.id !== event.pointerId) return
    const dx = Math.abs(event.clientX - inicial.x)
    const dy = Math.abs(event.clientY - inicial.y)
    // Un desplaçament vertical continua fent scroll, sense canviar de sala.
    if (dy > 12 && dy > dx) gest.current = null
  }

  function acaba(event) {
    const inicial = gest.current
    gest.current = null
    if (!inicial || inicial.id !== event.pointerId || inicial.pagina !== pagina) return
    const direccio = direccioDelGest(inicial, { x: event.clientX, y: event.clientY, ara: performance.now() })
    if (!direccio) return
    // Un lliscament que comença sobre un botó no ha d'activar-lo en deixar anar.
    suprimeixClicFins.current = performance.now() + 400
    const desti = salaVeina(pagina, direccio)
    if (desti) navega(desti.id)
  }

  return {
    capcalera: principal ? { anterior: salaVeina(pagina, -1), seguent: salaVeina(pagina, 1), ves: navega } : undefined,
    gestos: principal ? {
      onPointerDownCapture: comenca,
      onPointerMoveCapture: mou,
      onPointerUpCapture: acaba,
      onPointerCancelCapture: () => { gest.current = null },
      onClickCapture: event => {
        if (performance.now() >= suprimeixClicFins.current) return
        event.preventDefault()
        event.stopPropagation()
      },
    } : {},
  }
}
