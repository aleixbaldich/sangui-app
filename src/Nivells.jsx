import { useEffect, useState } from 'react'
import { Icona } from './Art.jsx'
import { PECES } from './contingut.js'
import { Dialeg } from './Dialeg.jsx'
import { Boto } from './Interficie.jsx'
import { estatNivell, XP_DONACIO, XP_JOC, XP_LLICO, XP_OBJECTIU } from './nivells.js'

function AccessorisNivell({ peces }) {
  return <ul className="nivell-accessoris">
    {peces.map(peca => <li key={peca.id}><Icona nom={peca.id} mida={36}/><strong>{peca.nom}</strong>
      <small><Icona nom="gota" mida={14}/>{peca.preu}</small></li>)}
  </ul>
}

export function BarraNivell({ experiencia, compacte = false }) {
  const [info, mostraInfo] = useState(false)
  const progres = estatNivell(experiencia)
  const seguents = PECES.filter(peca => peca.nivell === progres.nivell + 1)
  return <>
    <button type="button" className={compacte ? 'nivell-insignia' : 'barra-nivell'} onClick={() => mostraInfo(true)} aria-label={'Nivell ' + progres.nivell + '. Veure el progrés i els desbloquejos'}>
      {compacte ? <><Icona nom="estrella" mida={42}/><strong>{progres.nivell}</strong></> : <>
      <strong><Icona nom="estrella" mida={17}/>Nivell {progres.nivell}</strong>
      <progress aria-label="Experiència del nivell" value={progres.maxim ? 1 : progres.actual} max={progres.maxim ? 1 : progres.necessaria}/>
      <span>{progres.maxim ? 'Màxim!' : progres.actual + '/' + progres.necessaria + ' XP'}</span>
      </>}
    </button>
    {info && <Dialeg titol={'Nivell ' + progres.nivell} className="dialeg-nivell" tanca={() => mostraInfo(false)}>
      <span className="nivell-total"><Icona nom="estrella" mida={23}/>{progres.experiencia} XP</span>
      <p className="nivell-progres">{progres.maxim ? 'Has arribat al nivell màxim!' : progres.actual + ' / ' + progres.necessaria + ' XP per al següent nivell'}</p>
      <div className="nivell-premis">
        {[['sang', 'Quiz nou', XP_LLICO], ['jocs', 'Plasma Puzzle', XP_JOC.puzle], ['roda', 'Cursa superada', XP_JOC.cursa],
          ['estrella', 'Sky Jump · cada 5 punts', 5], ['aigua', 'Water Hop · cada 5 salts', 5],
          ['objectius', 'Missió solidària', XP_OBJECTIU], ['insignia', 'Donació de prova', XP_DONACIO]].map(([icona, nom, xp]) =>
          <span key={nom}><Icona nom={icona} mida={22}/>{nom}<b>+{xp} XP</b></span>)}
      </div>
      {seguents.length > 0 && <><h3>Al nivell {progres.nivell + 1}</h3><AccessorisNivell peces={seguents}/></>}
      <small>Els accessoris es compren amb gotes quan es desbloquegen.</small>
      <Boto tipus="clar" onClick={() => mostraInfo(false)}>Continuar</Boto>
    </Dialeg>}
  </>
}

function AvisPujada({ nivell, anterior, accepta }) {
  const [visible, posaVisible] = useState(false)
  useEffect(() => {
    let actiu = true
    const revisa = () => {
      if (actiu) posaVisible(!document.querySelector('dialog[open]:not(.celebracio-nivell)'))
    }
    const observador = new MutationObserver(revisa)
    observador.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] })
    const frame = requestAnimationFrame(revisa)
    return () => { actiu = false; observador.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  if (!visible) return null
  const desbloquejades = PECES.filter(peca => peca.nivell > anterior && peca.nivell <= nivell)
  return <Dialeg titol="Has pujat de nivell!" className="dialeg-nivell celebracio-nivell" tanca={accepta}>
    <div className="nivell-medalla"><Icona nom="estrella" mida={94}/><strong>{nivell}</strong></div>
    <h3>Nivell {nivell}</h3>
    {desbloquejades.length > 0 && <><p>Nous accessoris a la tenda de roba</p><AccessorisNivell peces={desbloquejades}/></>}
    <Boto onClick={accepta}>Genial!</Boto>
  </Dialeg>
}

export function CelebracioNivell({ partida, accepta }) {
  const { nivell } = estatNivell(partida.experiencia)
  return nivell > partida.nivellVist ? <AvisPujada key={nivell} nivell={nivell} anterior={partida.nivellVist} accepta={accepta}/> : null
}
