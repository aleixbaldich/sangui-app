import { useEffect, useId, useRef, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { AvisJoc, Boto, Capcalera, Resultat, Saldo } from './Interficie.jsx'
import { potJugar } from './cura.js'
import { XP_JOC } from './nivells.js'
import {
  alturaTerreny, avancaCursa, iniciaCursa, MILLORES_RODES, PREUS_RODES,
  TEMPS_RELLOTGE, TERRENYS, terrenyObert,
} from './rodes.js'
import { PREMIS_JOC } from './estat.js'
import './rodes.css'

const dreta = ['ArrowRight', 'KeyD']
const esquerra = ['ArrowLeft', 'KeyA']
const PAS = 1 / 120
const DURADA_BOLCADA = 800

function Roda({ x, angle }) {
  return <g transform={`translate(${x} 10) rotate(${angle})`}>
    <circle r="10" fill="#342936" stroke="#522f38" strokeWidth="2"/>
    <circle r="6" fill="#c0cccb" stroke="#645c6c" strokeWidth="1.5"/>
    <path d="M-4 0h8M0-4v8" stroke="#645c6c" strokeWidth="1.3"/>
  </g>
}

function Cotxe({ aspecte, girRodes }) {
  return <>
    <path d="M-31 5h62v9h-62z" fill="#653e42"/>
    <path d="m-15 1 7-17h19L23 1" fill="#bce2ec" stroke="#643743" strokeWidth="2.5" strokeLinejoin="round"/>
    <g transform="translate(-12 -28) scale(.14)">
      <Mascota aspecte={aspecte}/>
    </g>
    <path d="M-31 7v-5l8-7 13 2 7 3h26q9 0 11 5v7h-64Z" fill="#dc5056" stroke="#62343e" strokeWidth="2.7" strokeLinejoin="round"/>
    <path d="M-23 1h10m20 3h17" stroke="#ff9b8f" strokeWidth="2.6" strokeLinecap="round"/>
    <path d="M28 5h6v5h-6z" fill="#ffe3a1" stroke="#824549" strokeWidth="1.5"/>
    <path d="M-31 6h5v4h-5z" fill="#ff9e97"/>
    <Roda x={-23} angle={girRodes}/>
    <Roda x={23} angle={girRodes}/>
  </>
}

function Paisatge({ cursa, aspecte }) {
  const id = useId()
  const { terreny, x, y, angle, peces, recollides } = cursa
  const [cel, horitzo, lluny, marge, terra, vora] = terreny.colors
  const camera = Math.max(0, Math.min(x - 105, terreny.longitud - 329))
  const centre = alturaTerreny(terreny, camera + 145)
  const vertical = (altura) => 181 + centre - altura
  const cami = Array.from({ length: 51 }, (_, i) => {
    const px = i * 8 - 5
    return (i ? 'L' : 'M') + px + ' ' + vertical(alturaTerreny(terreny, camera + px)).toFixed(2)
  }).join(' ')
  const turons = Array.from({ length: 23 }, (_, i) => {
    const px = i * 18
    const fons = 120 + 14 * Math.sin((px + camera * .28) / 64) + 8 * Math.sin((px + camera * .28) / 29)
    return (i ? 'L' : 'M') + px + ' ' + fons.toFixed(1)
  }).join(' ')
  const meta = terreny.longitud - camera

  return <svg className="rodes-paisatge" viewBox="0 0 390 248" role="img" aria-label={'Circuit de ' + terreny.nom.toLowerCase()}>
    <defs>
      <linearGradient id={id + 'cel'} x2="0" y2="1"><stop stopColor={cel}/><stop offset="1" stopColor={horitzo}/></linearGradient>
      <linearGradient id={id + 'terra'} x2="0" y2="1"><stop stopColor={terra}/><stop offset="1" stopColor={vora}/></linearGradient>
      <pattern id={id + 'meta'} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#fff3db"/><path d="M0 0h4v4H0zm4 4h4v4H4z" fill="#4b3544"/>
      </pattern>
    </defs>
    <rect width="390" height="248" fill={`url(#${id}cel)`}/>
    <circle cx="302" cy="40" r="19" fill="#fff5b5" opacity=".85"/>
    <g fill="#fff9e9" opacity=".71">
      <path transform={`translate(${-(camera * .10 % 50)} 0)`} d="M29 59q1-8 9-8 4-12 16-8 7 0 10 8 8 1 10 8z"/>
      <path d="M166 41q4-8 11-7 3-9 13-7 7 0 9 7 9 0 12 7z"/>
    </g>
    <path d={turons + 'L396 248H0Z'} fill={lluny}/>
    <path d={cami + 'L395 260H-5Z'} fill={`url(#${id}terra)`}/>
    <path d={cami} fill="none" stroke={vora} strokeWidth="9"/>
    <path d={cami} fill="none" stroke={marge} strokeWidth="5"/>
    {meta < 412 && <g transform={`translate(${meta} ${vertical(alturaTerreny(terreny, terreny.longitud))})`}>
      <path d="M0 2v-58" stroke="#65484c" strokeWidth="3"/>
      <path d="M2-54h34v23H2z" fill={`url(#${id}meta)`} stroke="#65484c" strokeWidth="1.5"/>
    </g>}
    {peces.map(peca => {
      if (recollides.has(peca.id) || peca.x < camera - 12 || peca.x > camera + 402) return null
      const rellotge = peca.tipus === 'rellotge'
      return <g key={peca.id} transform={`translate(${peca.x - camera} ${vertical(peca.y)})`} stroke={rellotge ? '#336e87' : '#96283e'} strokeWidth="1.8">
        {rellotge ? <>
          <circle r="9" fill="#d1f3ff"/>
          <path d="M0-5v5l4 2M-3-11h6" fill="none" strokeLinecap="round"/>
        </> : <>
          <path d="M2-10C-2-7-8-2-8 3a8 8 0 0 0 16 0c0-5-7-8-6-13Z" fill="#ef6373"/>
          <path d="m-4-1 3-4" stroke="#ffcac4" strokeLinecap="round"/>
        </>}
      </g>
    })}
    <g transform={`translate(${x - camera} ${vertical(y)}) rotate(${-angle * 180 / Math.PI})`}>
      <Cotxe aspecte={aspecte} girRodes={x * 5.8}/>
    </g>
  </svg>
}

function Garatge({ partida, terreny, triaTerreny, millora, comenca, descansa }) {
  const { superats, millores } = partida.garatge
  return <section className="garatge">
    <div className="garatge__presentacio">
      <div><span className="sobretitol">Circuit de muntanya</span><h2>Al volant, Sangui!</h2>
        <p>Recull gotes i rellotges. Afluixa abans dels cims per evitar bolcar.</p></div>
      <svg viewBox="-37 -36 76 62" width="92" height="74" aria-hidden="true"><Cotxe aspecte={partida.aspecte} girRodes={0}/></svg>
    </div>
    <div className="garatge__saldo"><Saldo gotes={partida.gotes} prefix="Saldo · "/></div>
    <div className="garatge__bloc">
      <h2>Tria un terreny</h2>
      <div className="garatge__terrenys">
        {TERRENYS.map((opcio, i) => {
          const obert = terrenyObert(superats, opcio.id)
          return <button type="button" className="terreny" key={opcio.id} disabled={!obert}
            aria-pressed={terreny.id === opcio.id} onClick={() => triaTerreny(opcio.id)}>
            <span className="terreny__mostra" style={{ '--cel': opcio.colors[0], '--marge': opcio.colors[3] }}/>
            <span><strong>{opcio.nom}</strong><small>{obert ? opcio.detall : 'Supera ' + TERRENYS[i - 1].nom}</small></span>
            <Icona nom={!obert ? 'pany' : superats.includes(opcio.id) ? 'fet' : 'estrella'} mida={18}/>
          </button>
        })}
      </div>
    </div>
    <AvisJoc partida={partida} joc="cursa" descansa={descansa}/>
    <Boto onClick={comenca} disabled={!potJugar(partida, 'cursa')} icona="energia">Comença la cursa</Boto>
    <div className="garatge__bloc">
      <h2>Millora el cotxe</h2>
      <div className="garatge__millores">
        {MILLORES_RODES.map(opcio => {
          const nivell = millores[opcio.id]
          const preu = PREUS_RODES[nivell]
          return <div className="millora" key={opcio.id}>
            <Icona nom={opcio.icona} mida={25}/>
            <div><strong>{opcio.nom} · {nivell}/{PREUS_RODES.length}</strong><small>{opcio.detall}</small></div>
            <Boto tipus="clar" disabled={!preu || preu > partida.gotes}
              aria-label={preu ? 'Millorar ' + opcio.nom + ' per ' + preu + ' gotes' : opcio.nom + ' al màxim'}
              onClick={() => millora(opcio.id)}>{preu ? <><Icona nom="gota" mida={15}/>{preu}</> : 'Màxim'}</Boto>
          </div>
        })}
      </div>
    </div>
  </section>
}

export function SobreRodes({ partida, accio, iniciaJoc, descansa, enrere }) {
  const [fase, posaFase] = useState('garatge')
  const [tria, posaTria] = useState(TERRENYS[0].id)
  const [fotograma, dibuixa] = useState(null)
  const [direccio, posaDireccio] = useState(0)
  const cursa = useRef(null)
  const pressions = useRef(new Map())
  const terreny = TERRENYS.find(t => t.id === tria)

  function inicia(id = tria) {
    const circuit = TERRENYS.find(t => t.id === id)
    if (!circuit || !terrenyObert(partida.garatge.superats, id)) return
    const intent = globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()
    if (!iniciaJoc('cursa', intent)) return
    pressions.current.clear()
    posaDireccio(0)
    posaTria(id)
    cursa.current = iniciaCursa(circuit, partida.garatge.millores, intent)
    dibuixa({ ...cursa.current })
    posaFase('cursa')
  }

  function controla(clau, sentit) {
    if (sentit) pressions.current.set(clau, sentit)
    else pressions.current.delete(clau)
    posaDireccio(Math.sign([...pressions.current.values()].reduce((suma, n) => suma + n, 0)))
  }

  function toca(event, costat) {
    if (event.button !== 0 || cursa.current?.resultat) return
    if (costat) event.stopPropagation()
    const marc = event.currentTarget.getBoundingClientRect()
    const sentit = costat || (event.clientX - marc.left < marc.width / 2 ? -1 : 1)
    event.currentTarget.setPointerCapture(event.pointerId)
    controla(event.pointerId, sentit)
  }

  const deixa = event => controla(event.pointerId, 0)
  const controlsTactils = {
    onPointerUp: deixa, onPointerCancel: deixa, onLostPointerCapture: deixa,
  }
  function pedalTeclat(event, sentit) {
    if (event.code !== 'Space' && event.code !== 'Enter') return
    event.preventDefault()
    controla(event.code, event.type === 'keydown' ? sentit : 0)
  }

  useEffect(() => {
    if (fase !== 'cursa') return
    let raf, abans, iniciBolcada, pendent = 0
    const mapa = pressions.current

    function teclat(event) {
      const sentit = dreta.includes(event.code) ? 1 : esquerra.includes(event.code) ? -1 : 0
      if (!sentit) return
      event.preventDefault()
      if (cursa.current.resultat) return
      controla(event.code, event.type === 'keydown' ? sentit : 0)
    }

    function perdFocus() {
      mapa.clear()
      posaDireccio(0)
    }

    function actualitza(ara) {
      const estat = cursa.current
      if (abans !== undefined) pendent += Math.min(.05, (ara - abans) / 1000)
      abans = ara
      const control = Math.sign([...mapa.values()].reduce((suma, n) => suma + n, 0))
      while (pendent >= PAS && !estat.resultat) {
        avancaCursa(estat, control, PAS)
        pendent -= PAS
      }
      if (!estat.resultat) {
        dibuixa({ ...estat })
        raf = requestAnimationFrame(actualitza)
        return
      }
      if (iniciBolcada === undefined) {
        mapa.clear()
        posaDireccio(0)
        accio({ tipus: 'resultatRodes', id: estat.id, terreny: estat.terreny.id, meta: estat.resultat === 'meta', gotes: estat.gotes })
      }
      if (estat.resultat === 'bolcada') {
        iniciBolcada ??= ara
        const fraccio = Math.min(1, (ara - iniciBolcada) / DURADA_BOLCADA)
        const progrés = 1 - (1 - fraccio) ** 2
        const sostre = alturaTerreny(estat.terreny, estat.x) + 16
        const angleFinal = Math.sign(estat.angle || estat.gir || 1) * Math.PI
        dibuixa({
          ...estat,
          y: estat.y + (sostre - estat.y) * progrés,
          angle: estat.angle + (angleFinal - estat.angle) * progrés,
        })
        if (fraccio < 1) {
          raf = requestAnimationFrame(actualitza)
          return
        }
      } else dibuixa({ ...estat })
      posaFase('resultat')
    }

    window.addEventListener('keydown', teclat)
    window.addEventListener('keyup', teclat)
    window.addEventListener('blur', perdFocus)
    raf = requestAnimationFrame(actualitza)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', teclat)
      window.removeEventListener('keyup', teclat)
      window.removeEventListener('blur', perdFocus)
      mapa.clear()
    }
  }, [fase, accio])

  let contingut
  if (fase === 'garatge') {
    contingut = <Garatge partida={partida} terreny={terreny} triaTerreny={posaTria}
      millora={id => accio({ tipus: 'milloraRodes', id })} comenca={() => inicia()} descansa={descansa}/>
  } else if (fase === 'resultat') {
    const meta = fotograma.resultat === 'meta'
    const seguent = TERRENYS[TERRENYS.indexOf(terreny) + 1]
    const text = meta
      ? 'Has arribat a la meta de ' + terreny.nom.toLowerCase() + '. ' + (seguent ? 'Ja pots córrer a ' + seguent.nom.toLowerCase() + '.' : 'Has superat tots els terrenys!')
      : fotograma.resultat === 'bolcada' ? 'El cotxe ha bolcat. Afluixa abans dels cims. Si el morro puja massa a l’aire, toca el fre.' : 'S’ha acabat el temps. Agafa els rellotges del circuit per allargar la cursa.'
    const premi = fotograma.gotes + (meta ? PREMIS_JOC.cursa : 0)
    contingut = <Resultat titol={meta ? 'Has arribat a la meta!' : 'Fi de la cursa'} text={text} premi={premi}
      aspecte={partida.aspecte} encert={meta} experiencia={meta ? XP_JOC.cursa : 0}
      assoliment={meta ? 'He arribat a la meta del circuit de ' + terreny.nom.toLowerCase() + ' a Sangui sobre rodes!' : undefined}>
      {premi > 0 && <p className="nota nota--be" role="status">Gotes afegides al saldo.</p>}
      <AvisJoc partida={partida} joc="cursa" descansa={descansa}/>
      {meta && seguent
        ? <Boto disabled={!potJugar(partida, 'cursa')} onClick={() => inicia(seguent.id)}>Següent terreny · {seguent.nom}</Boto>
        : <Boto disabled={!potJugar(partida, 'cursa')} onClick={() => inicia()}>Torna a provar</Boto>}
      <Boto tipus="clar" onClick={() => posaFase('garatge')}>Torna al garatge</Boto>
    </Resultat>
  } else {
    const temps = Math.ceil(fotograma.temps)
    const distancia = Math.floor(Math.min(fotograma.x / terreny.longitud * 100, 100))
    const bolcat = fotograma.resultat === 'bolcada'
    contingut = <section className="rodes-cursa" onPointerDown={event => toca(event, 0)} {...controlsTactils}>
      <div className="rodes-hud">
        <span className={temps < 6 ? 'rodes-hud__urgent' : ''}><Icona nom="rellotge" mida={19}/><strong aria-label={'Temps restant: ' + temps + ' segons'}>{temps} s</strong></span>
        <span><Icona nom="gota" mida={20}/><strong>{fotograma.gotes}</strong></span>
        <span>{terreny.nom} · {distancia}%</span>
      </div>
      <progress aria-label="Distància fins a la meta" value={distancia} max={100}/>
      <div className="rodes-escena">
        <Paisatge cursa={fotograma} aspecte={partida.aspecte}/>
      </div>
      <div className="pedals" aria-label="Controls de conducció">
        <Boto tipus="blau" className={direccio < 0 ? 'premut' : ''} disabled={bolcat} onPointerDown={event => toca(event, -1)}
          onKeyDown={event => pedalTeclat(event, -1)} onKeyUp={event => pedalTeclat(event, -1)} icona="enrere">Frena / enrere</Boto>
        <Boto className={direccio > 0 ? 'premut' : ''} disabled={bolcat} onPointerDown={event => toca(event, 1)}
          onKeyDown={event => pedalTeclat(event, 1)} onKeyUp={event => pedalTeclat(event, 1)} icona="energia">Accelera</Boto>
      </div>
      {bolcat
        ? <p className="rodes-ajuda" role="status">El cotxe ha bolcat!</p>
        : <p className="rodes-ajuda">Dosifica els pedals o les fletxes ← →. A l’aire, el fre abaixa el morro. Cada rellotge suma {TEMPS_RELLOTGE} segons.</p>}
    </section>
  }
  return <>
    <Capcalera titol="Sangui sobre rodes" enrere={enrere}/>
    {contingut}
  </>
}
