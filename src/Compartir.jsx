import { useId, useRef, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { Dialeg } from './Dialeg.jsx'
import { preparaComparticio } from './compartir.js'

export function Compartir({ titol = 'Molt bé, ben fet!', missatge, aspecte, tanca }) {
  const id = useId()
  const text = useRef(null)
  const [estat, posaEstat] = useState('')
  const [ocupat, posaOcupat] = useState(false)
  const dades = preparaComparticio(missatge)

  async function comparteix() {
    posaEstat('')
    posaOcupat(true)
    try {
      await navigator.share(dades.natiu)
      posaEstat('Gràcies per donar a conèixer en Sangui!')
    } catch (error) {
      if (error.name !== 'AbortError') posaEstat('Pots copiar el missatge o obrir una de les xarxes de sota.')
    } finally {
      posaOcupat(false)
    }
  }

  async function copia() {
    try {
      await navigator.clipboard.writeText(dades.textComplet)
      posaEstat('Missatge copiat! Ja el pots enganxar a la teva xarxa preferida.')
    } catch {
      text.current.focus()
      text.current.select()
      posaEstat('Text seleccionat. Fes servir l’opció de copiar del teu dispositiu.')
    }
  }

  return <Dialeg titol={titol} tanca={tanca} className="compartir">
    <button type="button" className="boto-icona compartir__tanca" aria-label="Tancar la finestra de compartir" onClick={tanca}>
      <Icona nom="tanca"/>
    </button>
    <div className="compartir__celebracio"><Mascota aspecte={aspecte}/><span>La cadena creix amb tu</span></div>
    <p>Comparteix el teu assoliment i anima altres persones a jugar i aprendre.</p>
    <div className="compartir__missatge">
      <label htmlFor={id}>El teu missatge</label>
      <textarea ref={text} id={id} readOnly value={dades.textComplet} rows={4}/>
    </div>
    {typeof navigator.share === 'function' && <button type="button" className="boto" disabled={ocupat} onClick={comparteix}>
      <Icona nom="compartir" mida={20}/>{ocupat ? 'Obrint…' : 'Comparteix amb les teves apps'}
    </button>}
    <div className="compartir__xarxes">
      <a className="compartir__whatsapp" href={dades.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a className="compartir__x" href={dades.x} target="_blank" rel="noopener noreferrer">Publica a X</a>
    </div>
    <button type="button" className="boto boto--clar" onClick={copia}><Icona nom="copia" mida={20}/>Copia el missatge</button>
    {estat && <p className="compartir__estat" role="status">{estat}</p>}
    <button type="button" className="enllac" onClick={tanca}>Continua jugant</button>
  </Dialeg>
}
