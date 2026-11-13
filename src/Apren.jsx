import { useState } from 'react'
import { XP_LLICO } from './nivells.js'
import { Icona, Mascota } from './Art.jsx'
import { LLICONS, UNITATS } from './contingut.js'
import { esOberta, notaMinima, PREMI_LLICO } from './estat.js'
import { Boto, Capcalera, Resultat, Saldo } from './Interficie.jsx'

const desplacaments = [0, -1, 1]

export function Cami({ partida, obrir, enrere }) {
  const fetes = LLICONS.filter(llico => partida.lliçons[llico.id]?.superada).length
  const seguent = LLICONS.find(llico => !partida.lliçons[llico.id]?.superada)

  return <>
    <Capcalera titol="Camí del coneixement" enrere={enrere} classe="capcalera--apren"/>
    <div className="cami">
      <div className="cami__balanc">
        <span><Icona nom="trofeu" mida={21}/><strong>{fetes}/{LLICONS.length}</strong> lliçons</span>
        <Saldo gotes={partida.gotes}/>
      </div>
      <div className="cami__introduccio">
        <div><span className="sobretitol">Aprèn amb en Sangui</span><p>Supera cada lliçó amb dos encerts de tres i desbloqueja la següent.</p></div>
        <Mascota aspecte={partida.aspecte}/>
      </div>
      {UNITATS.map((unitat, index) => {
        const lliçons = LLICONS.filter(llico => llico.unitat === index)
        return <section key={unitat.nom} className="unitat" aria-label={unitat.nom}>
          <div className="unitat__titol">
            <div><span>Unitat {index + 1}</span><h2>{unitat.nom}</h2><p>{unitat.resum}</p></div>
            <Icona nom={unitat.icona} mida={35}/>
          </div>
          <ol className="nodes">
            {lliçons.map((llico, posicio) => {
              const superada = partida.lliçons[llico.id]?.superada
              const oberta = esOberta(partida.lliçons, llico.id)
              const actual = llico.id === seguent?.id
              const estat = superada ? 'fet' : actual ? 'actual' : 'tancat'
              return <li key={llico.id} className={'node node--' + estat} style={{ '--desplacament': desplacaments[posicio % desplacaments.length] }}>
                {actual && <span className="node__crida">Comença aquí</span>}
                <button type="button" className="node__boto" disabled={!oberta} onClick={() => obrir(llico.id)}
                  aria-label={llico.nom + (superada ? ', superada. Torna a jugar' : oberta ? ', disponible' : ', bloquejada')}>
                  <Icona nom={superada ? 'fet' : oberta ? llico.icona : 'pany'} mida={28}/>
                </button>
                <span className="node__nom">{llico.nom}</span>
                <span className="node__estat">{superada ? 'Superada' : oberta ? '+' + PREMI_LLICO + ' gotes' : 'Bloquejada'}</span>
              </li>
            })}
          </ol>
        </section>
      })}
      {fetes === LLICONS.length && <div className="nota">Has completat tot el camí! Pots repetir qualsevol lliçó.</div>}
    </div>
  </>
}

export function Llico({ llico, registre, aspecte, desaResultat, obrir, enrere }) {
  const [respostes, posaRespostes] = useState([])
  const [tria, posaTria] = useState(null)
  const [corregida, posaCorregida] = useState(false)
  const [resultat, posaResultat] = useState(null)
  const index = respostes.length
  const total = llico.preguntes.length
  const pregunta = llico.preguntes[index]

  function avanca() {
    const noves = [...respostes, tria === pregunta.correcta]
    posaRespostes(noves)
    posaTria(null)
    posaCorregida(false)
    if (noves.length === total) {
      const encerts = noves.filter(Boolean).length
      const passa = encerts >= notaMinima(llico)
      posaResultat({ encerts, passa, premi: passa && !registre?.superada ? PREMI_LLICO : 0 })
      desaResultat(llico.id, encerts)
    }
  }

  function repeteix() {
    posaRespostes([])
    posaTria(null)
    posaCorregida(false)
    posaResultat(null)
  }

  if (resultat) {
    const seguent = LLICONS[LLICONS.indexOf(llico) + 1]
    return <>
      <Capcalera titol={llico.nom} enrere={enrere} classe="capcalera--apren"/>
      <Resultat titol={resultat.passa ? 'Lliçó superada!' : 'Ho tornem a provar?'}
        text={resultat.encerts + ' de ' + total + ' encerts. ' + (resultat.passa
          ? seguent ? 'Ja tens disponible la següent lliçó.' : 'Has arribat al final del camí.'
          : 'Necessites ' + notaMinima(llico) + ' encerts per avançar.')}
        premi={resultat.premi} experiencia={resultat.premi > 0 ? XP_LLICO : 0} aspecte={aspecte} encert={resultat.passa}
        assoliment={resultat.passa ? 'He superat el quiz «' + llico.nom + '» amb ' + resultat.encerts + ' de ' + total + ' encerts.' : undefined}>
        {resultat.passa && seguent
          ? <Boto onClick={() => obrir(seguent.id)}>Següent lliçó</Boto>
          : <Boto onClick={resultat.passa ? enrere : repeteix}>{resultat.passa ? 'Torna al camí' : 'Repeteix la lliçó'}</Boto>}
        {(!resultat.passa || seguent) && <Boto tipus="clar" onClick={enrere}>Torna al camí</Boto>}
      </Resultat>
    </>
  }

  const encert = tria === pregunta.correcta
  return <>
    <Capcalera titol={llico.nom} enrere={enrere} classe="capcalera--apren"/>
    <section className="llico">
      <div className="llico__progres">
        <progress aria-label="Progrés de la lliçó" value={index + Number(corregida)} max={total}/>
        <strong>{index + 1}/{total}</strong>
      </div>
      <div className="llico__pregunta">
        <span className="sobretitol">Tria la resposta correcta</span>
        <h2>{pregunta.text}</h2>
      </div>
      <div className="respostes">
        {pregunta.opcions.map((opcio, n) => {
          const estat = corregida && n === pregunta.correcta ? ' encertada'
            : corregida && n === tria ? ' fallada' : n === tria ? ' triada' : ''
          return <button type="button" key={opcio} className={'resposta' + estat} disabled={corregida}
            aria-pressed={n === tria} onClick={() => posaTria(n)}>
            <span>{n + 1}</span>{opcio}
            {corregida && n === pregunta.correcta && <Icona nom="fet" mida={22}/>}
          </button>
        })}
      </div>
      {corregida && <aside className={'explicacio ' + (encert ? 'explicacio--be' : '')} role="status">
        <strong>{encert ? 'Ben encertat!' : 'Ara ja ho saps!'}</strong>
        <p>{pregunta.explicacio}</p>
        <a href={pregunta.font} target="_blank" rel="noreferrer">Font · Banc de Sang i Teixits</a>
      </aside>}
      <Boto className="llico__continua" tipus="verd" disabled={tria === null}
        onClick={corregida ? avanca : () => posaCorregida(true)}>
        {corregida ? index + 1 === total ? 'Veure el resultat' : 'Continua' : 'Comprova'}
      </Boto>
    </section>
  </>
}
