import { useEffect, useRef, useState } from 'react'
import { Escenari, Icona, Mascota, Mostrador } from './Art.jsx'
import { BANC, CATEGORIES, format, PECES, PODI } from './contingut.js'
import { CODI_DEMO, SANG_DEMO_ML } from './estat.js'
import { Boto, Capcalera, Saldo } from './Interficie.jsx'

function Dialeg({ titol, tanca, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialeg = ref.current
    dialeg.showModal()
    return () => dialeg.close()
  }, [])
  return <dialog ref={ref} className="dialeg" aria-label={titol} onCancel={event => { event.preventDefault(); tanca() }}>
    <h2>{titol}</h2>{children}
  </dialog>
}

function Indicador({ icona, text, nivell, nom }) {
  return <span className={'indicador indicador--' + icona} aria-label={nom + ': ' + text}>
    {nivell !== undefined && <span className="indicador__nivell" style={{ width: nivell + '%' }}/>}
    <Icona nom={icona} mida={23}/><b>{text}</b>
  </span>
}

export function Habitacio({ partida, accio, navega }) {
  const set = partida.aigua < 65
  return <>
    <header className="habitacio__cap">
      <div className="indicadors">
        <Indicador icona="aigua" text={partida.aigua + '%'} nivell={partida.aigua} nom="Hidratació"/>
        <Indicador icona="energia" text={partida.energia + '%'} nivell={partida.energia} nom="Energia"/>
        <Indicador icona="sang" text={(partida.donacio ? SANG_DEMO_ML : 0) + ' ml'} nom="Donació simulada"/>
      </div>
      <div className="habitacio__titol">
        <h1>Habitació d’en Sangui</h1>
        <button type="button" className="boto-icona" onClick={() => navega('ajustos')} aria-label="Ajustos"><Icona nom="ajustos"/></button>
      </div>
    </header>
    <Escenari aspecte={partida.aspecte} cansat={set} text={set ? 'Tinc una mica de set…' : 'Estat actiu'}/>
    <div className="habitacio__accions">
      <p aria-live="polite">{set ? 'Cuida en Sangui perquè recuperi energia.' : 'En Sangui està a punt per jugar!'}</p>
      <div className="cura">
        <Boto tipus="blau" icona="aigua" disabled={partida.aigua === 100} onClick={() => accio({ tipus: 'aigua' })}>
          {partida.aigua === 100 ? 'Hidratat' : 'Donar aigua'}
        </Boto>
        <Boto tipus="clar" icona="energia" disabled={partida.energia === 100} onClick={() => accio({ tipus: 'descans' })}>Descansar</Boto>
      </div>
      <div className="habitacio__donacio">
        <Boto icona="qr" onClick={() => navega('donacio')}>Registrar donació</Boto>
        <small>Mode de demostració</small>
      </div>
    </div>
  </>
}

function Pestanyes({ categoria, canvia }) {
  return <div className="pestanyes" aria-label="Categories d’accessoris">
    {CATEGORIES.map(nom => <button type="button" key={nom} aria-pressed={categoria === nom}
      onClick={() => canvia(nom)}>{nom}</button>)}
  </div>
}

export function Armari({ partida, desa, enrere, inicial }) {
  const pecaInicial = PECES.find(peca => peca.id === inicial && partida.inventari.includes(peca.id))
  const [aspecte, posaAspecte] = useState(() => pecaInicial?.ranura
    ? { ...partida.aspecte, [pecaInicial.ranura]: pecaInicial.id } : partida.aspecte)
  const [categoria, posaCategoria] = useState(pecaInicial?.categoria ?? 'Caps')
  const peces = PECES.filter(peca => peca.categoria === categoria && partida.inventari.includes(peca.id))

  function tria(peca) {
    if (peca.ranura) posaAspecte({ ...aspecte, [peca.ranura]: aspecte[peca.ranura] === peca.id ? undefined : peca.id })
  }

  return <>
    <Capcalera titol="El teu armari" enrere={enrere}/>
    <Escenari tipus="armari" aspecte={aspecte}/>
    <div className="armari__contingut">
      <Pestanyes categoria={categoria} canvia={posaCategoria}/>
      <div className="peces-armari">
        {peces.map(peca => {
          const posada = !peca.ranura || aspecte[peca.ranura] === peca.id
          return <button type="button" key={peca.id} className={'peca tonalitat-' + peca.color}
            aria-pressed={posada} disabled={!peca.ranura} onClick={() => tria(peca)}>
            <small>{peca.raresa}</small><Icona nom={peca.id} mida={38}/><strong>{peca.nom}</strong>
            {posada && <span className="peca__seleccio" aria-label="Equipat"><Icona nom="fet" mida={15}/></span>}
          </button>
        })}
      </div>
      <p className="ajuda">Combina els accessoris i desa el teu estil.</p>
      <Boto onClick={() => desa(aspecte)}>Desar canvis</Boto>
    </div>
  </>
}

