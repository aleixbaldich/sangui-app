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
    <div className="compartir__celebracio"><Mascota aspecte={aspecte}/></div>
    <p>Comparteix l’assoliment i convida algú a jugar.</p>
    <div className="compartir__missatge">
      <label htmlFor={id}>El teu missatge</label>
      <textarea ref={text} id={id} readOnly value={dades.textComplet} rows={4}/>
    </div>
    {typeof navigator.share === 'function' && <button type="button" className="boto" disabled={ocupat} onClick={comparteix}>
      <Icona nom="compartir" mida={20}/>{ocupat ? 'Obrint…' : 'Comparteix amb les teves apps'}
    </button>}
    <div className="compartir__xarxes">
      <a className="compartir__whatsapp" href={dades.whatsapp} target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a9.9 9.9 0 0 0-8.6 14.8L2 22l5.4-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.2.8.8-3.1-.2-.3A8.1 8.1 0 1 1 12 20Zm4.5-6.1-1.7-.8c-.3-.1-.5-.2-.7.1l-.7.9c-.1.2-.3.2-.6.1a6.8 6.8 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.8c-.1-.2 0-.4.1-.5l.4-.4.3-.5v-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.5c.1.2 1.8 2.7 4.3 3.8 1.5.7 2.1.7 2.9.6.5-.1 1.6-.6 1.9-1.3.2-.6.2-1.1.2-1.2l-.5-.2Z"/>
        </svg>WhatsApp
      </a>
      <a className="compartir__x" href={dades.x} target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.9 2h3.3l-7.2 8.3L23.5 22h-6.7l-5.2-7.2L5.3 22H2l7.7-8.8L1.5 2h6.8l4.7 6.5L18.9 2ZM17.7 20h1.8L7.3 3.9H5.4L17.7 20Z"/>
        </svg>Publica a X
      </a>
    </div>
    <button type="button" className="boto boto--clar" onClick={copia}><Icona nom="copia" mida={20}/>Copia el missatge</button>
    {estat && <p className="compartir__estat" role="status">{estat}</p>}
    <button type="button" className="enllac" onClick={tanca}>Continua jugant</button>
  </Dialeg>
}
