import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Escenari, Icona, Lampada, Mascota } from './Art.jsx'
import {
  CATEGORIES, format, OBJECTIUS_SOLIDARIS, PECES, PODI,
  PREMI_DONACIO, PUNTS_DONACIO,
} from './contingut.js'
import { CODI_DEMO, SANG_DEMO_ML } from './estat.js'
import { Boto, Capcalera, Saldo } from './Interficie.jsx'
import { Dialeg } from './Dialeg.jsx'
import { Compartir } from './Compartir.jsx'
import { CompteDonacio } from './CompteDonacio.jsx'
import { DURADA_CONSUM, ENERGIA_PER_MINUT, estatMascota, PROVISIONS } from './cura.js'
import { NinoInteractiu, Rebost } from './Cures.jsx'
import { useVeu } from './useVeu.js'
import { nivellPecaObert, XP_DONACIO, XP_OBJECTIU } from './nivells.js'

export function Habitacio({ partida, cuida, navega, navegacio, rebostInicial = false, ref }) {
  const [rebost, obreRebost] = useState(rebostInicial)
  useImperativeHandle(ref, () => ({ obreRebost: () => obreRebost(true) }), [])
  const [consum, posaConsum] = useState(null)
  const [seleccio, posaSeleccio] = useState(null)
  const consumint = useRef(false)
  const temporitzador = useRef(null)
  useEffect(() => () => clearTimeout(temporitzador.current), [])
  const estat = estatMascota(partida)
  const { dormint } = partida.cura
  const veu = useVeu(dormint)
  const menjar = PROVISIONS.filter(p => p.nivell === 'menjar').reduce((total, p) => total + partida.rebost[p.id], 0)
  const begudes = PROVISIONS.filter(p => p.nivell === 'aigua' || p.beguda).reduce((total, p) => total + partida.rebost[p.id], 0)
  const missatges = { actiu: 'Acaricia’m!', content: 'Que bé!', assedegat: 'Tinc set…',
    cansat: 'Tinc molta son… zZz', afamat: 'Tinc gana…', avorrit: 'Juguem?', dormint: 'Zzz…' }
  const textVeu = { esperant: 'Permís de micròfon…', gravant: 'T’escolto…', processant: 'Un moment…', reproduint: 'Ara em toca a mi!' }

  function alimenta(id) {
    const producte = PROVISIONS.find(p => p.id === id)
    if (!producte || consumint.current || dormint || partida.rebost[id] < 1 || partida[producte.nivell] >= 99.5) return
    consumint.current = true
    veu.atura()
    obreRebost(false)
    posaSeleccio(null)
    cuida('donaCura', id)
    posaConsum({ ...producte, torn: Date.now() })
    temporitzador.current = setTimeout(() => { consumint.current = false; posaConsum(null) }, DURADA_CONSUM)
  }

  function dona(nivell) {
    if (consumint.current) return
    const disponibles = PROVISIONS.filter(p => (p.nivell === nivell || (nivell === 'aigua' && p.beguda)) && partida.rebost[p.id] > 0)
    if (disponibles.length > 0) {
      veu.atura()
      posaSeleccio(nivell)
    } else { veu.atura(); obreRebost(true) }
  }

  return <>
    <Capcalera titol="Casa" navegacio={navegacio}/>
    <Escenari aspecte={partida.aspecte} estat={estat} text={consum ? consum.id === 'aigua' || consum.beguda ? 'Glop, glop!' : 'Bon profit!' : textVeu[veu.fase] ?? missatges[estat]}
      nino={<NinoInteractiu aspecte={partida.aspecte} estat={estat} consum={consum} parlant={veu.fase === 'reproduint'} acaricia={() => cuida('caricia')}/>}>
      <Lampada encesa={!dormint} bloquejada={Boolean(consum)} canvia={() => cuida('descans')}/>
      {!partida.aspecte.fons && <div className="finestra" aria-hidden="true"><span/><i/><Icona nom="bosc" mida={60}/></div>}
      <button type="button" className="donacio-paret" onClick={() => navega('donacio')}>
        <Icona nom="sang" mida={23}/><strong>Dona sang</strong>
      </button>
      <div className="cures-rapides">
        <button type="button" className="cura-rapida cura-rapida--aigua" disabled={dormint || Boolean(consum)} onClick={() => dona('aigua')}
          aria-label={begudes ? 'Donar de beure a en Sangui' : 'Comprar begudes'}>
          <span className="cura-rapida__objecte"><Icona nom="ampolla" mida={66}/><small>{begudes ? '×' + begudes : '+'}</small></span><strong>Aigua</strong>
        </button>
        <button type="button" className="cura-rapida cura-rapida--menjar" disabled={dormint || Boolean(consum)} onClick={() => dona('menjar')}
          aria-label={menjar ? 'Donar menjar a en Sangui' : 'Comprar menjar'}>
          <span className="cura-rapida__objecte"><Icona nom="menjar" mida={68}/><small>{menjar ? '×' + menjar : '+'}</small></span><strong>Menjar</strong>
        </button>
        <button type="button" className={'cura-rapida cura-rapida--veu' + (veu.fase !== 'inactiu' ? ' cura-rapida--activa' : '')}
          disabled={dormint || Boolean(consum)} onClick={veu.toca} aria-pressed={veu.fase !== 'inactiu'}
          aria-label={veu.fase === 'inactiu' ? 'Parlar amb en Sangui' : veu.fase === 'gravant' ? 'Acabar i repetir la frase' : 'Aturar la veu'}>
          <span className="cura-rapida__objecte"><Icona nom={veu.fase === 'reproduint' ? 'so' : 'microfon'} mida={62}/></span>
          <strong>{veu.fase === 'inactiu' ? 'Parlar' : veu.fase === 'gravant' ? 'Repetir' : 'Aturar'}</strong>
        </button>
      </div>
      {veu.error && <p className="nota veu-error" role="alert">{veu.error}</p>}
      {(dormint || partida.energia < 25) && <div className="descans-xip" role="status">
        <Icona nom="nit" mida={21}/>
        <strong>{dormint ? partida.energia >= 100 ? 'Descansat!' : Math.ceil((100 - partida.energia) / ENERGIA_PER_MINUT) + ' min · ' + Math.floor(partida.energia) + '%' : 'Tinc molta son… Apaga la làmpada'}</strong>
        {dormint ? <button type="button" onClick={() => navega('apren')}>Quiz <Icona nom="enrere" mida={15}/></button>
          : <button type="button" onClick={() => obreRebost(true)}><Icona nom="energetica" mida={22}/>Beguda</button>}
      </div>}
    </Escenari>
    <a className="presentacio-joc" href="./landing.html">Coneix el projecte Sangui</a>
    {rebost && <Dialeg titol="Rebost" tanca={() => obreRebost(false)} className="dialeg-rebost">
      <Rebost partida={partida} compra={id => cuida('compraCura', id)} dona={alimenta}
        jocs={() => { obreRebost(false); navega('jocs') }}/>
      <Boto tipus="clar" onClick={() => obreRebost(false)}>Tornar a en Sangui</Boto>
    </Dialeg>}
    {seleccio && <Dialeg titol={seleccio === 'aigua' ? 'Dona-li de beure' : 'Dona-li menjar'} tanca={() => posaSeleccio(null)} className="dialeg-seleccio">
      <div className="seleccio-provisions">
        {PROVISIONS.filter(p => (p.nivell === seleccio || (seleccio === 'aigua' && p.beguda)) && partida.rebost[p.id] > 0).map(p =>
          <button type="button" key={p.id} className="seleccio-provisio"
            disabled={partida[p.nivell] >= 99.5} onClick={() => alimenta(p.id)}>
            <Icona nom={p.icona} mida={64}/>
            <strong>{p.nom}</strong>
            <small>
              <Icona nom={p.nivell === 'menjar' ? 'menjar' : p.nivell} mida={14}/>+{p.quantitat}%
              {p.extra && <>{' '}<Icona nom={p.extra.nivell} mida={14}/>+{p.extra.quantitat}%</>}
              {' · ×'}{partida.rebost[p.id]}
            </small>
          </button>
        )}
      </div>
      <Boto tipus="clar" onClick={() => { posaSeleccio(null); obreRebost(true) }}>Anar al rebost</Boto>
      <Boto tipus="clar" onClick={() => posaSeleccio(null)}>Cancel·lar</Boto>
    </Dialeg>}
  </>
}

