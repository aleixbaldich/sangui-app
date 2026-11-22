import { useEffect, useState } from 'react'
import { Icona } from './Art.jsx'
import { CotxeJoc, LlibreJoc, ParellesJoc, SaltJoc } from './ArtJocs.jsx'
import { JOCS } from './contingut.js'
import { AvisJoc, Boto, Capcalera, Resultat } from './Interficie.jsx'
import { PREMIS_JOC } from './estat.js'
import { COST_JOC, potJugar } from './cura.js'
import { XP_JOC } from './nivells.js'
import { ArtJocNou } from './JocsNous.jsx'
import { JOCS_NOUS } from './jocsNous.js'

const novaId = () => globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()
const jocsDelVestibul = [...JOCS.filter(joc => joc.id !== 'apren'),
  ...Object.entries(JOCS_NOUS).map(([id, joc]) => ({ id, nom: joc.nom }))]

function ArtVestibul({ id }) {
  switch (id) {
    case 'cursa': return <CotxeJoc/>
    case 'puzle': return <ParellesJoc/>
    case 'skyjump':
    case 'waterhop': return <SaltJoc aigua={id === 'waterhop'}/>
    default: return <ArtJocNou joc={id}/>
  }
}

export function Vestíbul({ partida, enrere, navega, navegacio }) {
  return <>
    <Capcalera titol="Jocs" enrere={enrere} navegacio={navegacio} ajuda="Cada intent dels minijocs costa 10 d’energia. El camí del coneixement no en consumeix i està disponible mentre en Sangui dorm. Les recompenses apareixen en acabar cada activitat."/>
    {!jocsDelVestibul.some(joc => potJugar(partida, joc.id)) && <div className="jocs__descans">
      <p>{partida.cura.dormint ? 'En Sangui dorm. Pots fer un quiz.' : 'Poca energia. Descansa o fes un quiz.'}</p>
      <Boto tipus="clar" onClick={() => navega('habitacio')}>{partida.cura.dormint ? 'Despertar-lo' : 'Anar a descansar'}</Boto>
    </div>}
    <div className="llista-jocs" role="group" aria-label="Minijocs">
      {jocsDelVestibul.map(joc => <button type="button" className={'targeta-joc targeta-joc--' + joc.id} key={joc.id}
        onClick={() => navega(joc.id)} aria-label={'Jugar a ' + joc.nom}>
        <span className="targeta-joc__art"><ArtVestibul id={joc.id}/></span>
        <strong>{joc.id === 'cursa' ? 'Sobre rodes' : joc.nom}</strong>
        <small className="cost-joc" aria-hidden="true"><Icona nom="energia" mida={16}/>{COST_JOC[joc.id]}</small>
      </button>)}
    </div>
    <button type="button" className="targeta-joc--apren" onClick={() => navega('apren')}>
      <LlibreJoc/><span><strong>Camí del coneixement</strong><small>Lliçons sobre la donació de sang</small></span>
    </button>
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
    premi={guanyat ? premi : 0} experiencia={guanyat ? XP_JOC[joc] : 0} aspecte={partida.aspecte} encert={guanyat}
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
      <ParellesJoc/>
      <h2>Troba les sis parelles</h2>
      <p>Gira les cartes de dues en dues. Premi: {PREMIS_JOC.puzle} gotes.</p>
      <AvisJoc partida={partida} joc="puzle" descansa={descansa}/>
      <Boto disabled={!potJugar(partida, 'puzle')} onClick={reinicia}>Comença el puzle</Boto>
    </section> : complet ? <FinalJoc joc="puzle" guanyat partida={partida} partidaId={partidaId} descansa={descansa}
      text={'Has trobat les sis parelles en ' + moviments + ' moviments.'} premia={premia} repeteix={reinicia} enrere={enrere}/> :
      <section className="joc-puzle">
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
        {!potJugar(partida, 'puzle') && <p className="ajuda">Pots acabar aquest intent sense gastar més energia.</p>}
      </section>}
  </>
}
