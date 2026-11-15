import { useEffect, useRef, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { SaltJoc } from './ArtJocs.jsx'
import { AvisJoc, Boto, Capcalera, Resultat, Saldo } from './Interficie.jsx'
import { potJugar } from './cura.js'
import { PREMIS_JOC } from './contingut.js'
import { XP_JOC } from './nivells.js'
import { ALCADA_SALT, avancaAigua, avancaCel, CARRILS, iniciaAigua, iniciaCel, METES_SALT, puntuacioSalt, saltaAigua, TEMPS_CEL, tempsNenufar } from './salts.js'
import './salts.css'

const PAS = 1 / 120
const noms = { skyjump: 'Sky Jump', waterhop: 'Water Hop' }
const instruccions = {
  skyjump: 'En Sangui salta sol. Mou-lo a esquerra i dreta per aterrar als núvols. Arriba als 1.200 m en 100 segons!',
  waterhop: 'Toca esquerra, recte o dreta per saltar al nenúfar següent. Travessa’n 24 abans que s’enfonsin!',
}
const unitat = joc => joc === 'skyjump' ? ' m' : ' salts'

function NinoSalt({ x, y, aspecte, gir = 0 }) {
  return <g transform={`translate(${x - 25} ${y - 51}) rotate(${gir} 25 45)`}><g transform="scale(.2273)"><Mascota aspecte={aspecte}/></g></g>
}

function Cel({ estat, aspecte }) {
  const pantallaY = y => ALCADA_SALT - (y - estat.camera)
  return <svg viewBox="0 0 360 520" role="img" aria-label="Cel amb plataformes de núvols. Mou en Sangui per continuar pujant.">
    <rect width="360" height="520" fill="#b8dce9"/>
    <circle cx="303" cy="58" r="27" fill="#fff0af"/>
    {[0, 1, 2, 3, 4].map(i => <g key={i} transform={`translate(${i % 2 ? 274 : 32} ${(i * 128 + estat.camera * .18) % 600 - 40})`} fill="#e3f0e8" opacity=".7">
      <ellipse rx="49" ry="13"/><ellipse cx="-16" cy="-9" rx="23" ry="18"/>
    </g>)}
    {estat.plataformes.map(p => {
      const y = pantallaY(p.y)
      if (y < -30 || y > 550) return null
      return <g key={p.id} transform={`translate(${p.x} ${y})`}>
        <rect y="-1" width={p.ample} height="13" rx="7" fill="#82b1be"/>
        <g transform={`scale(${p.ample / 120} 1)`}><path d="M2 1q-8-12 7-17 4-18 24-13 12-14 27-1 20-5 25 14 22-2 33 17Z" fill="#fff6dc" stroke="#7c9da8" strokeWidth="2"/></g>
        <path d={`M12 6h${p.ample - 24}`} stroke="#d7dfce" strokeWidth="2" strokeLinecap="round"/>
      </g>
    })}
    <NinoSalt x={estat.x} y={pantallaY(estat.y) + 17} aspecte={aspecte} gir={Math.max(-9, Math.min(9, estat.vy / 60))}/>
    <g transform={`translate(180 ${pantallaY(METES_SALT.skyjump + 36)})`}>
      <path d="M0 0v-60h42v26H0" fill="#f1bd74" stroke="#876b50" strokeWidth="3"/>
      <text x="21" y="-42" textAnchor="middle" fontSize="15" fill="#705139">Meta</text>
    </g>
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
  const seguent = estat.nenufars[estat.pas + 1] - estat.carril
  return <svg viewBox="0 0 360 520" role="img" aria-label={'Estany. Següent nenúfar: ' + (seguent < 0 ? 'esquerra' : seguent > 0 ? 'dreta' : 'recte') + '.'}>
    <rect width="360" height="520" fill="#9bd4d2"/>
    {[0, 1, 2, 3, 4, 5].map(i => <path key={i} d={`M${i % 2 ? 230 : 10} ${(i * 99 + desplacament * 105) % 590 - 40}q30-10 62 0t38 0`} fill="none" stroke="#d5eee1" strokeWidth="3" opacity=".7"/>)}
    <path d="M0 0q25 90 2 175t8 175L0 520m360-520q-24 88-5 180t-2 179l7 161" fill="none" stroke="#84b99b" strokeWidth="18"/>
    {estat.nenufars.map((carril, i) => {
      const y = 414 - (i - desplacament) * 105
      if (y < -30 || y > 550) return null
      return <Nenufar key={i} x={CARRILS[carril]} y={y} proper={i === estat.pas + 1} enfonsat={i === estat.pas && !estat.salt ? estat.espera / tempsNenufar(estat.pas) : 0}/>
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
  const aigua = joc === 'waterhop'
  const titol = noms[joc]

  function comenca() {
    const id = globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()
    if (!iniciaJoc(joc, id)) return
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

  let contingut
  if (fase === 'inici') contingut = <section className="salt-inici">
    <SaltJoc aigua={aigua}/>
    <h2>{aigua ? 'De nenúfar en nenúfar' : 'Fins als núvols!'}</h2>
    <p>{instruccions[joc]}</p>
    <small className="salt-record"><Icona nom="trofeu" mida={19}/>Rècord: {partida.records?.[joc] ?? 0}{unitat(joc)}</small>
    <div className="salt-premi"><Saldo gotes={PREMIS_JOC[joc]} prefix="+"/><span>+{XP_JOC[joc]} XP</span></div>
    <AvisJoc partida={partida} joc={joc} descansa={descansa}/>
    <Boto disabled={!potJugar(partida, joc)} onClick={comenca}>Comença a saltar</Boto>
  </section>
  else if (fase === 'resultat') {
    const superat = fotograma.resultat === 'meta'
    const puntuacio = puntuacioSalt(fotograma)
    const text = superat ? aigua ? 'Has travessat tot l’estany!' : 'Has arribat als 1.200 metres!'
      : fotograma.resultat === 'enfonsat' ? 'El nenúfar s’ha enfonsat. Salta una mica més ràpid!'
        : fotograma.resultat === 'temps' ? 'S’ha acabat el temps. Busca el núvol següent.'
          : aigua ? 'Has caigut a l’aigua. Mira on és el nenúfar següent.' : 'Has caigut. Mou-te cap al núvol abans d’aterrar.'
    contingut = <Resultat titol={superat ? 'Ho has aconseguit!' : 'Un altre salt?'} text={text}
      premi={superat ? PREMIS_JOC[joc] : 0} experiencia={superat ? XP_JOC[joc] : 0} aspecte={partida.aspecte} encert={superat}
      assoliment={superat ? 'He superat ' + titol + ' a Sangui!' : undefined}>
      <p className="salt-record"><Icona nom="trofeu" mida={20}/>{puntuacio}{unitat(joc)} · Rècord {partida.records?.[joc] ?? 0}{unitat(joc)}</p>
      {superat && <p role="status" className="nota nota--be">Sang virtual i XP afegides.</p>}
      <AvisJoc partida={partida} joc={joc} descansa={descansa}/>
      <Boto disabled={!potJugar(partida, joc)} onClick={comenca}>Torna a saltar</Boto>
      <Boto tipus="clar" onClick={enrere}>Torna a Jocs</Boto>
    </Resultat>
  } else contingut = <section className="salt-joc">
    <div className="salt-hud"><strong>{aigua ? 'Salts' : 'Alçada'} {puntuacioSalt(fotograma)}/{METES_SALT[joc]}{aigua ? '' : ' m'}</strong>
      {!aigua && <span className={fotograma.temps > TEMPS_CEL - 15 ? 'salt-hud__urgent' : ''} aria-label="Temps restant">{Math.max(0, Math.ceil(TEMPS_CEL - fotograma.temps))} s</span>}
      <button type="button" className="boto-icona" aria-label={pausat ? 'Reprendre el joc' : 'Posar el joc en pausa'} onClick={() => { pressions.current.clear(); posaPausa(!pausat) }}>{pausat ? '▶' : 'Ⅱ'}</button>
    </div>
    <div className="salt-escena">
      {aigua ? <Estany estat={fotograma} aspecte={partida.aspecte}/> : <Cel estat={fotograma} aspecte={partida.aspecte}/>}
      {pausat && <div className="salt-pausa"><h2>Pausa</h2><Boto onClick={() => posaPausa(false)}>Continuar</Boto></div>}
    </div>
    {aigua && <progress className="nenufar-temps" value={fotograma.salt ? 1 : Math.max(0, 1 - fotograma.espera / tempsNenufar(fotograma.pas))} max="1" aria-label="Temps abans que s’enfonsi el nenúfar"/>}
    <div className={'salt-controls' + (aigua ? ' salt-controls--tres' : '')} aria-label="Controls de salt">
      {(aigua ? [-1, 0, 1] : [-1, 1]).map(direccio => <Boto key={direccio} tipus="clar" disabled={pausat}
        aria-label={(aigua ? 'Saltar' : 'Moure en Sangui') + (direccio < 0 ? ' a l’esquerra' : direccio > 0 ? ' a la dreta' : ' recte')}
        onPointerDown={event => prem(event, direccio)} onPointerUp={event => pressions.current.delete(event.pointerId)}
        onPointerCancel={event => pressions.current.delete(event.pointerId)} onLostPointerCapture={event => pressions.current.delete(event.pointerId)}
        onKeyDown={event => teclaBoto(event, direccio)} onKeyUp={event => teclaBoto(event, direccio)}
        onClick={event => { if (event.detail === 0 && aigua && !pausat) saltaAigua(jocActual.current, direccio) }}>
        <span aria-hidden="true">{direccio < 0 ? '←' : direccio > 0 ? '→' : '↑'}</span>
      </Boto>)}
    </div>
    <p className="ajuda">{aigua ? 'Un toc per salt. El nenúfar amb flor és el següent.' : 'Mantén ← → o A/D. En Sangui salta automàticament.'}</p>
  </section>

  return <><Capcalera titol={titol} enrere={enrere}/>{contingut}</>
}
