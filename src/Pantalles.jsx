import { useEffect, useRef, useState } from 'react'
import { Escenari, Icona, Lampada, Mascota, Mostrador } from './Art.jsx'
import {
  BANC, CATEGORIES, format, OBJECTIUS_SOLIDARIS, PECES, PODI,
  PREMI_DONACIO,
} from './contingut.js'
import { CODI_DEMO, SANG_DEMO_ML } from './estat.js'
import { Boto, Capcalera, Saldo } from './Interficie.jsx'
import { Dialeg } from './Dialeg.jsx'
import { Compartir } from './Compartir.jsx'
import { DURADA_CONSUM, ENERGIA_PER_MINUT, estatMascota, PROVISIONS } from './cura.js'
import { NinoInteractiu, Rebost } from './Cures.jsx'
import { useVeu } from './useVeu.js'
import { BarraNivell } from './Nivells.jsx'
import { nivellPecaObert, XP_DONACIO, XP_OBJECTIU } from './nivells.js'

function Indicador({ icona, text, nivell, nom }) {
  return <span className={'indicador indicador--' + icona} aria-label={nom + ': ' + text}>
    {nivell !== undefined && <span className="indicador__nivell" style={{ width: nivell + '%' }}/>}
    <Icona nom={icona} mida={23}/><b>{text}</b>
  </span>
}

