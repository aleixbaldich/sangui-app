import { useEffect, useRef, useState } from 'react'
import { XP_LLICO } from './nivells.js'
import { Icona, Mascota } from './Art.jsx'
import { LLICONS, UNITATS } from './contingut.js'
import { esOberta, notaMinima, PREMI_LLICO } from './estat.js'
import { Boto, Capcalera, Resultat } from './Interficie.jsx'

export function Cami({ partida, obrir, enrere }) {
  const fetes = LLICONS.filter(llico => partida.lliçons[llico.id]?.superada).length
  const seguent = LLICONS.find(llico => !partida.lliçons[llico.id]?.superada)
  const proxima = useRef(null)

  useEffect(() => {
    if (!seguent || LLICONS.indexOf(seguent) < 3) return
    const frame = requestAnimationFrame(() => proxima.current?.scrollIntoView({ block: 'center' }))
    return () => cancelAnimationFrame(frame)
  }, [seguent])

  return <>
    <Capcalera titol="Aprèn" enrere={enrere} classe="capcalera--apren" ajuda="Segueix el camí cap avall. Supera cada lliçó amb dos encerts de tres per obrir la següent. El primer aprovat dona 10 gotes i 30 XP. Pots repetir les lliçons superades per practicar."/>
    <div className="cami">
      <p className="cami__balanc"><Icona nom="trofeu" mida={18}/>{fetes}/{LLICONS.length} lliçons</p>
      {UNITATS.map((unitat, indexUnitat) => {
        const lliçons = LLICONS.filter(llico => llico.unitat === indexUnitat)
        const bloquejada = !esOberta(partida.lliçons, lliçons[0].id)
        return <section key={unitat.nom} className={'unitat' + (bloquejada ? ' unitat--bloquejada' : '')} aria-label={unitat.nom}>
          <div className="unitat__titol">
            <span>Unitat {indexUnitat + 1}{bloquejada && <Icona nom="pany" mida={13}/>}</span><h2>{unitat.nom}</h2>
          </div>
          <div className="cami__paisatge">
          <svg className="cami__sender" viewBox="0 0 390 500" preserveAspectRatio="none" aria-hidden="true">
            <path d="M105 55C60 130 265 125 273 215S90 305 109 390" fill="none" stroke="#b3c792" strokeWidth="53" strokeLinecap="round"/>
            <path d="M105 55C60 130 265 125 273 215S90 305 109 390" fill="none" stroke="#f5e8b9" strokeWidth="39" strokeLinecap="round"/>
            <path d="M105 55C60 130 265 125 273 215S90 305 109 390" fill="none" stroke="#d1ba83" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round"/>
          </svg>
          <Icona nom="bosc" mida={81} className="cami__arbre cami__arbre--dreta"/>
          <Icona nom="bosc" mida={66} className="cami__arbre cami__arbre--esquerra"/>
          <ol className="nodes">
            {lliçons.map((llico, posicio) => {
              const superada = partida.lliçons[llico.id]?.superada
              const oberta = esOberta(partida.lliçons, llico.id)
              const actual = llico.id === seguent?.id
              const estat = superada ? 'fet' : actual ? 'actual' : 'tancat'
              return <li key={llico.id} ref={actual ? proxima : undefined} className={'node node--' + estat + ' node--posicio-' + posicio}>
                {actual && <div className="node__mascota"><Mascota aspecte={partida.aspecte}/></div>}
                <button type="button" className="node__boto" disabled={!oberta} onClick={() => obrir(llico.id)}
                  aria-current={actual ? 'step' : undefined} aria-label={llico.nom + (superada ? ', superada. Torna a jugar' : oberta ? ', disponible' : ', bloquejada')}>
                  <Icona nom={superada ? 'fet' : oberta ? llico.icona : 'pany'} mida={28}/>
                </button>
                <span className="node__nom">{llico.nom}</span>
                {actual && <span className="node__estat"><Icona nom="gota" mida={14}/>+{PREMI_LLICO}</span>}
              </li>
            })}
          </ol>
          </div>
        </section>
      })}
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
      <div className="llico__illustracio" aria-hidden="true"><Icona nom={llico.icona} mida={60}/><Mascota aspecte={aspecte}/></div>
      <div className="llico__pregunta">
        <h2>{pregunta.text}</h2>
      </div>
      <div className="respostes">
        {pregunta.opcions.map((opcio, n) => {
          const estat = corregida && n === pregunta.correcta ? ' encertada'
            : corregida && n === tria ? ' fallada' : n === tria ? ' triada' : ''
          return <button type="button" key={opcio} className={'resposta' + estat} disabled={corregida}
            aria-pressed={n === tria} onClick={() => posaTria(n)}>
            <span className="resposta__marca" aria-hidden="true">{corregida && n === pregunta.correcta ? <Icona nom="fet" mida={20}/> : n === tria ? <i/> : null}</span>{opcio}
          </button>
        })}
      </div>
      {corregida && <aside className={'explicacio ' + (encert ? 'explicacio--be' : '')} role="status">
        <strong>{encert ? 'Correcte!' : 'La resposta correcta és:'}</strong>
        {!encert && <p className="explicacio__resposta">{pregunta.opcions[pregunta.correcta]}</p>}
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
