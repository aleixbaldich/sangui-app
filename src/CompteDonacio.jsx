import { useEffect, useState } from 'react'
import { Icona } from './Art.jsx'
import { Boto } from './Interficie.jsx'
import { AREA_DONANT, INFORMACIO_DONACIO } from './contingut.js'
import { avuiLocal, terminiDonacio } from './donacio.js'

const CLAU = 'sangui.recordatori-donacio.v1'
const formatData = new Intl.DateTimeFormat('ca', { dateStyle: 'long', timeZone: 'UTC' })

function recuperaData() {
  try {
    return localStorage.getItem(CLAU) ?? ''
  } catch {
    return ''
  }
}

export function CompteDonacio() {
  const [desada, posaDesada] = useState(recuperaData)
  const [data, posaData] = useState(desada)
  const [avui, posaAvui] = useState(avuiLocal)
  const [avis, posaAvis] = useState('')
  const termini = terminiDonacio(desada, avui)

  useEffect(() => {
    const actualitza = () => posaAvui(avuiLocal())
    const rellotge = window.setInterval(actualitza, 60_000)
    window.addEventListener('focus', actualitza)
    return () => {
      window.clearInterval(rellotge)
      window.removeEventListener('focus', actualitza)
    }
  }, [])

  function desa(valor) {
    try {
      if (valor) localStorage.setItem(CLAU, valor)
      else localStorage.removeItem(CLAU)
      posaAvis(valor ? 'Data desada.' : 'Data esborrada.')
    } catch {
      posaAvis('El navegador no permet actualitzar les dades desades. El canvi val per a aquesta visita.')
    }
    posaDesada(valor)
    posaData(valor)
  }

  return <section className="donacio-compte" aria-labelledby="titol-compte-donacio">
    <h2 id="titol-compte-donacio"><Icona nom="rellotge" mida={27}/> Quan puc tornar a donar?</h2>
    <p>Apunta la data de l’última donació de sang sencera per comptar els dos mesos mínims entre donacions.</p>
    <form onSubmit={event => {
      event.preventDefault()
      const ara = avuiLocal()
      posaAvui(ara)
      if (terminiDonacio(data, ara)) desa(data)
    }}>
      <label htmlFor="ultima-donacio">Data de l’última donació</label>
      <div className="donacio-compte__formulari">
        <input type="date" id="ultima-donacio" required max={avui} value={data} onChange={event => { posaData(event.target.value); posaAvis('') }}/>
        <Boto type="submit" disabled={!data || data === desada}>Desa la data</Boto>
      </div>
    </form>
    {termini && <div className="donacio-compte__resultat" aria-live="polite">
      <strong>{termini.dies > 0 ? `Falten ${termini.dies} ${termini.dies === 1 ? 'dia' : 'dies'}` : 'Ja ha passat el termini mínim'}</strong>
      <span>Data mínima orientativa <time dateTime={termini.data}>{formatData.format(new Date(termini.data))}</time></span>
    </div>}
    <p className="donacio-compte__nota">El Banc de Sang indica un màxim de 3 donacions l’any per a dones i 4 per a homes. Per saber quan pots tornar a donar en el teu cas, consulta l’Àrea Privada del donant.</p>
    <div className="donacio-compte__enllacos">
      <a href={AREA_DONANT} target="_blank" rel="noreferrer">Àrea Privada del donant</a>
      <a href={INFORMACIO_DONACIO} target="_blank" rel="noreferrer">Requisits oficials</a>
    </div>
    <p className="donacio-compte__nota">La data es desa només en aquest navegador.</p>
    {desada && <button type="button" className="enllac donacio-compte__esborra" onClick={() => desa('')}>Esborra la data desada</button>}
    {avis && <p className="donacio-compte__nota" role="status">{avis}</p>}
  </section>
}