export function Habitacio({ partida, cuida, canviaSons, navega }) {
  const [rebost, obreRebost] = useState(false)
  const [consum, posaConsum] = useState(null)
  const consumint = useRef(false)
  const temporitzador = useRef(null)
  useEffect(() => () => clearTimeout(temporitzador.current), [])
  const estat = estatMascota(partida)
  const { dormint, sons } = partida.cura
  const veu = useVeu(dormint)
  const menjar = PROVISIONS.filter(p => p.nivell === 'menjar').reduce((total, p) => total + partida.rebost[p.id], 0)
  const missatges = { actiu: 'Acaricia’m!', content: 'Que bé!', assedegat: 'Tinc set…',
    cansat: 'Tinc son…', afamat: 'Tinc gana…', avorrit: 'Juguem?', dormint: 'Zzz…' }
  const textVeu = { esperant: 'Permís de micròfon…', gravant: 'T’escolto…', processant: 'Un moment…', reproduint: 'Ara em toca a mi!' }

  function alimenta(id) {
    const producte = PROVISIONS.find(p => p.id === id)
    if (!producte || consumint.current || dormint || partida.rebost[id] < 1 || partida[producte.nivell] >= 99.5) return
    consumint.current = true
    veu.atura()
    obreRebost(false)
    cuida('donaCura', id)
    posaConsum({ ...producte, torn: Date.now() })
    temporitzador.current = setTimeout(() => { consumint.current = false; posaConsum(null) }, DURADA_CONSUM)
  }

  function dona(nivell) {
    if (consumint.current) return
    const producte = PROVISIONS.find(p => p.nivell === nivell && partida.rebost[p.id] > 0)
    if (producte && partida[nivell] < 99.5) alimenta(producte.id)
    else { veu.atura(); obreRebost(true) }
  }

  return <>
    <header className="habitacio__cap">
      <div className="indicadors">
        <Indicador icona="aigua" text={Math.round(partida.aigua) + '%'} nivell={partida.aigua} nom="Hidratació"/>
        <Indicador icona="menjar" text={Math.round(partida.menjar) + '%'} nivell={partida.menjar} nom="Alimentació"/>
        <Indicador icona="energia" text={Math.floor(partida.energia) + '%'} nivell={partida.energia} nom="Energia"/>
        <Indicador icona="gota" text={format.format(partida.gotes)} nom="Gotes de sang virtuals disponibles"/>
      </div>
      <div className="habitacio__titol">
        <button type="button" className="boto-icona" onClick={canviaSons} aria-pressed={sons}
          aria-label={sons ? 'Silenciar els sons' : 'Activar els sons'} title={sons ? 'Sons activats' : 'Sons desactivats'}><Icona nom={sons ? 'so' : 'silenci'}/></button>
        <h1>Habitació d’en Sangui</h1>
        <button type="button" className="boto-icona" onClick={() => navega('ajustos')} aria-label="Ajustos"><Icona nom="ajustos"/></button>
      </div>
      <BarraNivell experiencia={partida.experiencia}/>
    </header>
    <Escenari aspecte={partida.aspecte} estat={estat} text={consum ? consum.id === 'aigua' ? 'Glop, glop!' : 'Bon profit!' : textVeu[veu.fase] ?? missatges[estat]}
      nino={<NinoInteractiu aspecte={partida.aspecte} estat={estat} consum={consum} parlant={veu.fase === 'reproduint'} acaricia={() => cuida('caricia')}/>}>
      <Lampada encesa={!dormint} bloquejada={Boolean(consum)} canvia={() => cuida('descans')}/>
    </Escenari>
    <div className="habitacio__accions habitacio__accions--visual">
      <div className="cures-rapides">
        <button type="button" className="cura-rapida cura-rapida--aigua" disabled={dormint || Boolean(consum)} onClick={() => dona('aigua')}
          aria-label={partida.rebost.aigua ? 'Donar aigua a en Sangui' : 'Comprar aigua'}>
          <Icona nom="ampolla" mida={36}/><strong>Aigua</strong><small>{partida.rebost.aigua ? '×' + partida.rebost.aigua : 'Comprar'}</small>
        </button>
        <button type="button" className="cura-rapida cura-rapida--menjar" disabled={dormint || Boolean(consum)} onClick={() => dona('menjar')}
          aria-label={menjar ? 'Donar menjar a en Sangui' : 'Comprar menjar'}>
          <Icona nom="menjar" mida={36}/><strong>Menjar</strong><small>{menjar ? '×' + menjar : 'Comprar'}</small>
        </button>
        <button type="button" className={'cura-rapida cura-rapida--veu' + (veu.fase !== 'inactiu' ? ' cura-rapida--activa' : '')}
          disabled={dormint || Boolean(consum)} onClick={veu.toca} aria-pressed={veu.fase !== 'inactiu'}
          aria-label={veu.fase === 'inactiu' ? 'Parlar amb en Sangui' : veu.fase === 'gravant' ? 'Acabar i repetir la frase' : 'Aturar la veu'}>
          <Icona nom={veu.fase === 'reproduint' ? 'so' : 'microfon'} mida={36}/>
          <strong>{veu.fase === 'inactiu' ? 'Parlar' : veu.fase === 'gravant' ? 'Repetir' : 'Aturar'}</strong>
          <small>{veu.fase === 'gravant' ? 'T’escolto…' : veu.fase === 'reproduint' ? 'Parlant…' : '8 s màx.'}</small>
        </button>
      </div>
      {veu.error && <p className="nota veu-error" role="alert">{veu.error}</p>}
      {(dormint || partida.energia < 25) && <div className="descans-xip" role="status">
        <Icona nom="nit" mida={21}/>
        <strong>{dormint ? partida.energia >= 100 ? 'Descansat!' : Math.ceil((100 - partida.energia) / ENERGIA_PER_MINUT) + ' min · ' + Math.floor(partida.energia) + '%' : 'Tinc son… Apaga la làmpada'}</strong>
        {dormint && <button type="button" onClick={() => navega('apren')}>Quiz <Icona nom="enrere" mida={15}/></button>}
      </div>}
      <Boto className="habitacio__donacio-compacta" icona={partida.donacio ? 'insignia' : 'qr'} onClick={() => navega('donacio')}>
        {partida.donacio ? 'La teva donació' : 'Registrar donació'}<span className="demo-xip">Demo</span>
      </Boto>
    </div>
    {rebost && <Dialeg titol="Aigua i menjar" tanca={() => obreRebost(false)} className="dialeg-rebost">
      <Rebost partida={partida} compra={id => cuida('compraCura', id)} dona={alimenta}
        jocs={() => { obreRebost(false); navega('jocs') }}/>
      <Boto tipus="clar" onClick={() => obreRebost(false)}>Tornar a en Sangui</Boto>
    </Dialeg>}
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
          const posada = aspecte[peca.ranura] === peca.id || (peca.id === 'dessuadora' && !aspecte.roba)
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

export function Botiga({ partida, compra, equipa, prova, registraDonacio, enrere, compraCura, jocs }) {
  const [seccio, posaSeccio] = useState('cures')
  const [proposta, posaProposta] = useState(null)
  const [missatge, posaMissatge] = useState('')
  const [categoria, posaCategoria] = useState(null)
  const peces = PECES.filter(peca => !categoria || peca.categoria === categoria)
  function confirma() {
    compra(proposta.id)
    posaMissatge(proposta.nom + ' s’ha afegit al teu armari.')
    posaProposta(null)
  }
  return <>
    <Capcalera titol="Botiga de Sangui" enrere={enrere}/>
    <Mostrador/>
    <div className="saldo-flotant"><Saldo gotes={partida.gotes} prefix="Saldo · "/></div>
    <div className="botiga__contingut">
      <div className="botiga__seccions" aria-label="Seccions de la botiga">
        <button type="button" aria-pressed={seccio === 'cures'} onClick={() => posaSeccio('cures')}><Icona nom="menjar"/>Cures</button>
        <button type="button" aria-pressed={seccio === 'estil'} onClick={() => posaSeccio('estil')}><Icona nom="dessuadora"/>Estil</button>
      </div>
      {seccio === 'cures' ? <Rebost partida={partida} compra={compraCura} jocs={jocs} saldo={false}/> : <>
      <Pestanyes categoria={categoria} canvia={nom => posaCategoria(categoria === nom ? null : nom)}/>
      {missatge && <p className="nota nota--be" role="status">{missatge}</p>}
      <div className="productes">
        {peces.map(peca => {
          const comprada = partida.inventari.includes(peca.id)
          const suficient = partida.gotes >= (peca.preu ?? 0)
          const obert = nivellPecaObert(partida, peca)
          return <article className={'producte tonalitat-' + peca.color + (!obert && !comprada ? ' producte--bloquejat' : '')} key={peca.id}>
            <h2>{peca.nom}</h2><Icona nom={peca.id} mida={45}/>
            <p>{comprada ? 'A l’armari' : peca.donacio ? 'Exclusiva de donació' : format.format(peca.preu) + ' gotes'}</p>
            {comprada
              ? <Boto tipus={peca.inicial ? 'clar' : 'or'} onClick={() => peca.inicial ? prova(peca.id) : equipa(peca)}>{peca.inicial ? 'Provar' : 'Equipar'}</Boto>
              : peca.donacio ? <Boto onClick={registraDonacio}>Registrar donació</Boto>
                : !obert ? <Boto tipus="clar" icona="pany" disabled aria-label={peca.nom + ': disponible al nivell ' + peca.nivell}>Nivell {peca.nivell}</Boto>
                : <Boto onClick={() => posaProposta(peca)} disabled={!suficient} aria-label={suficient ? 'Comprar ' + peca.nom : 'Saldo insuficient per a ' + peca.nom}>{suficient ? 'Comprar' : 'Saldo insuficient'}</Boto>}
          </article>
        })}
      </div>
      </>}
    </div>
    {proposta && <Dialeg titol={'Comprar ' + proposta.nom} tanca={() => posaProposta(null)}>
      <Icona nom={proposta.id} mida={63}/>
      <p>Et costarà <strong>{proposta.preu} gotes</strong> i te’n quedaran {partida.gotes - proposta.preu}.</p>
      <Boto onClick={confirma}>Confirmar compra</Boto>
      <Boto tipus="clar" onClick={() => posaProposta(null)}>Cancel·lar</Boto>
    </Dialeg>}
  </>
}

export function Comunitat({ partida, vota, enrere }) {
  const [triant, posaTriant] = useState(false)
  const [comparteix, posaComparteix] = useState(false)
  const candidats = PODI.map(c => ({ ...c, total: c.vots + Number(partida.vot === c.id) })).sort((a, b) => b.total - a.total)
  const elegit = candidats.find(c => c.id === partida.vot)
  return <>
    <Capcalera titol="Comunitat" enrere={enrere}/>
    <div className="comunitat__compartir"><Boto tipus="clar" icona="compartir" onClick={() => posaComparteix(true)}>Convida algú a jugar</Boto></div>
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
    {comparteix && <Compartir titol="Fem créixer la cadena!"
      missatge="Estic jugant a Sangui per descobrir la donació de sang i completar reptes solidaris."
      aspecte={partida.aspecte} tanca={() => posaComparteix(false)}/>}
  </>
}

export function Donacio({ partida, registra, enrere }) {
  const [codi, posaCodi] = useState('')
  const [error, posaError] = useState(false)
  const [comparteix, posaComparteix] = useState(false)
  function comprova(event) {
    event.preventDefault()
    if (codi.trim().toUpperCase() !== CODI_DEMO) {
      posaError(true)
      return
    }
    registra(codi)
    posaComparteix(true)
  }
  return <>
    <Capcalera titol="Registrar donació" enrere={enrere}/>
    <section className="donacio">
      <div className="donacio__targeta">
        <span className="etiqueta">Simulació</span>
        <Icona nom={partida.donacio ? 'insignia' : 'sang'} mida={78}/>
        <h2>{partida.donacio ? 'Donació registrada!' : 'La donació té el premi més gran'}</h2>
        <Saldo gotes={PREMI_DONACIO} prefix="+"/>
        <span className="premi-xp"><Icona nom="estrella" mida={17}/>+{XP_DONACIO} XP</span>
        <p>{partida.donacio
          ? 'Has rebut les gotes i la insígnia exclusiva. Ja les pots fer servir a la botiga i al garatge.'
          : 'Registra una donació simulada i rep gotes per comprar accessoris i millorar el cotxe.'}</p>
        <span className="etiqueta"><Icona nom="insignia" mida={20}/> Insígnia de donant {partida.donacio ? 'desbloquejada' : 'exclusiva'}</span>
        <small>{SANG_DEMO_ML} ml de prova · Premi únic de demostració</small>
        <small>Les gotes són sang virtual per fer servir dins del joc.</small>
      </div>
      {partida.donacio ? <Boto onClick={enrere}>Tornar a l’habitació</Boto> :
        <form onSubmit={comprova} className="formulari">
          <label htmlFor="codi">Codi de prova</label>
          <input id="codi" value={codi} autoComplete="off" placeholder={CODI_DEMO} onChange={event => { posaCodi(event.target.value); posaError(false) }}/>
          {error && <p role="alert" className="nota nota--error">El codi no coincideix. Fes servir el codi de prova.</p>}
          <button type="button" className="enllac" onClick={() => { posaCodi(CODI_DEMO); posaError(false) }}>Omple el codi de prova</button>
          <Boto type="submit" disabled={!codi.trim()}>Simular donació i recollir el premi</Boto>
        </form>}
      <a href={BANC + 'donacions/sang/'} target="_blank" rel="noreferrer">Informació oficial sobre donar sang</a>
      {partida.donacio && <Boto tipus="clar" icona="compartir" onClick={() => posaComparteix(true)}>Comparteix la teva aportació</Boto>}
    </section>
    {comparteix && <Compartir titol="Gràcies per sumar-t’hi!"
      missatge="He completat la donació de demostració a Sangui i he desbloquejat la insígnia de donant."
      aspecte={partida.aspecte} tanca={() => posaComparteix(false)}/>}
  </>
}

export function Objectius({ partida, completa, donacio, enrere }) {
  const [proposta, posaProposta] = useState(null)
  const [confirmat, posaConfirmat] = useState(false)
  const [missatge, posaMissatge] = useState('')
  const [assoliment, posaAssoliment] = useState(null)
  const fets = partida.objectiusCompletats

  function recull(event) {
    event.preventDefault()
    if (!confirmat || !proposta || fets.includes(proposta.id)) return
    completa(proposta.id)
    posaMissatge('+' + proposta.premi + ' gotes · +' + XP_OBJECTIU + ' XP')
    posaAssoliment(proposta)
    posaProposta(null)
    posaConfirmat(false)
  }

  return <>
    <Capcalera titol="Objectius solidaris" enrere={enrere}/>
    <section className="objectius">
      <div className="objectius__resum">
        <strong><Icona nom="objectius" mida={23}/>{fets.length}/{OBJECTIUS_SOLIDARIS.length}</strong>
        <progress value={fets.length} max={OBJECTIUS_SOLIDARIS.length} aria-label="Objectius solidaris completats"/>
        <Saldo gotes={partida.gotes}/>
      </div>
      {missatge && <p className="nota nota--be" role="status">{missatge}</p>}
      <div className="objectius__llista">
        {OBJECTIUS_SOLIDARIS.map(objectiu => {
          const fet = fets.includes(objectiu.id)
          return <details key={objectiu.id} className={'objectiu-visual' + (fet ? ' objectiu-visual--fet' : '')}>
            <summary>
              <span className="objectiu-visual__icona"><Icona nom={fet ? 'fet' : objectiu.icona} mida={28}/></span>
              <h2>{objectiu.nom}</h2>
              <span className="objectiu-visual__premi">{fet ? <><Icona nom="fet" mida={18}/><span className="sr-only">Completat</span></> : <><Icona nom="gota" mida={16}/>+{objectiu.premi}</>}</span>
              <Icona nom="enrere" mida={16} className="objectiu-visual__obre"/>
            </summary>
            <div className="objectiu-visual__detall">
              <p>{objectiu.descripcio}</p>
              <Boto disabled={fet} aria-label={fet ? objectiu.nom + ', completat' : 'Completar ' + objectiu.nom}
                onClick={() => { posaProposta(objectiu); posaConfirmat(false) }}>
                {fet ? 'Completat' : 'Ja ho he fet'}
              </Boto>
            </div>
          </details>
        })}
      </div>
      <a className="boto boto--clar" href={BANC + 'donacions/sang/'} target="_blank" rel="noreferrer">Consulta punts i campanyes</a>
      <Boto icona="sang" onClick={donacio}>{partida.donacio ? 'Veure la teva donació' : 'Registrar una donació'}</Boto>
    </section>
    {proposta && <Dialeg titol={proposta.nom} tanca={() => posaProposta(null)}>
      <p>{proposta.descripcio}</p>
      <small className="ajuda">Demostració: confirmació personal.</small>
      <form className="formulari" onSubmit={recull}>
        <label className="objectiu__confirmacio">
          <input type="checkbox" checked={confirmat} onChange={event => posaConfirmat(event.target.checked)}/>
          {proposta.confirmacio}
        </label>
        <Boto type="submit" disabled={!confirmat}>Confirmar i recollir {proposta.premi} gotes</Boto>
        <Boto tipus="clar" onClick={() => posaProposta(null)}>Cancel·lar</Boto>
      </form>
    </Dialeg>}
    {assoliment && <Compartir titol="Has fet créixer la cadena!"
      missatge={'He completat la missió «' + assoliment.nom + '» a Sangui.'}
      aspecte={partida.aspecte} tanca={() => posaAssoliment(null)}/>}
  </>
}

export function Ajustos({ partida, desaNom, reinicia, enrere, canviaSons }) {
  const [nom, posaNom] = useState(partida.nom)
  const [confirma, posaConfirma] = useState(false)
  const [desat, posaDesat] = useState(false)
  return <>
    <Capcalera titol="Ajustos" enrere={enrere}/>
    <section className="ajustos">
      <h2>La teva partida</h2>
      <p>El progrés i les preferències es desen en aquest navegador.</p>
      <label className="ajustos__sons">
        <Icona nom={partida.cura.sons ? 'so' : 'silenci'} mida={27}/>
        <span><strong>Sons d’en Sangui</strong><small>Una melodia suau quan s’adorm o es desperta.</small></span>
        <input type="checkbox" checked={partida.cura.sons} onChange={canviaSons}/>
      </label>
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