export function Botiga({ partida, compra, equipa, prova, enrere }) {
  const [proposta, posaProposta] = useState(null)
  const [missatge, posaMissatge] = useState('')
  const [categoria, posaCategoria] = useState(null)
  const peces = PECES.filter(peca => categoria ? peca.categoria === categoria : ['gorra', 'ulleres', 'corona', 'ales'].includes(peca.id))
  function confirma() {
    compra(proposta.id)
    posaMissatge(proposta.nom + ' s’ha afegit al teu armari.')
    posaProposta(null)
  }
  return <>
    <Capcalera titol="Botiga de Sangui" enrere={enrere}/>
    <Mostrador/>
    <div className="saldo-flotant"><Saldo monedes={partida.monedes} prefix="Saldo · "/></div>
    <div className="botiga__contingut">
      <Pestanyes categoria={categoria} canvia={nom => posaCategoria(categoria === nom ? null : nom)}/>
      {missatge && <p className="nota nota--be" role="status">{missatge}</p>}
      <div className="productes">
        {peces.map(peca => {
          const comprada = partida.inventari.includes(peca.id)
          const suficient = partida.monedes >= (peca.preu ?? 0)
          return <article className={'producte tonalitat-' + peca.color} key={peca.id}>
            <h2>{peca.nom}</h2><Icona nom={peca.id} mida={45}/>
            <p>{comprada ? 'A l’armari' : format.format(peca.preu) + ' monedes'}</p>
            {comprada
              ? <Boto tipus={peca.inicial ? 'clar' : 'or'} onClick={() => peca.inicial ? prova(peca.id) : equipa(peca)}>{peca.inicial ? 'Provar' : 'Equipar'}</Boto>
              : <Boto onClick={() => posaProposta(peca)} disabled={!suficient} aria-label={suficient ? 'Comprar ' + peca.nom : 'Saldo insuficient per a ' + peca.nom}>{suficient ? 'Comprar' : 'Saldo insuficient'}</Boto>}
          </article>
        })}
      </div>
    </div>
    {proposta && <Dialeg titol={'Comprar ' + proposta.nom} tanca={() => posaProposta(null)}>
      <Icona nom={proposta.id} mida={63}/>
      <p>Et costarà <strong>{proposta.preu} monedes</strong> i te’n quedaran {partida.monedes - proposta.preu}.</p>
      <Boto onClick={confirma}>Confirmar compra</Boto>
      <Boto tipus="clar" onClick={() => posaProposta(null)}>Cancel·lar</Boto>
    </Dialeg>}
  </>
}

export function Comunitat({ partida, vota, enrere }) {
  const [triant, posaTriant] = useState(false)
  const candidats = PODI.map(c => ({ ...c, total: c.vots + Number(partida.vot === c.id) })).sort((a, b) => b.total - a.total)
  const elegit = candidats.find(c => c.id === partida.vot)
  return <>
    <Capcalera titol="Comunitat" enrere={enrere}/>
    <section className="podi">
      <div className="confeti" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/></div>
      <h2>Els Sanguis<br/>del mes</h2>
      <span className="etiqueta">Estatus llegenda</span>
      <div className="podi__candidats">
        {[1, 0, 2].map(posicio => {
          const c = candidats[posicio]
          return <article className={'candidat candidat--' + posicio} key={c.id}>
            <Mascota aspecte={c.aspecte}/>
            <div className={'candidat__bloc tonalitat-' + c.color}>
              <strong>{posicio + 1}{['r', 'n', 'r'][posicio]} lloc</strong>
              <span>@{c.nom}</span><small>{format.format(c.total)} vots</small>
            </div>
          </article>
        })}
      </div>
    </section>
    <section className="passarella">
      <h2>La Passarel·la</h2>
      <p>{elegit ? 'Has votat per @' + elegit.nom + '.' : 'Tria el Sangui que més t’agradi.'}</p>
      {elegit
        ? <p className="nota nota--be" role="status"><Icona nom="fet" mida={20}/> Vot registrat</p>
        : <Boto icona="estrella" onClick={() => posaTriant(true)}>Vota el més xulo!</Boto>}
      <small>Rànquing de demostració amb perfils ficticis.</small>
    </section>
    {triant && !elegit && <Dialeg titol="Tria el teu preferit" tanca={() => posaTriant(false)}>
      {candidats.map(c => <div className="fila-vot" key={c.id}>
        <Mascota aspecte={c.aspecte}/><div><strong>@{c.nom}</strong><small>{format.format(c.total)} vots</small></div>
        <Boto onClick={() => { vota(c.id); posaTriant(false) }} aria-label={'Votar per ' + c.nom}>Votar</Boto>
      </div>)}
      <Boto tipus="clar" onClick={() => posaTriant(false)}>Tancar</Boto>
    </Dialeg>}
  </>
}

