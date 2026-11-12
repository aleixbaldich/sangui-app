import { useEffect, useState } from 'react'
import { Icona, Mostrador } from './Art.jsx'
import { JOCS } from './contingut.js'
import { AvisJoc, Boto, Capcalera, Resultat, Saldo } from './Interficie.jsx'
import { PREMIS_JOC } from './estat.js'
import { COST_JOC, potJugar } from './cura.js'

const novaId = () => globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()

export function Vestíbul({ partida, enrere, navega }) {
  return <>
    <Capcalera titol="Jocs i quiz" enrere={enrere}/>
    <Mostrador jocs/>
    <div className="saldo-flotant"><Saldo gotes={partida.gotes} prefix="Saldo · "/></div>
    <div className="jocs__descans">
      <p><Icona nom="energia" mida={19}/><strong>{Math.floor(partida.energia)} d’energia</strong>{partida.cura.dormint && ' · Dormint'}</p>
      <p>El camí del coneixement i els objectius solidaris estan disponibles encara que en Sangui descansi.</p>
      {(partida.cura.dormint || partida.energia < 10) && <Boto tipus="clar" onClick={() => navega('habitacio')}>Anar a l’habitació</Boto>}
    </div>
    <div className="jocs__solidaritat">
      <p>Les accions solidàries donen més gotes per al teu Sangui.</p>
      <Boto tipus="clar" icona="social" onClick={() => navega('objectius')}>Descobreix els objectius</Boto>
    </div>
    <div className="llista-jocs">
      {JOCS.map(joc => <article className={'targeta-joc tonalitat-' + joc.color} key={joc.id}>
        <div className="targeta-joc__text">
          <h2><Icona nom={joc.icona} mida={26}/>{joc.nom}</h2>
          <p>{joc.descripcio}</p>
          <small className="cost-joc">{COST_JOC[joc.id] ? COST_JOC[joc.id] + ' d’energia per partida' : 'Sense cost d’energia'}</small>
        </div>
        <div className="targeta-joc__accio">
          <span>{joc.premi}</span>
          <Boto onClick={() => navega(joc.id)} aria-label={'Jugar a ' + joc.nom}>{joc.id === 'apren' ? 'Aprèn' : 'Jugar'}</Boto>
        </div>
      </article>)}
    </div>
  </>
}

function FinalJoc({ joc, guanyat, text, partida, partidaId, premia, repeteix, enrere, descansa }) {
  const [cobrat, posaCobrat] = useState(false)
  const premi = PREMIS_JOC[joc]
  function cobra() {
    premia(joc, partidaId)
    posaCobrat(true)
  }
  return <Resultat titol={guanyat ? 'Repte superat!' : 'Un altre intent?'} text={text}
    premi={guanyat ? premi : 0} aspecte={partida.aspecte} encert={guanyat}
    assoliment={guanyat ? 'He trobat totes les parelles del Plasma Puzzle de Sangui!' : undefined}>
    {guanyat && !cobrat
      ? <Boto onClick={cobra} icona="gota">Recull {premi} gotes</Boto>
      : <Boto disabled={!potJugar(partida, joc)} onClick={repeteix}>Torna a jugar</Boto>}
    {cobrat && <p className="nota nota--be" role="status">Premi afegit al teu saldo.</p>}
    {(!guanyat || cobrat) && <Boto tipus="clar" onClick={enrere}>Torna a Jocs</Boto>}
    {(!guanyat || cobrat) && <AvisJoc partida={partida} joc={joc} descansa={descansa}/>}
  </Resultat>
}

const parelles = [
  { nom: 'Gota blava', icona: 'aigua', color: 'blau' }, { nom: 'Bossa de sang', icona: 'sang', color: 'rosa' },
  { nom: 'Estrella groga', icona: 'estrella', color: 'groc' }, { nom: 'Cor rosa', icona: 'cor', color: 'lila' },
  { nom: 'Llamp', icona: 'energia', color: 'verd' }, { nom: 'Gota de sang', icona: 'gota', color: 'taronja' },
]