function Pestanyes({ categoria, canvia }) {
  const icones = { Caps: 'gorra', Ulls: 'ulleres', Roba: 'dessuadora', Fons: 'bosc' }
  return <div className="pestanyes" aria-label="Categories d’accessoris">
    {CATEGORIES.map(nom => <button type="button" key={nom} aria-pressed={categoria === nom}
      onClick={() => canvia(nom)}><Icona nom={icones[nom]} mida={31}/><span>{nom}</span></button>)}
  </div>
}

export function Armari({ partida, desa, enrere, inicial, navegacio }) {
  const pecaInicial = PECES.find(peca => peca.id === inicial && partida.inventari.includes(peca.id))
  const [aspecte, posaAspecte] = useState(() => pecaInicial?.ranura
    ? { ...partida.aspecte, [pecaInicial.ranura]: pecaInicial.id } : partida.aspecte)
  const [categoria, posaCategoria] = useState(pecaInicial?.categoria ?? 'Caps')
  const [seleccio, posaSeleccio] = useState(pecaInicial?.id ?? partida.aspecte.cap ?? 'gorra')
  const peces = PECES.filter(peca => peca.categoria === categoria && partida.inventari.includes(peca.id))

  function tria(peca) {
    posaSeleccio(peca.id)
    if (peca.ranura) posaAspecte({ ...aspecte, [peca.ranura]: aspecte[peca.ranura] === peca.id ? undefined : peca.id })
  }

  function canviaCategoria(nom) {
    posaCategoria(nom)
    const disponibles = PECES.filter(p => p.categoria === nom && partida.inventari.includes(p.id))
    const equipada = disponibles.find(p => aspecte[p.ranura] === p.id || (p.id === 'dessuadora' && !aspecte.roba))
    posaSeleccio(equipada?.id ?? disponibles[0]?.id ?? null)
  }

  return <>
    <Capcalera titol="Armari" enrere={enrere} navegacio={navegacio} ajuda="Toca una peça per provar-la o treure-la. Combina categories diferents i toca la marca verda per desar l’aspecte."/>
    <Escenari tipus="armari" aspecte={aspecte}/>
    <div className="armari__contingut">
      <Pestanyes categoria={categoria} canvia={canviaCategoria}/>
      <div className="peces-armari">
        {peces.map(peca => {
          const posada = aspecte[peca.ranura] === peca.id || (peca.id === 'dessuadora' && !aspecte.roba)
          return <button type="button" key={peca.id} className={'peca tonalitat-' + peca.color}
            aria-label={peca.nom} title={peca.nom} aria-pressed={posada} disabled={!peca.ranura} onClick={() => tria(peca)}>
            <Icona nom={peca.id} mida={70}/>
            {posada && <span className="peca__seleccio" aria-label="Equipat"><Icona nom="fet" mida={15}/></span>}
          </button>
        })}
      </div>
      {peces.length === 0 && <p className="nota">Encara no tens peces d’aquesta categoria.</p>}
      <div className="armari__desa"><span>{peces.find(p => p.id === seleccio)?.nom ?? categoria}</span>
        <Boto className="boto-desa" tipus="verd" onClick={() => desa(aspecte)} aria-label="Desar canvis"><Icona nom="fet" mida={29}/></Boto>
      </div>
    </div>
  </>
}

