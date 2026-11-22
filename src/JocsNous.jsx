import { useEffect, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { AvisJoc, Boto, Capcalera, Resultat } from './Interficie.jsx'
import { potJugar } from './cura.js'
import { ArtJocLogic, Camins, Mosaic, Sudoku } from './JocsLogica.jsx'
import { JOCS_LOGICA } from './jocsLogica.js'
import { avancaMinijoc, COSTATS, iniciaMinijoc, JOCS_NOUS, jugaMinijoc, llargadaCodi, llumActiva, margeOrbita,
  MIDA_CIRCUIT, objectesRebost, premiMinijoc, puntsConnectats, SIMBOLS_LLUM, tempsCaiguda } from './jocsNous.js'
import './jocsNous.css'

const nomsLlums = ['Cor', 'Estrella', 'Gota', 'Llamp']
const nomsObjectes = { ampolla: 'Aigua', menjar: 'Poma', entrepa: 'Entrepà', molles: 'Ressort' }

function Rebost({ estat, aspecte, juga }) {
  const objectes = objectesRebost(estat)
  const progres = estat.temps / tempsCaiguda(estat.torn)
  return <div className="minijoc-rebost" role="group" aria-label="Carrils del rebost">
    {objectes.map((objecte, i) => <button key={i} type="button" className="minijoc-rebost__carril" onClick={() => juga(i)}
      aria-label={`${['Esquerra', 'Centre', 'Dreta'][i]}${objecte ? ', ' + nomsObjectes[objecte] : ', buit'}`} aria-pressed={i === estat.carril}>
      {objecte && <span className="minijoc-rebost__objecte" style={{ top: `${5 + progres * 66}%` }}><Icona nom={objecte} mida={38}/></span>}
      {i === estat.carril && <Mascota aspecte={aspecte}/>}
    </button>)}
  </div>
}

function Llums({ estat, juga }) {
  const mostra = estat.fase === 'mostra'
  const activa = llumActiva(estat)
  return <>
    <p className="minijoc-estat" role="status">{mostra ? 'Mira la seqüència' : `Repeteix la seqüència · ${estat.respostes}/${llargadaCodi(estat)}`}</p>
    <div className="minijoc-llums" role="group" aria-label="Símbols del codi">
      {SIMBOLS_LLUM.map((icona, i) => <button key={icona} type="button" className={'minijoc-llums__boto minijoc-llums__boto--' + icona}
        data-encesa={activa === i || undefined} disabled={mostra} onClick={() => juga(i)}>
        <Icona nom={icona} mida={40}/><span>{nomsLlums[i]}</span>
      </button>)}
    </div>
  </>
}

function Circuit({ estat, juga }) {
  const connectats = puntsConnectats(estat.peces)
  return <>
    <p className="minijoc-estat" role="status">{estat.resolt ? 'Circuit connectat!' : `Girs disponibles ${estat.moviments}`}</p>
    <div className="minijoc-circuit">
      <span className="minijoc-circuit__entrada" title="Inici"><Icona nom="energia" mida={25}/></span>
      <div className="minijoc-circuit__tauler" role="group" aria-label="Tauler del circuit">
        {estat.peces.map((peça, i) => {
          const oberts = COSTATS.filter((_, costat) => peça & (1 << costat))
          return <button key={i} type="button" className="minijoc-circuit__peca" disabled={estat.resolt}
            data-encesa={connectats.has(i) || undefined} onClick={() => juga(i)}
            aria-label={`Fila ${Math.floor(i / MIDA_CIRCUIT) + 1}, columna ${i % MIDA_CIRCUIT + 1}: ${oberts.join(' i ')}`}>
            {oberts.map(costat => <span key={costat} className={'minijoc-circuit__linia minijoc-circuit__linia--' + costat}/>)}
          </button>
        })}
      </div>
      <span className="minijoc-circuit__sortida" title="Objectiu"><Icona nom="estrella" mida={25}/></span>
    </div>
    {estat.resolt && <Boto onClick={() => juga('seguent')}>Circuit següent</Boto>}
  </>
}

function Orbita({ estat, aspecte, juga }) {
  const marge = margeOrbita(estat.punts)
  return <>
    <div className="minijoc-orbita" aria-hidden="true" style={{
      '--inici-objectiu': `${estat.objectiu - marge}deg`, '--amplada-objectiu': `${marge * 2}deg`, '--angle': `${estat.angle}deg`,
    }}>
      <Mascota aspecte={aspecte}/>
      <div className="minijoc-orbita__gir"><Icona nom="estrella" mida={32}/></div>
    </div>
    <p className="minijoc-estat" role="status">{estat.encert === null ? 'Espera la zona daurada' : estat.encert ? 'Estrella atrapada!' : 'Fora de la zona daurada'}</p>
    <Boto onClick={() => juga()}>Atrapa l’estrella</Boto>
  </>
}

const taulers = { rebostexpress: Rebost, codidellums: Llums, circuitdellum: Circuit, orbitaestellar: Orbita,
  caminsdecolors: Camins, sudoku: Sudoku, mosaiclliscant: Mosaic }
const missatgesFinal = {
  rebostexpress: 'El rebost ja és ple.', codidellums: 'Has recordat els quatre codis.',
  circuitdellum: 'Has encès les tres estrelles.', orbitaestellar: 'Has atrapat totes les estrelles.',
}

export function JocNou({ joc, partida, iniciaJoc, accio, descansa, enrere }) {
  const [estat, posaEstat] = useState(null)
  const [pausat, posaPausa] = useState(false)
  const dades = JOCS_NOUS[joc]
  const Tauler = taulers[joc]
  const actiu = Boolean(estat && !estat.final)
  const anima = actiu && (joc === 'rebostexpress' || joc === 'orbitaestellar' || (joc === 'codidellums' && estat.fase === 'mostra'))

  function comenca() {
    const id = `${joc}:${globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()}`
    if (!iniciaJoc(joc, id)) return
    posaPausa(false)
    posaEstat({ ...iniciaMinijoc(joc, id, Math.floor(Math.random() * 2 ** 32)), recordInicial: partida.records[joc] })
  }

  useEffect(() => {
    if (!actiu) return
    const atura = () => posaPausa(true)
    const visibilitat = () => { if (document.hidden) atura() }
    window.addEventListener('blur', atura)
    document.addEventListener('visibilitychange', visibilitat)
    return () => {
      window.removeEventListener('blur', atura)
      document.removeEventListener('visibilitychange', visibilitat)
    }
  }, [actiu])

  useEffect(() => {
    if (!anima || pausat) return
    let abans, frame
    function avanca(ara) {
      const dt = abans === undefined ? 0 : Math.min(.05, (ara - abans) / 1000)
      abans = ara
      if (dt > 0) posaEstat(actual => avancaMinijoc(actual, dt))
      frame = requestAnimationFrame(avanca)
    }
    frame = requestAnimationFrame(avanca)
    return () => cancelAnimationFrame(frame)
  }, [anima, pausat])

  useEffect(() => {
    if (estat?.final) accio({ tipus: 'resultatMinijoc', joc, id: estat.id, puntuacio: estat.punts })
  }, [accio, estat, joc])

  const potComencar = potJugar(partida, joc)
  const avis = <AvisJoc partida={partida} joc={joc} descansa={descansa}/>
  let contingut
  if (!estat) {
    contingut = <section className="minijoc-inici">
      <ArtJocNou joc={joc}/>
      <p>{dades.instruccions}</p>
      <strong>Rècord {partida.records[joc]} {dades.unitat}</strong>
      {avis}
      <Boto disabled={!potComencar} onClick={comenca}>Comença a jugar</Boto>
    </section>
  } else if (estat.final) {
    const premi = premiMinijoc(joc, estat.punts)
    const completat = estat.punts === dades.maxim
    const recordNou = estat.punts > estat.recordInicial
    contingut = <Resultat titol={`${estat.punts}/${dades.maxim} ${dades.unitat}`} aspecte={partida.aspecte} encert={estat.punts > 0}
      etiqueta={completat ? 'Repte completat' : 'Fi de la partida'} text={completat ? dades.missatgeFinal ?? missatgesFinal[joc] : recordNou ? 'Nou rècord!' : undefined}
      premi={premi.gotes} experiencia={premi.experiencia}
      assoliment={recordNou ? `He aconseguit ${estat.punts}/${dades.maxim} ${dades.unitat} al minijoc ${dades.nom} de Sangui!` : undefined}>
      {avis}
      <Boto disabled={!potComencar} onClick={comenca}>Torna a jugar</Boto>
      <Boto tipus="clar" onClick={enrere}>Torna a Jocs</Boto>
    </Resultat>
  } else {
    contingut = <section className="minijoc-partida">
      <div className="minijoc-marcador">
        <strong>{estat.punts}/{dades.maxim} {dades.unitat}</strong>
        {estat.vides !== undefined && <span className="minijoc-vides" role="status" aria-label={`${estat.vides} cors disponibles`}>
          {[0, 1, 2].map(i => <Icona key={i} nom="cor" mida={19} className={i < estat.vides ? undefined : 'minijoc-cor-perdut'}/>)}
        </span>}
        <button type="button" className="boto-icona" aria-label={pausat ? 'Reprendre el joc' : 'Posar el joc en pausa'}
          onClick={() => posaPausa(!pausat)}>{pausat ? '▶' : 'Ⅱ'}</button>
      </div>
      {pausat ? <div className="minijoc-pausa"><h2>Pausa</h2><Boto onClick={() => posaPausa(false)}>Continua</Boto></div>
        : <Tauler estat={estat} aspecte={partida.aspecte} juga={boto => posaEstat(actual => jugaMinijoc(actual, boto))}/>}
    </section>
  }
  return <><Capcalera titol={dades.nom} enrere={enrere}/>{contingut}</>
}

export function ArtJocNou({ joc }) {
  if (Object.hasOwn(JOCS_LOGICA, joc)) return <ArtJocLogic joc={joc}/>
  const icones = {
    rebostexpress: ['ampolla', 'entrepa', 'menjar'], codidellums: SIMBOLS_LLUM,
    circuitdellum: ['energia', 'estrella'], orbitaestellar: ['estrella', 'nit'],
  }
  return <span className={'minijoc-art minijoc-art--' + joc} aria-hidden="true">
    {icones[joc].map(icona => <Icona key={icona} nom={icona} mida={33}/>)}
  </span>
}
