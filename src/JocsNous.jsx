import { useEffect, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { ParellesJoc } from './ArtJocs.jsx'
import { AvisJoc, Boto, Capcalera, Resultat } from './Interficie.jsx'
import { potJugar } from './cura.js'
import { ArtJocLogic, Camins, Mosaic, Sudoku } from './JocsLogica.jsx'
import { JOCS_LOGICA } from './jocsLogica.js'
import { avancaMinijoc, CARTES_PLASMA, COSTATS, iniciaMinijoc, JOCS_NOUS, jugaMinijoc, llargadaCodi, llumActiva, margeOrbita,
  objectesRebost, premiMinijoc, puntsConnectats, SIMBOLS_LLUM, tempsCaiguda } from './jocsNous.js'
import './jocsNous.css'

const nomsLlums = ['Cor', 'Estrella', 'Gota', 'Llamp']
const nomsObjectes = { ampolla: 'Aigua', menjar: 'Poma', entrepa: 'Entrepà', molles: 'Ressort' }

function Plasma({ estat, juga }) {
  const mostra = estat.temps > 0
  return <>
    <p className="minijoc-estat" role="status">{estat.resolt ? 'Tauler complet!' : mostra ? `Memoritza les cartes · ${Math.ceil(estat.temps)} s`
      : `Parelles trobades ${estat.trobades.length / 2}/${estat.cartes.length / 2}`}</p>
    <div className="tauler" role="group" aria-label="Cartes del Plasma Puzzle">
      {estat.cartes.map((valor, index) => {
        const aparellada = estat.trobades.includes(index)
        const visible = mostra || aparellada || estat.oberta === index
        const carta = CARTES_PLASMA[valor]
        return <button key={index} type="button" className={'carta ' + (visible ? 'tonalitat-' + carta.color : 'carta--tapada') + (aparellada ? ' carta--feta' : '')}
          aria-label={`Carta ${index + 1}, ${visible ? carta.nom : 'tapada'}${aparellada ? ', aparellada' : ''}`}
          disabled={visible} onClick={() => juga(index)}>{visible ? <Icona nom={carta.icona} mida={33}/> : '?'}</button>
      })}
    </div>
    {estat.resolt && <Boto onClick={() => juga('seguent')}>Tauler següent</Boto>}
  </>
}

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
    <div className="minijoc-circuit" style={{ '--columnes': estat.mida }}>
      <span className="minijoc-circuit__entrada" title="Inici"><Icona nom="energia" mida={25}/></span>
      <div className="minijoc-circuit__tauler" role="group" aria-label="Tauler del circuit">
        {estat.peces.map((peça, i) => {
          const oberts = COSTATS.filter((_, costat) => peça & (1 << costat))
          return <button key={i} type="button" className="minijoc-circuit__peca" disabled={estat.resolt}
            data-encesa={connectats.has(i) || undefined} onClick={() => juga(i)}
            aria-label={`Fila ${Math.floor(i / estat.mida) + 1}, columna ${i % estat.mida + 1}: ${oberts.join(' i ')}`}>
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
    <p className="minijoc-estat">Espera que l’estrella entri a la zona daurada.</p>
    <Boto onClick={() => juga()}>Atrapa l’estrella</Boto>
  </>
}

const taulers = { puzle: Plasma, rebostexpress: Rebost, codidellums: Llums, circuitdellum: Circuit, orbitaestellar: Orbita,
  caminsdecolors: Camins, sudoku: Sudoku, mosaiclliscant: Mosaic }
export function JocNou({ joc, partida, iniciaJoc, accio, descansa, enrere }) {
  const [estat, posaEstat] = useState(null)
  const [pausat, posaPausa] = useState(false)
  const dades = JOCS_NOUS[joc]
  const etiquetaPunts = punts => `${punts} ${punts === 1 ? dades.singular : dades.unitat}`
  const Tauler = taulers[joc]
  const actiu = Boolean(estat && !estat.final)
  const cronometre = joc === 'caminsdecolors'
  const anima = actiu && (joc === 'rebostexpress' || joc === 'orbitaestellar' || (joc === 'codidellums' && estat.fase === 'mostra')
    || (joc === 'puzle' && estat.temps > 0)
    || (cronometre && !estat.resolt))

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
    const interval = cronometre ? 100 : 0
    function avanca(ara) {
      abans ??= ara
      const transcorregut = ara - abans
      if (transcorregut > 0 && transcorregut >= interval) {
        const dt = cronometre ? transcorregut / 1000 : Math.min(.05, transcorregut / 1000)
        abans = ara
        posaEstat(actual => avancaMinijoc(actual, dt))
      }
      frame = requestAnimationFrame(avanca)
    }
    frame = requestAnimationFrame(avanca)
    return () => cancelAnimationFrame(frame)
  }, [anima, cronometre, pausat])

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
      <strong>Rècord {etiquetaPunts(partida.records[joc])}</strong>
      {avis}
      <Boto disabled={!potComencar} onClick={comenca}>Comença a jugar</Boto>
    </section>
  } else if (estat.final) {
    const premi = premiMinijoc(joc, estat.punts)
    const recordNou = estat.punts > estat.recordInicial
    contingut = <Resultat titol={etiquetaPunts(estat.punts)} aspecte={partida.aspecte} encert={estat.punts > 0}
      etiqueta={recordNou ? 'Nou rècord' : 'Fi de la partida'} text={estat.motiuFinal}
      premi={premi.gotes} experiencia={premi.experiencia}
      assoliment={recordNou ? `He aconseguit ${etiquetaPunts(estat.punts)} al minijoc ${dades.nom} de Sangui!` : undefined}>
      {avis}
      <Boto disabled={!potComencar} onClick={comenca}>Torna a jugar</Boto>
      <Boto tipus="clar" onClick={enrere}>Torna a Jocs</Boto>
    </Resultat>
  } else {
    contingut = <section className="minijoc-partida">
      <div className="minijoc-marcador">
        <strong>{etiquetaPunts(estat.punts)}</strong>
        {cronometre && <span role="timer" aria-label="Temps restant">{Math.ceil(estat.temps)} s</span>}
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
  if (joc === 'puzle') return <ParellesJoc/>
  if (Object.hasOwn(JOCS_LOGICA, joc)) return <ArtJocLogic joc={joc}/>
  const icones = {
    rebostexpress: ['ampolla', 'entrepa', 'menjar'], codidellums: SIMBOLS_LLUM,
    circuitdellum: ['energia', 'estrella'], orbitaestellar: ['estrella', 'nit'],
  }
  return <span className={'minijoc-art minijoc-art--' + joc} aria-hidden="true">
    {icones[joc].map(icona => <Icona key={icona} nom={icona} mida={33}/>)}
  </span>
}
