import { Icona } from './Art.jsx'
import { CotxeJoc, LlibreJoc, SaltJoc } from './ArtJocs.jsx'
import { JOCS } from './contingut.js'
import { Boto, Capcalera } from './Interficie.jsx'
import { COST_JOC, potJugar } from './cura.js'
import { ArtJocNou } from './JocsNous.jsx'
import { JOCS_NOUS } from './jocsNous.js'

const jocsExistents = JOCS.filter(joc => joc.id !== 'apren')
const jocsDelVestibul = [...jocsExistents,
  ...Object.entries(JOCS_NOUS).filter(([id]) => !jocsExistents.some(joc => joc.id === id)).map(([id, joc]) => ({ id, nom: joc.nom }))]

function ArtVestibul({ id }) {
  switch (id) {
    case 'cursa': return <CotxeJoc/>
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