export function Donacio({ partida, registra, enrere }) {
  const [codi, posaCodi] = useState('')
  const [error, posaError] = useState(false)
  function comprova(event) {
    event.preventDefault()
    if (codi.trim().toUpperCase() === CODI_DEMO) registra(codi)
    else posaError(true)
  }
  return <>
    <Capcalera titol="Registrar donació" enrere={enrere}/>
    <section className="donacio">
      <div className="donacio__targeta">
        <span className="etiqueta">Simulació</span>
        <Icona nom={partida.donacio ? 'fet' : 'qr'} mida={78}/>
        <h2>{partida.donacio ? '+450 ml de prova' : 'Codi de demostració'}</h2>
        <p>{partida.donacio ? 'La donació simulada ja apareix a la teva habitació.' : 'Prova el registre de donacions amb un codi fictici. Aquesta acció només afecta la partida.'}</p>
      </div>
      {partida.donacio ? <Boto onClick={enrere}>Tornar a l’habitació</Boto> :
        <form onSubmit={comprova} className="formulari">
          <label htmlFor="codi">Codi de prova</label>
          <input id="codi" value={codi} autoComplete="off" placeholder={CODI_DEMO} onChange={event => { posaCodi(event.target.value); posaError(false) }}/>
          {error && <p role="alert" className="nota nota--error">El codi no coincideix. Fes servir el codi de prova.</p>}
          <button type="button" className="enllac" onClick={() => { posaCodi(CODI_DEMO); posaError(false) }}>Omple el codi de prova</button>
          <Boto type="submit" disabled={!codi.trim()}>Simular donació</Boto>
        </form>}
      <a href={BANC + 'donacions/sang/'} target="_blank" rel="noreferrer">Informació oficial sobre donar sang</a>
    </section>
  </>
}

export function Ajustos({ partida, desaNom, reinicia, enrere }) {
  const [nom, posaNom] = useState(partida.nom)
  const [confirma, posaConfirma] = useState(false)
  const [desat, posaDesat] = useState(false)
  return <>
    <Capcalera titol="Ajustos" enrere={enrere}/>
    <section className="ajustos">
      <h2>La teva partida</h2>
      <p>El progrés i les preferències es desen en aquest navegador.</p>
      <form className="formulari" onSubmit={event => { event.preventDefault(); desaNom(nom); posaDesat(true) }}>
        <label htmlFor="nom">Àlies (opcional)</label>
        <input id="nom" maxLength={24} value={nom} placeholder="El teu àlies" onChange={event => { posaNom(event.target.value); posaDesat(false) }}/>
        <Boto type="submit">Desar l’àlies</Boto>
        {desat && <p className="nota nota--be" role="status">Àlies desat.</p>}
      </form>
      <Boto tipus="clar" onClick={() => posaConfirma(true)}>Reiniciar partida</Boto>
    </section>
    {confirma && <Dialeg titol="Reiniciar partida?" tanca={() => posaConfirma(false)}>
      <p>Esborraràs el progrés, els accessoris comprats i el saldo d’aquest navegador.</p>
      <Boto onClick={reinicia}>Sí, reinicia</Boto>
      <Boto tipus="clar" onClick={() => posaConfirma(false)}>Cancel·lar</Boto>
    </Dialeg>}
  </>
}
