import { useState } from 'react'
import { Icona } from './Art.jsx'
import { format } from './contingut.js'
import { Dialeg } from './Dialeg.jsx'
import { Boto } from './Interficie.jsx'
import { BarraNivell } from './Nivells.jsx'

export function EstatJoc({ partida, botiga, ajustos, rebost, canviaSons }) {
  const [detall, mostraDetall] = useState(false)
  const indicadors = [
    ['aigua', 'Hidratació', Math.round(partida.aigua), partida.aigua],
    ['menjar', 'Alimentació', Math.round(partida.menjar), partida.menjar],
    ['energia', 'Energia', Math.floor(partida.energia), partida.energia],
  ]
  return <>
    <div className="estat-joc">
      <button type="button" className="estat-joc__sang" onClick={botiga} aria-label={format.format(partida.gotes) + ' gotes de sang virtuals. Obrir la botiga'}>
        <Icona nom="gota" mida={29}/><b>{format.format(partida.gotes)}</b>
      </button>
      <button type="button" className="estat-joc__indicadors" onClick={() => mostraDetall(true)}
        aria-label={'Veure l’estat d’en Sangui. ' + indicadors.map(([, nom, valor]) => nom + ': ' + valor + '%').join('. ')}>
        {indicadors.map(([icona, nom, valor, nivell]) => <span className={'vital vital--' + icona} key={icona} title={nom + ': ' + valor + '%'}>
          <Icona nom={icona} mida={24}/><span className="vital__barra"><i style={{ width: nivell + '%' }}/></span>
        </span>)}
      </button>
      <BarraNivell experiencia={partida.experiencia} compacte/>
    </div>
    {detall && <Dialeg titol="En Sangui" tanca={() => mostraDetall(false)} className="dialeg-estat">
      <div className="estat-detall">{indicadors.map(([icona, nom, valor, nivell]) => <div key={icona}>
        <Icona nom={icona} mida={26}/><label>{nom}<progress aria-label={nom} value={nivell} max={100}/></label><strong>{valor}%</strong>
      </div>)}</div>
      {partida.cura.dormint && <p className="nota">Està dormint. La làmpada el desperta.</p>}
      {!partida.cura.dormint && partida.energia < 99.5 && <Boto tipus="clar" icona="energetica" onClick={() => { mostraDetall(false); rebost() }}>Beguda energètica</Boto>}
      <Boto tipus="clar" icona={partida.cura.sons ? 'so' : 'silenci'} onClick={canviaSons} aria-pressed={partida.cura.sons}>
        {partida.cura.sons ? 'Silenciar els sons' : 'Activar els sons'}
      </Boto>
      <Boto tipus="clar" icona="ajustos" onClick={() => { mostraDetall(false); ajustos() }}>Ajustos</Boto>
      <Boto onClick={() => mostraDetall(false)}>Tancar</Boto>
    </Dialeg>}
  </>
}