export function Botiga({ partida, compra, equipa, prova, registraDonacio, enrere, compraCura, jocs, navegacio }) {
  const [seccio, posaSeccio] = useState('cures')
  const [proposta, posaProposta] = useState(null)
  const [missatge, posaMissatge] = useState('')
  const [categoria, posaCategoria] = useState('Caps')
  const peces = PECES.filter(peca => !categoria || peca.categoria === categoria)
  function confirma() {
    compra(proposta.id)
    posaMissatge(proposta.nom + ' s’ha afegit al teu armari.')
    posaProposta(null)
  }
  return <>
    <Capcalera titol="Botiga" enrere={enrere} navegacio={navegacio} ajuda="Les cures es compren amb sang virtual i es guarden al rebost. Dona-les a en Sangui des de Casa. A Estil hi trobaràs els accessoris; alguns necessiten un nivell més alt."/>
    <div className="botiga__contingut">
      <div className="botiga__seccions" aria-label="Seccions de la botiga">
        <button type="button" aria-pressed={seccio === 'cures'} onClick={() => posaSeccio('cures')}><Icona nom="menjar"/>Cures</button>
        <button type="button" aria-pressed={seccio === 'estil'} onClick={() => posaSeccio('estil')}><Icona nom="dessuadora"/>Estil</button>
      </div>
      {seccio === 'cures' ? <Rebost partida={partida} compra={compraCura} jocs={jocs} saldo={false}/> : <>
      <Pestanyes categoria={categoria} canvia={posaCategoria}/>
      {missatge && <p className="nota nota--be" role="status">{missatge}</p>}
      <div className="productes">
        {peces.map(peca => {
          const comprada = partida.inventari.includes(peca.id)
          const suficient = partida.gotes >= (peca.preu ?? 0)
          const obert = nivellPecaObert(partida, peca)
          return <article className={'producte' + (!obert && !comprada ? ' producte--bloquejat' : '')} key={peca.id}>
            <Icona nom={peca.id} mida={80}/><div className="producte__nom"><h2>{peca.nom}</h2>
            {comprada ? <small>A l’armari</small> : peca.donacio ? <small>Exclusiva de donació</small> : <Saldo gotes={peca.preu} compacte/>}</div>
            {comprada
              ? <Boto tipus={peca.inicial ? 'clar' : 'or'} onClick={() => peca.inicial ? prova(peca.id) : equipa(peca)}>{peca.inicial ? 'Provar' : 'Equipar'}</Boto>
              : peca.donacio ? <Boto onClick={registraDonacio} aria-label="Registrar donació de demostració">Demo</Boto>
                : !obert ? <Boto tipus="clar" icona="pany" disabled aria-label={peca.nom + ': disponible al nivell ' + peca.nivell}>Nivell {peca.nivell}</Boto>
                : <Boto onClick={() => posaProposta(peca)} disabled={!suficient} aria-label={suficient ? 'Comprar ' + peca.nom : 'Saldo insuficient per a ' + peca.nom}>{suficient ? '+' : <Icona nom="gota" mida={21}/>}</Boto>}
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

export function Comunitat({ partida, vota, enrere, navegacio }) {
  const [comparteix, posaComparteix] = useState(false)
  const candidats = PODI.map(c => ({ ...c, total: c.vots + Number(partida.vot === c.id) })).sort((a, b) => b.total - a.total)
  const elegit = candidats.find(c => c.id === partida.vot)
  return <>
    <Capcalera titol="Passarel·la" enrere={enrere} navegacio={navegacio} ajuda="Tria el Sangui que més t’agradi i toca el seu cor per votar. Pots votar una vegada per partida desada. Els perfils i els recomptes són de demostració."/>
    <section className="podi">
      <h2>Els Sanguis del mes</h2>
      <div className="podi__candidats">
        {[1, 0, 2].map(posicio => {
          const c = candidats[posicio]
          return <article className={'candidat candidat--' + posicio} key={c.id}>
            <Mascota aspecte={c.aspecte}/>
            <div className="candidat__bloc"><strong>{posicio + 1}<span className="sr-only"> lloc</span></strong></div>
            <span className="candidat__nom">@{c.nom}</span>
            <button type="button" className={'candidat__vot' + (partida.vot === c.id ? ' candidat__vot--triat' : '')}
              aria-label={(partida.vot === c.id ? 'Has votat per ' : 'Votar per ') + c.nom + '. ' + format.format(c.total) + ' vots'}
              aria-pressed={partida.vot === c.id} disabled={Boolean(partida.vot)} onClick={() => vota(c.id)}>
              <Icona nom="cor" mida={28}/><span>{format.format(c.total)}<span className="sr-only"> vots</span></span>
            </button>
          </article>
        })}
      </div>
    </section>
    <div className="passarella">
      {elegit && <p className="nota nota--be" role="status">Has votat per @{elegit.nom}.</p>}
      <Boto className="boto-objecte" tipus="clar" icona="compartir" onClick={() => posaComparteix(true)}>Convida</Boto>
      <small>Perfils i vots de demostració</small>
    </div>
    {comparteix && <Compartir titol="Fem créixer la cadena!"
      missatge="Estic jugant a Sangui per descobrir la donació de sang i completar reptes solidaris."
      aspecte={partida.aspecte} tanca={() => posaComparteix(false)}/>}
  </>
}

export function Donacio({ partida, registra, enrere, demoInicial }) {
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
    <Capcalera titol="Donació" enrere={enrere}/>
    <div className="donacio">
      <section className="missio-donacio missio-donacio--pagina" aria-labelledby="titol-dona-sang">
        <Icona nom="sang" mida={52}/>
        <div>
          <h2 id="titol-dona-sang">Dona sang</h2>
          <p>Consulta les campanyes i els punts de donació del Banc de Sang i Teixits.</p>
          <a className="missio-donacio__accio" href={PUNTS_DONACIO} target="_blank" rel="noreferrer">Troba on donar sang</a>
        </div>
      </section>
      <CompteDonacio/>
      <details className="donacio-demo" open={demoInicial || undefined}>
        <summary>Donació de demostració</summary>
        <div className="donacio-demo__contingut">
          <h2>{partida.donacio ? 'Donació de prova registrada!' : 'Prova el registre del joc'}</h2>
          <div className="donacio__premis"><Saldo gotes={PREMI_DONACIO} prefix="+" compacte/>
            <span className="premi-xp"><Icona nom="estrella" mida={23}/>+{XP_DONACIO} XP</span></div>
          {partida.donacio ? <p className="nota nota--be">Sang virtual i insígnia afegides.</p> :
            <form onSubmit={comprova} className="formulari">
              <label htmlFor="codi">Codi de prova</label>
              <input id="codi" value={codi} autoComplete="off" placeholder={CODI_DEMO} onChange={event => { posaCodi(event.target.value); posaError(false) }}/>
              {error && <p role="alert" className="nota nota--error">El codi no coincideix. Fes servir el codi de prova.</p>}
              <button type="button" className="enllac" onClick={() => { posaCodi(CODI_DEMO); posaError(false) }}>Omple el codi de prova</button>
              <Boto type="submit" disabled={!codi.trim()}>Simula la donació</Boto>
            </form>}
          <small className="donacio__avis">{SANG_DEMO_ML} ml simulats. El premi i la insígnia són del joc.</small>
          {partida.donacio && <Boto tipus="clar" icona="compartir" onClick={() => posaComparteix(true)}>Comparteix l’assoliment</Boto>}
        </div>
      </details>
    </div>
    {comparteix && <Compartir titol="Gràcies per sumar-t’hi!"
      missatge="He completat la donació de demostració a Sangui i he desbloquejat la insígnia de donant."
      aspecte={partida.aspecte} tanca={() => posaComparteix(false)}/>}
  </>
}

export function Objectius({ partida, completa, donacio, enrere, navegacio }) {
  const [proposta, posaProposta] = useState(null)
  const [confirmat, posaConfirmat] = useState(false)
  const [missatge, posaMissatge] = useState('')
  const [assoliment, posaAssoliment] = useState(null)
  const fets = partida.objectiusCompletats
  const nomsCurts = { resoldubtes: 'Resol dubtes', comparteix: 'Comparteix', convida: 'Convida', prepara: 'Prepara', acompanya: 'Acompanya', mobilitza: 'Mobilitza' }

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
    <Capcalera titol="Reptes" enrere={enrere} navegacio={navegacio} ajuda="Toca una insígnia per veure el repte solidari. Quan l’hagis fet, confirma’l per recollir el premi una vegada. La confirmació és personal i de demostració."/>
    <section className="objectius">
      <section className="missio-donacio" aria-labelledby="titol-missio-donacio">
        <Icona nom="sang" mida={48}/>
        <div>
          <span className="missio-donacio__etiqueta">Missió principal</span>
          <h2 id="titol-missio-donacio">Dona sang</h2>
          <p>Troba un punt de donació i prepara la visita.</p>
          <button type="button" className="missio-donacio__accio" onClick={donacio}>Planifica la donació</button>
        </div>
      </section>
      <div className="objectius__resum">
        <strong><Icona nom="objectius" mida={23}/>{fets.length}/{OBJECTIUS_SOLIDARIS.length}</strong>
        <progress value={fets.length} max={OBJECTIUS_SOLIDARIS.length} aria-label="Objectius solidaris completats"/>
      </div>
      {missatge && <p className="nota nota--be" role="status">{missatge}</p>}
      <div className="objectius__llista">
        {OBJECTIUS_SOLIDARIS.map(objectiu => {
          const fet = fets.includes(objectiu.id)
          return <button type="button" key={objectiu.id} className={'objectiu-visual' + (fet ? ' objectiu-visual--fet' : '')}
            disabled={fet} aria-label={objectiu.nom + (fet ? ', completat' : ', veure el repte')}
            onClick={() => { posaProposta(objectiu); posaConfirmat(false) }}>
            <span className="objectiu-visual__icona"><Icona nom={fet ? 'fet' : objectiu.icona} mida={49}/></span>
            <strong>{nomsCurts[objectiu.id] ?? objectiu.nom}</strong>
            <span className="objectiu-visual__premi">{fet ? 'Completat' : <Saldo gotes={objectiu.premi} compacte/>}</span>
          </button>
        })}
      </div>
    </section>
    {proposta && <Dialeg titol={proposta.nom} tanca={() => posaProposta(null)}>
      <p>{proposta.descripcio}</p>
      <div className="repte-premi"><Saldo gotes={proposta.premi} compacte/><span className="premi-xp"><Icona nom="estrella" mida={20}/>+{XP_OBJECTIU} XP</span></div>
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
