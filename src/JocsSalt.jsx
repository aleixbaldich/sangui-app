import { useEffect, useRef, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { SaltJoc } from './ArtJocs.jsx'
import { AvisJoc, Boto, Capcalera, Resultat } from './Interficie.jsx'
import { potJugar } from './cura.js'
import { ALCADA_SALT, avancaAigua, avancaCel, CARRILS, iniciaAigua, iniciaCel, premiSalt, properNenufar, puntuacioSalt,
  saltaAigua, tempsNenufar, tramCel, TRAM_CEL_DIFICIL } from './salts.js'
import './salts.css'

const PAS = 1 / 120
const noms = { skyjump: 'Sky Jump', waterhop: 'Water Hop' }
const instruccions = {
  skyjump: 'Cada núvol nou suma un punt. A partir del tram 8 els núvols s’allunyen, es fan més petits i només aguanten un salt.',
  waterhop: 'Salta de nenúfar en nenúfar sense límit. A cada salt tindràs menys temps per decidir. El nenúfar amb flor és el següent!',
}
const unitat = joc => joc === 'skyjump' ? ' punts' : ' salts'
const recordJoc = (partida, joc) => joc === 'skyjump' && partida.versioSkyJump !== 2 ? 0 : partida.records?.[joc] ?? 0

function direccioCel(event) {
  const { left, width } = event.currentTarget.getBoundingClientRect()
  return event.clientX < left + width / 2 ? -1 : 1
}

function NinoSalt({ x, y, aspecte, gir = 0 }) {
  return <g transform={`translate(${x - 25} ${y - 51}) rotate(${gir} 25 45)`}><g transform="scale(.2273)"><Mascota aspecte={aspecte}/></g></g>
}

function Cel({ estat, aspecte }) {
  const pantallaY = y => ALCADA_SALT - (y - estat.camera)
  return <svg viewBox="0 0 360 520" role="img" aria-label="Cel amb plataformes de núvols. Mou en Sangui per continuar pujant.">
    <rect width="360" height="520" fill={tramCel(estat.punts) >= TRAM_CEL_DIFICIL ? '#999bc7' : estat.punts < 20 ? '#b8dce9' : estat.punts < 50 ? '#bad0e6' : '#c0c5e0'}/>
    <circle cx="303" cy="58" r="27" fill="#fff0af"/>
    {[0, 1].map(i => <g key={i} transform={`translate(${i % 2 ? 274 : 32} ${(i * 320 + estat.camera * .12) % 720 - 80})`} fill="#e3f0e8" opacity=".6">
      <ellipse rx="42" ry="11"/><ellipse cx="-16" cy="-9" rx="20" ry="15"/>
    </g>)}
    {estat.plataformes.map(p => {
      const y = pantallaY(p.y)
      if (y < -30 || y > 550) return null
      return <g key={p.id} transform={`translate(${p.x} ${y + (p.desfeta ?? 0) * 35})`} opacity={p.desfeta === undefined ? 1 : Math.max(0, 1 - p.desfeta / .45)}>
        <rect y="-1" width={p.ample} height="13" rx="7" fill={p.fragil ? '#c79788' : p.mobil ? '#8d91b5' : '#82b1be'}/>
        <g transform={`scale(${p.ample / 120} 1)`}><path d="M2 1q-8-12 7-17 4-18 24-13 12-14 27-1 20-5 25 14 22-2 33 17Z" fill={p.fragil ? '#f7d4c6' : '#fff6dc'} stroke="#7c9da8" strokeWidth="2"/></g>
        <path d={`M12 6h${p.ample - 24}`} stroke="#d7dfce" strokeWidth="2" strokeLinecap="round"/>
        {p.mobil && <path d={`m${p.ample / 2 - 12}-8h24m-24 0 4-4m-4 4 4 4m20-4-4-4m4 4-4 4`} fill="none" stroke="#77769a" strokeWidth="1.5"/>}
        {p.fragil && <path d={`m${p.ample / 2}-23-4 8 8 4-4 10`} fill="none" stroke="#b97a6b" strokeWidth="1.5"/>}
      </g>
    })}
    <NinoSalt x={estat.x} y={pantallaY(estat.y) + 17} aspecte={aspecte} gir={Math.max(-9, Math.min(9, estat.vy / 60))}/>
  </svg>
}

function Nenufar({ x, y, proper, enfonsat = 0 }) {
  return <g transform={`translate(${x} ${y}) scale(${1 - enfonsat * .22})`} opacity={1 - enfonsat * .45}>
    <ellipse cy="8" rx="39" ry="17" fill="#65b8b5"/>
    <path d="M0 0 21-19a37 20 0 1 0 9 31Z" fill={proper ? '#b4cc7c' : '#88b270'} stroke="#598c61" strokeWidth="2"/>
    <path d="M-29 0h27m-19-9 18 7m-18 12 18-7" stroke="#6e9b5b" strokeWidth="1.5"/>
    {proper && <g transform="translate(-19 -13)"><path d="M0 0q-13-18-6-18Q0-18 0-6 0-22 7-18q5 4-4 18 18-10 18-3Q19 4 0 0Z" fill="#f7d9b7"/><circle r="4" fill="#efc365"/></g>}
  </g>
}

function Estany({ estat, aspecte }) {
  const t = estat.salt?.progres ?? 0
  const desplacament = estat.pas + t
  const origenX = estat.salt ? CARRILS[estat.salt.de] : CARRILS[estat.carril]
  const destiX = estat.salt ? CARRILS[estat.salt.a] ?? (estat.salt.a < 0 ? -28 : 388) : origenX
  const x = origenX + (destiX - origenX) * t
  const seguent = properNenufar(estat).carril - estat.carril
  return <svg viewBox="0 0 360 520" role="img" aria-label={'Estany. Següent nenúfar: ' + (seguent < 0 ? 'esquerra' : seguent > 0 ? 'dreta' : 'recte') + '.'}>
    <rect width="360" height="520" fill="#9bd4d2"/>
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${i % 2 ? 230 : 10} ${(i * 99 + desplacament * 105) % 590 - 40}q30-10 62 0t38 0`} fill="none" stroke="#d5eee1" strokeWidth="3" opacity=".7"/>)}
    <path d="M0 0q25 90 2 175t8 175L0 520m360-520q-24 88-5 180t-2 179l7 161" fill="none" stroke="#84b99b" strokeWidth="18"/>
    {estat.nenufars.map(({ carril, id }) => {
      const y = 414 - (id - desplacament) * 105
      if (y < -30 || y > 550) return null
      return <Nenufar key={id} x={CARRILS[carril]} y={y} proper={id === estat.pas + 1} enfonsat={id === estat.pas && !estat.salt ? estat.espera / tempsNenufar(estat.pas) : 0}/>
    })}
    <ellipse cx={x} cy="424" rx="18" ry="7" fill="#558f80" opacity=".3"/>
    <NinoSalt x={x} y={414 - Math.sin(t * Math.PI) * 74} aspecte={aspecte} gir={estat.salt ? (estat.salt.a - estat.salt.de) * Math.sin(t * Math.PI) * 13 : 0}/>
  </svg>
}

export function JocSalt({ joc, partida, iniciaJoc, accio, descansa, enrere }) {
  const [fase, posaFase] = useState('inici')
  const [fotograma, dibuixa] = useState(null)
  const [pausat, posaPausa] = useState(false)
  const jocActual = useRef(null)
  const pressions = useRef(new Map())
  const [recordInicial, posaRecordInicial] = useState(0)
  const aigua = joc === 'waterhop'
  const titol = noms[joc]

  function comenca() {
    const id = globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()
    if (!iniciaJoc(joc, id)) return
    posaRecordInicial(recordJoc(partida, joc))
    jocActual.current = aigua ? iniciaAigua(id) : iniciaCel(id)
    pressions.current.clear()
    dibuixa({ ...jocActual.current })
    posaPausa(false)
    posaFase('joc')
  }

  useEffect(() => {
    if (fase !== 'joc') return
    const mapa = pressions.current
    let raf, abans, pendent = 0
    function atura() { mapa.clear(); posaPausa(true) }
    function visibilitat() { if (document.hidden) atura() }
    function tecla(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      const direccio = ['ArrowLeft', 'KeyA'].includes(event.code) ? -1 : ['ArrowRight', 'KeyD'].includes(event.code) ? 1
        : aigua && ['ArrowUp', 'KeyW', 'Space'].includes(event.code) ? 0 : null
      if (direccio === null) return
      event.preventDefault()
      if (pausat || jocActual.current.resultat) return
      if (aigua) {
        if (event.type === 'keydown' && !event.repeat) saltaAigua(jocActual.current, direccio)
      } else if (event.type === 'keydown') mapa.set(event.code, direccio)
      else mapa.delete(event.code)
    }
    function actualitza(ara) {
      if (abans !== undefined) pendent += Math.min(.05, (ara - abans) / 1000)
      abans = ara
      const estat = jocActual.current
      const direccio = Math.sign([...mapa.values()].reduce((total, valor) => total + valor, 0))
      while (pendent >= PAS && !estat.resultat) {
        if (aigua) avancaAigua(estat, PAS)
        else avancaCel(estat, direccio, PAS)
        pendent -= PAS
      }
      dibuixa({ ...estat })
      if (estat.resultat) {
        if (!estat.notificat) {
          estat.notificat = true
          accio({ tipus: 'resultatSalt', joc, id: estat.id, puntuacio: puntuacioSalt(estat) })
        }
        mapa.clear()
        posaFase('resultat')
      } else raf = requestAnimationFrame(actualitza)
    }
    if (!pausat) raf = requestAnimationFrame(actualitza)
    window.addEventListener('keydown', tecla)
    window.addEventListener('keyup', tecla)
    window.addEventListener('blur', atura)
    document.addEventListener('visibilitychange', visibilitat)
    return () => {
      cancelAnimationFrame(raf)
      mapa.clear()
      window.removeEventListener('keydown', tecla)
      window.removeEventListener('keyup', tecla)
      window.removeEventListener('blur', atura)
      document.removeEventListener('visibilitychange', visibilitat)
    }
  }, [fase, pausat, aigua, accio, joc])

  function prem(event, direccio) {
    if (event.button !== 0 || pausat) return
    event.preventDefault()
    if (aigua) saltaAigua(jocActual.current, direccio)
    else {
      event.currentTarget.setPointerCapture(event.pointerId)
      pressions.current.set(event.pointerId, direccio)
    }
  }

  function allibera(event) {
    pressions.current.delete(event.pointerId)
  }

  function mouPelCel(event) {
    if (pressions.current.has(event.pointerId)) {
      pressions.current.set(event.pointerId, direccioCel(event))
    }
  }

  function teclaBoto(event, direccio) {
    if (!['Space', 'Enter'].includes(event.code)) return
    event.preventDefault()
    event.stopPropagation()
    if (pausat) return
    if (aigua) {
      if (event.type === 'keydown' && !event.repeat) saltaAigua(jocActual.current, direccio)
    } else if (event.type === 'keydown') pressions.current.set(event.code, direccio)
    else pressions.current.delete(event.code)
  }

  const celTactil = !aigua && !pausat
  const controlsCel = celTactil ? {
    onPointerDown: event => prem(event, direccioCel(event)),
    onPointerMove: mouPelCel,
    onPointerUp: allibera,
    onPointerCancel: allibera,
    onLostPointerCapture: allibera,
  } : undefined

  let contingut
  if (fase === 'inici') contingut = <section className="salt-inici">
    <SaltJoc aigua={aigua}/>
    <h2>{aigua ? 'De nenúfar en nenúfar' : 'Fins als núvols!'}</h2>
    <p>{instruccions[joc]}</p>
    {!aigua && <p>Mantén premut el costat esquerre o dret del cel per moure en Sangui. Arrossega el dit per canviar de direcció.</p>}
    <small className="salt-record"><Icona nom="trofeu" mida={19}/>Rècord: {recordJoc(partida, joc)}{unitat(joc)}</small>
    <div className="salt-premi"><Icona nom="gota" mida={22}/><span>{aigua ? '1 gota per salt · XP cada 5 salts' : '1 gota per punt · XP cada 5 punts'}</span></div>
    <AvisJoc partida={partida} joc={joc} descansa={descansa}/>
    <Boto disabled={!potJugar(partida, joc)} onClick={comenca}>Comença a saltar</Boto>
  </section>
  else if (fase === 'resultat') {
    const puntuacio = puntuacioSalt(fotograma)
    const superat = puntuacio > 0
    const premi = premiSalt(puntuacio)
    const recordNou = puntuacio > recordInicial
    const text = (recordNou ? 'Nou rècord! ' : '') + (!aigua ? 'Has caigut. Ho tornem a provar?'
      : fotograma.resultat === 'enfonsat' ? 'El nenúfar s’ha enfonsat. Salta una mica més ràpid!'
        : 'Has caigut a l’aigua. Mira on és el nenúfar següent.')
    contingut = <Resultat titol={puntuacio + unitat(joc) + '!'} text={text}
      etiqueta="Fi de la partida" premi={premi.gotes} experiencia={premi.experiencia} aspecte={partida.aspecte} encert={superat}
      assoliment={recordNou && puntuacio >= 10 ? 'He fet un rècord de ' + puntuacio + unitat(joc) + ' a ' + titol + ' de Sangui!' : undefined}>
      <p className="salt-record"><Icona nom="trofeu" mida={20}/>{puntuacio}{unitat(joc)} · Rècord {recordJoc(partida, joc)}{unitat(joc)}</p>
      {premi.gotes > 0 && <p role="status" className="nota nota--be">{premi.experiencia > 0 ? 'Sang virtual i XP afegides.' : 'Sang virtual afegida.'}</p>}
      <AvisJoc partida={partida} joc={joc} descansa={descansa}/>
      <Boto disabled={!potJugar(partida, joc)} onClick={comenca}>Torna a saltar</Boto>
      <Boto tipus="clar" onClick={enrere}>Torna a Jocs</Boto>
    </Resultat>
  } else contingut = <section className="salt-joc">
    <div className="salt-hud"><strong>{aigua ? 'Salts ' + puntuacioSalt(fotograma) : puntuacioSalt(fotograma) + ' punts'}</strong>
      {aigua ? <span aria-label="Temps per salt">{Math.max(0, tempsNenufar(fotograma.pas) - (fotograma.salt ? 0 : fotograma.espera)).toFixed(1)} s</span>
        : <span>Tram {tramCel(fotograma.punts)}{tramCel(fotograma.punts) >= TRAM_CEL_DIFICIL && ' · Un sol ús'}</span>}
      <button type="button" className="boto-icona" aria-label={pausat ? 'Reprendre el joc' : 'Posar el joc en pausa'} onClick={() => { pressions.current.clear(); posaPausa(!pausat) }}>{pausat ? '▶' : 'Ⅱ'}</button>
    </div>
    <div className={'salt-escena' + (celTactil ? ' salt-escena--tactil' : '')} {...controlsCel}>
      {aigua ? <Estany estat={fotograma} aspecte={partida.aspecte}/> : <Cel estat={fotograma} aspecte={partida.aspecte}/>}
      {pausat && <div className="salt-pausa"><h2>Pausa</h2><Boto onClick={() => posaPausa(false)}>Continuar</Boto></div>}
    </div>
    {aigua && <progress className="nenufar-temps" value={fotograma.salt ? 1 : Math.max(0, 1 - fotograma.espera / tempsNenufar(fotograma.pas))} max="1" aria-label="Temps abans que s’enfonsi el nenúfar"/>}
    <div className={'salt-controls' + (aigua ? ' salt-controls--tres' : '')} aria-label="Controls de salt">
      {(aigua ? [-1, 0, 1] : [-1, 1]).map(direccio => <Boto key={direccio} tipus="clar" disabled={pausat}
        aria-label={(aigua ? 'Saltar' : 'Moure en Sangui') + (direccio < 0 ? ' a l’esquerra' : direccio > 0 ? ' a la dreta' : ' recte')}
        onPointerDown={event => prem(event, direccio)} onPointerUp={allibera}
        onPointerCancel={allibera} onLostPointerCapture={allibera}
        onKeyDown={event => teclaBoto(event, direccio)} onKeyUp={event => teclaBoto(event, direccio)}
        onClick={event => { if (event.detail === 0 && aigua && !pausat) saltaAigua(jocActual.current, direccio) }}>
        <span aria-hidden="true">{direccio < 0 ? '←' : direccio > 0 ? '→' : '↑'}</span>
      </Boto>)}
    </div>
    <p className="ajuda">{aigua ? 'Un toc per salt. El nenúfar amb flor és el següent.' : 'Mantén premut un costat del cel o fes servir ← → / A D. En Sangui salta sol.'}</p>
  </section>

  return <><Capcalera titol={titol} enrere={enrere}/>{contingut}</>
}