function barreja() {
  const cartes = parelles.flatMap((_, n) => [n, n])
  for (let i = cartes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cartes[i], cartes[j]] = [cartes[j], cartes[i]]
  }
  return cartes
}

export function Puzle({ partida, iniciaJoc, descansa, premia, enrere }) {
  const [cartes, posaCartes] = useState(barreja)
  const [obertes, posaObertes] = useState([])
  const [trobades, posaTrobades] = useState([])
  const [moviments, posaMoviments] = useState(0)
  const [partidaId, posaId] = useState(null)
  const complet = trobades.length === cartes.length

  useEffect(() => {
    if (obertes.length !== 2) return
    const espera = window.setTimeout(() => posaObertes([]), 750)
    return () => window.clearTimeout(espera)
  }, [obertes])

  function gira(index) {
    if (obertes.length >= 2 || obertes.includes(index) || trobades.includes(index)) return
    const primera = obertes[0]
    if (primera === undefined) {
      posaObertes([index])
    } else {
      posaMoviments(moviments + 1)
      if (cartes[primera] === cartes[index]) {
        posaTrobades([...trobades, primera, index])
        posaObertes([])
      } else posaObertes([primera, index])
    }
  }

  function reinicia() {
    const id = novaId()
    if (!iniciaJoc('puzle', id)) return
    posaCartes(barreja())
    posaObertes([])
    posaTrobades([])
    posaMoviments(0)
    posaId(id)
  }

  return <>
    <Capcalera titol="Plasma Puzzle" enrere={enrere}/>
    {!partidaId ? <section className="puzle-inici">
      <Icona nom="jocs" mida={62}/>
      <span className="sobretitol">Memòria i concentració</span>
      <h2>Troba les sis parelles</h2>
      <p>Gira les cartes de dues en dues. Quan les trobis totes, podràs recollir {PREMIS_JOC.puzle} gotes.</p>
      <AvisJoc partida={partida} joc="puzle" descansa={descansa}/>
      <Boto disabled={!potJugar(partida, 'puzle')} onClick={reinicia}>Comença el puzle</Boto>
    </section> : complet ? <FinalJoc joc="puzle" guanyat partida={partida} partidaId={partidaId} descansa={descansa}
      text={'Has trobat les sis parelles en ' + moviments + ' moviments.'} premia={premia} repeteix={reinicia} enrere={enrere}/> :
      <section className="joc-puzle">
        <p className="sobretitol">Gira dues cartes iguals</p>
        <h2>Troba les sis parelles</h2>
        <div className="progres-joc" aria-live="polite"><strong>{trobades.length / 2}/6 parelles</strong><span>{moviments} moviments</span></div>
        <div className="tauler" aria-label="Cartes del Plasma Puzzle">
          {cartes.map((valor, index) => {
            const aparellada = trobades.includes(index)
            const visible = aparellada || obertes.includes(index)
            const peca = parelles[valor]
            return <button key={index} type="button" className={'carta ' + (visible ? 'tonalitat-' + peca.color : 'carta--tapada') + (aparellada ? ' carta--feta' : '')}
              aria-label={'Carta ' + (index + 1) + (visible ? ', ' + peca.nom : ', tapada') + (aparellada ? ', aparellada' : '')}
              disabled={visible || obertes.length === 2} onClick={() => gira(index)}>
              {visible ? <Icona nom={peca.icona} mida={35}/> : '?'}
            </button>
          })}
        </div>
        <Boto tipus="clar" disabled={!potJugar(partida, 'puzle')} onClick={reinicia}>Nova partida · {COST_JOC.puzle} d’energia</Boto>
        <p className="ajuda">Aquesta partida ja està pagada. Pots acabar-la encara que no et quedi energia.</p>
      </section>}
  </>
}
