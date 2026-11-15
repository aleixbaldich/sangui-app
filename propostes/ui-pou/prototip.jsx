import { useState } from 'react'
import { Icona, Mascota } from '../../src/Art.jsx'
import { LLICONS, OBJECTIUS_SOLIDARIS, PECES, PODI, UNITATS } from '../../src/contingut.js'
import './prototip.css'

// Proposta independent. No llegeix ni escriu la partida real de Sangui.
const pages = ['casa', 'armari', 'botiga', 'jocs', 'apren', 'reptes', 'social', 'donacio', 'quiz']
const names = { casa: 'Casa', armari: 'Armari', botiga: 'Botiga', jocs: 'Jocs', apren: 'Aprèn', reptes: 'Reptes', social: 'Passarel·la', donacio: 'Donació', quiz: 'Mite o realitat?' }
const descriptions = {
  casa: 'L’escena i els objectes passen al davant.',
  armari: 'Provar una peça amb el personatge sempre a la vista.',
  botiga: 'Productes en prestatges, amb el preu a l’acció.',
  jocs: 'Una il·lustració i un nom per escollir.',
  apren: 'Una unitat visible. La resta, passant de pàgina.',
  reptes: 'Insígnies que obren el detall quan les toques.',
  social: 'Els personatges i els vots ocupen l’escenari.',
  donacio: 'Un flux curt, identificat com a demostració.',
  quiz: 'El text es reserva per a la pregunta i l’explicació.',
}

function Arrow({ right = false }) {
  return <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" style={right ? { transform: 'rotate(180deg)' } : undefined}>
    <path d="m19 6-10 10 10 10" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

function Hud({ sang, water, food, onLevel, onSang }) {
  return <div className="hud">
    <button className="sang-count" onClick={onSang} aria-label={sang + ' de sang virtual. Obrir la botiga'}><Icona nom="gota" mida={29}/><b>{sang.toLocaleString('ca')}</b></button>
    <div className="vitals" aria-label="Estat d’en Sangui">
      {[['aigua', water, '#70bfdd', 'Hidratació'], ['menjar', food, '#efa087', 'Alimentació'], ['energia', 60, '#edc45e', 'Energia']].map(([icon, value, color, label]) =>
        <span className="vital" key={icon} aria-label={label + ': ' + value + '%'}><Icona nom={icon} mida={24}/><span className="vital-track"><i style={{ width: value + '%', background: color }}/></span></span>)}
    </div>
    <button className="level" onClick={onLevel} aria-label="Nivell 3. Veure l’experiència"><Icona nom="estrella" mida={38}/><b>3</b></button>
  </div>
}

function Header({ page, go, info }) {
  return <header className="room-title">
    <button className="bare round-hit" onClick={() => go(page === 'casa' ? 'armari' : 'casa')} aria-label={page === 'casa' ? 'Anar a l’armari' : 'Tornar a casa'}><Arrow/></button>
    <h1>{names[page]}</h1>
    <button className="bare round-hit" onClick={page === 'casa' ? () => go('jocs') : info} aria-label={page === 'casa' ? 'Anar a jocs' : 'Ajuda'}>{page === 'casa' ? <Arrow right/> : <span className="question">?</span>}</button>
  </header>
}

function Dock({ page, go }) {
  return <nav className="dock" aria-label="Navegació principal">
    {[['armari', 'armari', 'Armari'], ['botiga', 'botiga', 'Botiga'], ['jocs', 'jocs', 'Jocs'], ['reptes', 'objectius', 'Reptes'], ['social', 'social', 'Social']].map(([id, icon, text]) =>
      <button className={'bare dock-link ' + (page === id || ['apren', 'quiz'].includes(page) && id === 'jocs' ? 'active' : '')} key={id} onClick={() => go(id)} aria-current={page === id ? 'page' : undefined}><Icona nom={icon} mida={35}/><span>{text}</span><i/></button>)}
  </nav>
}

function Lamp({ sleeping, toggle }) {
  return <button className="scene-lamp bare" onClick={toggle} aria-label={sleeping ? 'Despertar en Sangui' : 'Posar en Sangui a dormir'}>
    <svg viewBox="0 0 80 100" width="66" height="88" aria-hidden="true">
      <path d="M39 0v22" stroke="#705044" strokeWidth="3"/>
      <path d="M26 21h26l14 31H12Z" fill={sleeping ? '#a8a4b9' : '#f5cf6a'} stroke="#705044" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M18 54h43" stroke="#705044" strokeWidth="3" strokeLinecap="round"/>
      <path d="M59 54v17" stroke="#705044" strokeWidth="2.5"/><circle cx="59" cy="75" r="4" fill="#fff0c4" stroke="#705044" strokeWidth="2.5"/>
      {!sleeping && <path d="M17 56 4 93h72L62 56" fill="#ffdf94" opacity=".25"/>}
    </svg>
  </button>
}

function Casa({ outfit, go, sleeping, setSleeping, water, setWater, food, setFood, info }) {
  const [happy, setHappy] = useState(false)
  const [waterStock, setWaterStock] = useState(2)
  const [foodStock, setFoodStock] = useState(3)
  return <section className={'room-scene house ' + (sleeping ? 'night' : '')}>
    <div className="window" aria-hidden="true"><span/><i/><Icona nom="bosc" mida={60}/></div>
    <Lamp sleeping={sleeping} toggle={() => setSleeping(!sleeping)}/>
    <button className="bare wall-badge" onClick={() => go('donacio')} aria-label="Registrar donació de demostració"><Icona nom="sang" mida={36}/><small>Demo</small></button>
    <span className="short-bubble">{sleeping ? 'Zzz…' : water < 35 ? 'Tinc set…' : happy ? '♥' : 'Hola!'}</span>
    <button className="bare home-pet" onClick={() => setHappy(true)} aria-label="Acariciar en Sangui"><Mascota aspecte={outfit} estat={sleeping ? 'dormint' : water < 35 ? 'assedegat' : happy ? 'content' : 'actiu'}/></button>
    <div className="objects">
      <button className="bare object" disabled={sleeping} onClick={() => { if (!waterStock || water >= 99.5) return go('botiga'); setWater(Math.min(100, water + 50)); setWaterStock(waterStock - 1) }}><span className="object-art"><Icona nom="ampolla" mida={66}/><b>×{waterStock}</b></span><strong>Aigua</strong></button>
      <button className="bare object" disabled={sleeping} onClick={() => { if (!foodStock || food >= 99.5) return go('botiga'); setFood(Math.min(100, food + 40)); setFoodStock(foodStock - 1); setHappy(true) }}><span className="object-art"><Icona nom="menjar" mida={68}/><b>×{foodStock}</b></span><strong>Menjar</strong></button>
      <button className="bare object" disabled={sleeping} onClick={() => info('Parlar', 'Toca el micròfon per gravar una frase i escoltar com la repeteix en Sangui.')}><span className="object-art"><Icona nom="microfon" mida={62}/></span><strong>Parlar</strong></button>
    </div>
  </section>
}

const wardrobeGroups = { Caps: ['gorra', 'barretllana', 'flors'], Ulls: ['ulleres', 'ulleresrodones', 'ulleresestrella'], Roba: ['dessuadora', 'dessuadoralila', 'dessuadoraverda'], Fons: ['estrelles', 'bosc', 'platja'] }

function Armari({ outfit, setOutfit, go }) {
  const [category, setCategory] = useState('Caps')
  const [selected, setSelected] = useState('gorra')
  function choose(id) {
    const p = PECES.find(p => p.id === id)
    setSelected(id)
    setOutfit({ ...outfit, [p.ranura]: p.id })
  }
  return <section className="wardrobe room-scene">
    <div className="wardrobe-preview"><div className="mirror" aria-hidden="true"/><Mascota aspecte={outfit}/><span className="small-mat"/></div>
    <div className="category-strip">{[['Caps', 'gorra'], ['Ulls', 'ulleres'], ['Roba', 'dessuadora'], ['Fons', 'bosc']].map(([name, icon]) => <button key={name} className={'bare ' + (category === name ? 'selected' : '')} onClick={() => { setCategory(name); setSelected(wardrobeGroups[name][0]) }} aria-pressed={category === name}><Icona nom={icon} mida={31}/><span>{name}</span></button>)}</div>
    <div className="accessory-rail">{wardrobeGroups[category].map(id => <button className={'bare accessory ' + (selected === id ? 'chosen' : '')} key={id} aria-label={PECES.find(p => p.id === id).nom} aria-pressed={selected === id} onClick={() => choose(id)}><Icona nom={id} mida={70}/>{selected === id && <span className="tiny-check"><Icona nom="fet" mida={14}/></span>}</button>)}</div>
    <div className="selected-piece"><span>{PECES.find(p => p.id === selected)?.nom}</span><button className="confirm-circle" aria-label="Desar l’aspecte" onClick={() => go('casa')}><Icona nom="fet" mida={29}/></button></div>
  </section>
}

function Price({ amount }) { return <span className="price"><Icona nom="gota" mida={18}/><b>{amount}</b></span> }

function Botiga({ buy, sang, info }) {
  const [category, setCategory] = useState('Cures')
  const [bought, setBought] = useState({})
  const products = category === 'Cures'
    ? [{ id: 'ampolla', nom: 'Aigua', preu: 3, effect: '+50%', icon: 'aigua', units: 2 }, { id: 'menjar', nom: 'Poma', preu: 5, effect: '+40%', icon: 'menjar', units: 3 }, { id: 'entrepa', nom: 'Entrepà', preu: 8, effect: '+70%', icon: 'menjar', units: 0 }]
    : [{ id: 'barretllana', nom: 'Barret de llana', preu: 100 }, { id: 'ulleresrodones', nom: 'Ulleres rodones', preu: 120 }, { id: 'dessuadoraverda', nom: 'Dessuadora verda', preu: 160 }]
  return <section className="shop room-scene">
    <div className="shop-tabs">{['Cures', 'Estil'].map(name => <button className={'bare ' + (category === name ? 'selected' : '')} onClick={() => setCategory(name)} key={name}>{name}</button>)}</div>
    <div className="shelves">{products.map(p => <div className="shelf-row" key={p.id}>
      <div className="shelf-object"><Icona nom={p.id} mida={86}/></div>
      <div className="shelf-description"><h2>{p.nom}</h2>{p.effect && <span><Icona nom={p.icon} mida={17}/>{p.effect}<i>×{p.units + (bought[p.id] || 0)}</i></span>}</div>
      <button className="buy-control" aria-label={'Comprar ' + p.nom} disabled={sang < p.preu} onClick={() => { buy(p.preu); setBought({ ...bought, [p.id]: (bought[p.id] || 0) + 1 }); if (!p.effect) info('A l’armari!', p.nom + ' s’ha afegit a la col·lecció de mostra.') }}><span>+</span><Price amount={p.preu}/></button>
    </div>)}</div>
    <button className="bare shop-bag" onClick={() => info('El teu rebost', 'Les compres es guarden al rebost. Dona els productes a en Sangui des de casa.')}><Icona nom="armari" mida={40}/><span>Rebost</span></button>
  </section>
}

function CarArt() {
  return <svg viewBox="0 0 170 125" className="game-art" aria-hidden="true">
    <path d="M5 105q28-39 77-15t83-5v32H5Z" fill="#a2bd75"/><path d="M5 105q28-39 77-15t83-5" fill="none" stroke="#687745" strokeWidth="3"/>
    <g transform="translate(88 65) rotate(-8)"><path d="m-32-4 13-23h31L26-4" fill="#d6eef0" stroke="#603b3f" strokeWidth="3"/>
      <g transform="translate(-18 -63) scale(.18)"><Mascota/></g>
      <path d="M-49 2q0-12 15-12h13l12 8h45q13 0 15 12v9H-49Z" fill="#e65d61" stroke="#603b3f" strokeWidth="3" strokeLinejoin="round"/>
      {[-31, 32].map(x => <g key={x}><circle cx={x} cy="17" r="14" fill="#493f46" stroke="#603b3f" strokeWidth="3"/><circle cx={x} cy="17" r="7" fill="#d0dcda"/></g>)}
      <path d="M-4-20v17m39 3h10" stroke="#fff0c1" strokeWidth="3"/>
    </g><path d="M140 25v38" stroke="#725448" strokeWidth="3"/><path d="M141 25h20v17h-20Z" fill="#fff5d3" stroke="#725448" strokeWidth="2"/><path d="M143 27h6v6h-6zm12 0h5v6h-5zm-6 6h6v6h-6Z" fill="#725448"/>
  </svg>
}

function PuzzleArt() {
  return <div className="puzzle-art" aria-hidden="true">{['gota', 'cor', 'estrella', 'sang'].map((icon, i) => <span key={icon} style={{ transform: `rotate(${[-10, 8, -4, 10][i]}deg)` }}><Icona nom={icon} mida={37}/></span>)}</div>
}

function BookArt() {
  return <svg className="book-art" viewBox="0 0 190 135" aria-hidden="true"><path d="M21 19q35-14 74 5 39-19 74-5v95q-38-9-74 7-38-16-74-7Z" fill="#fff4d8" stroke="#755442" strokeWidth="3" strokeLinejoin="round"/><path d="M95 24v97" stroke="#a98964" strokeWidth="2"/><path d="M37 39h36m-36 11h27m46 34h37m-37 11h29" stroke="#bfa47e" strokeWidth="4" strokeLinecap="round"/><g transform="translate(110 29)"><Icona nom="gota" mida={38}/></g><g transform="translate(40 64)"><Icona nom="bosc" mida={39}/></g><path d="M79 25v35l9-6 9 6V25" fill="#dc6b63" stroke="#755442" strokeWidth="2"/></svg>
}

function Jocs({ go, info }) {
  return <section className="games room-scene"><div className="game-choices">
    <button className="bare game-choice" onClick={() => info('Sangui sobre rodes', 'Accelera amb la dreta i frena amb l’esquerra. Cada intent costa 10 d’energia.')}><CarArt/><h2>Sobre rodes</h2><span><Icona nom="energia" mida={17}/>10</span></button>
    <button className="bare game-choice" onClick={() => info('Plasma Puzzle', 'Troba les sis parelles. Cada intent costa 10 d’energia.')}><PuzzleArt/><h2>Plasma Puzzle</h2><span><Icona nom="energia" mida={17}/>10</span></button>
    <button className="bare game-choice learn-choice" onClick={() => go('apren')}><BookArt/><h2>Camí del coneixement</h2><span className="learning-dots"><i/><i/><i/></span></button>
  </div></section>
}

function Apren({ go }) {
  const [unit, setUnit] = useState(0)
  const lessons = LLICONS.filter(l => l.unitat === unit)
  return <section className="learning-map room-scene"><div className="unit-title"><span>Unitat {unit + 1}</span><h2>{UNITATS[unit].nom}</h2></div>
    <svg className="map-road" viewBox="0 0 390 570" preserveAspectRatio="none" aria-hidden="true"><path d="M104 88C63 161 261 155 271 251S90 335 109 427" fill="none" stroke="#b3c792" strokeWidth="53" strokeLinecap="round"/><path d="M104 88C63 161 261 155 271 251S90 335 109 427" fill="none" stroke="#f5e8b9" strokeWidth="39" strokeLinecap="round"/><path d="M104 88C63 161 261 155 271 251S90 335 109 427" fill="none" stroke="#d1ba83" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round"/></svg>
    <Icona nom="bosc" mida={81} className="map-tree map-tree--one"/><Icona nom="bosc" mida={66} className="map-tree map-tree--two"/>
    {lessons.map((lesson, i) => <button key={lesson.id} className={'bare map-node map-node--' + i} disabled={i === 2} onClick={() => go('quiz')}><span className={'map-stop ' + (i === 0 ? 'done' : i === 1 ? 'current' : 'locked')}><Icona nom={i === 0 ? 'fet' : i === 2 ? 'pany' : 'sang'} mida={35}/></span><strong>{lesson.nom}</strong></button>)}
    <div className="map-companion"><Mascota/></div><div className="map-pager"><button className="bare round-hit" disabled={unit === 0} aria-label="Unitat anterior" onClick={() => setUnit(unit - 1)}><Arrow/></button><span>{unit + 1} / {UNITATS.length}</span><button className="bare round-hit" disabled={unit === UNITATS.length - 1} aria-label="Unitat següent" onClick={() => setUnit(unit + 1)}><Arrow right/></button></div>
  </section>
}

const shortMissions = ['Resol dubtes', 'Comparteix', 'Convida', 'Prepara', 'Acompanya', 'Mobilitza']
function Reptes({ info }) {
  return <section className="missions room-scene"><div className="mission-count"><Icona nom="fet" mida={20}/><b>0 / 6</b><span className="mission-line"/></div><div className="mission-badges">
    {OBJECTIUS_SOLIDARIS.map((m, i) => <button className={'bare mission mission--' + i} key={m.id} onClick={() => info(m.nom, m.descripcio + ' Premi: ' + m.premi + ' de sang virtual i 60 XP. Confirmació personal de demostració.')}><span className="mission-symbol"><Icona nom={m.icona} mida={49}/></span><strong>{shortMissions[i]}</strong><Price amount={m.premi}/></button>)}
  </div></section>
}

function Social({ info }) {
  const [vote, setVote] = useState(null)
  const ordered = [PODI[0], PODI[1], PODI[2]]
  return <section className="social room-scene"><p className="social-eyebrow">Els Sanguis del mes</p><div className="show-stage">
    {ordered.map((p, i) => <div className={'show-pet show-pet--' + i} key={p.id}><Mascota aspecte={p.aspecte}/><div className="podium-step"><strong>{[2, 1, 3][i]}</strong></div><span>@{p.nom}</span><button className={'bare vote ' + (vote === p.id ? 'voted' : '')} aria-label={'Votar per ' + p.nom} disabled={vote && vote !== p.id} onClick={() => setVote(p.id)}><Icona nom="cor" mida={28}/><span>{(p.vots + Number(vote === p.id)).toLocaleString('ca')}</span></button></div>)}
    </div><button className="bare invite" onClick={() => info('Convida algú', 'Comparteix el teu Sangui i convida altres persones a jugar.')}><Icona nom="compartir" mida={29}/><span>Convida</span></button><small className="demo-note">Perfils i vots de demostració</small>
  </section>
}

function Donacio({ info }) {
  const [code, setCode] = useState('SANGUI-DEMO')
  return <section className="donation room-scene"><span className="demo-label">Demostració</span><div className="donation-art"><Icona nom="sang" mida={140}/></div><h2>Registre de prova</h2><div className="donation-rewards"><Price amount={1500}/><span><Icona nom="estrella" mida={23}/>100 XP</span></div><label className="code-label" htmlFor="demo-code">Codi de prova</label><input id="demo-code" value={code} onChange={e => setCode(e.target.value)}/><button className="main-action" onClick={() => info('Donació de prova', code.trim().toUpperCase() === 'SANGUI-DEMO' ? 'Aquest és el codi de demostració. La proposta visual no modifica la teva partida.' : 'El codi no coincideix. Fes servir SANGUI-DEMO.')}>Simula la donació</button><small>No registra cap donació real.</small></section>
}

function Quiz({ go }) {
  const [choice, setChoice] = useState(1)
  const [checked, setChecked] = useState(false)
  const q = LLICONS[0].preguntes[0]
  return <section className="quiz room-scene"><div className="quiz-progress"><span>1 / 3</span><i/><i/><i/></div><div className="quiz-illustration"><Icona nom="menjar" mida={65}/><Mascota/></div><h2>{q.text}</h2><div className="quiz-options">{q.opcions.map((o, i) => <button className={'bare quiz-option ' + (choice === i ? 'selected ' : '') + (checked && i === q.correcta ? 'correct' : '')} key={o} onClick={() => !checked && setChoice(i)}><span className="radio-mark">{checked && i === q.correcta ? <Icona nom="fet" mida={20}/> : choice === i ? <i/> : null}</span>{o}</button>)}</div>{checked && <div className="quiz-explanation"><strong>{choice === q.correcta ? 'Correcte!' : 'La resposta és «No».'}</strong><p>{q.explicacio}</p><a href={q.font} target="_blank" rel="noreferrer">Font: Banc de Sang</a></div>}<button className="main-action" onClick={() => checked ? go('apren') : setChecked(true)}>{checked ? 'Continua' : 'Comprova'}</button></section>
}

function Screen({ initial = 'casa' }) {
  const [page, setPage] = useState(initial)
  const [outfit, setOutfit] = useState({ roba: 'dessuadora', ...(initial === 'armari' ? { cap: 'gorra' } : {}) })
  const [sleeping, setSleeping] = useState(false)
  const [water, setWater] = useState(78)
  const [food, setFood] = useState(70)
  const [sang, setSang] = useState(1402)
  const [modal, setModal] = useState(null)
  const info = (title = names[page], text = descriptions[page]) => setModal({ title, text })
  const go = p => { setPage(p); setModal(null) }
  return <div className={'game-screen screen--' + page}>
    <Hud sang={sang} water={water} food={food} onSang={() => go('botiga')} onLevel={() => info('Nivell 3', '20 / 100 XP. Al nivell 4 s’obren el barret de copa i la platja.')}/>
    <Header page={page} go={go} info={() => info()}/>
    {page === 'casa' && <Casa {...{ outfit, go, sleeping, setSleeping, water, setWater, food, setFood, info }}/>} 
    {page === 'armari' && <Armari {...{ outfit, setOutfit, go }}/>} 
    {page === 'botiga' && <Botiga {...{ sang, info }} buy={n => setSang(s => Math.max(0, s - n))}/>} 
    {page === 'jocs' && <Jocs {...{ go, info }}/>} 
    {page === 'apren' && <Apren go={go}/>} 
    {page === 'reptes' && <Reptes info={info}/>} 
    {page === 'social' && <Social info={info}/>} 
    {page === 'donacio' && <Donacio info={info}/>} 
    {page === 'quiz' && <Quiz go={go}/>} 
    {page !== 'quiz' && <Dock page={page} go={go}/>} 
    {modal && <div className="modal-scrim" onClick={() => setModal(null)}><section className="small-modal" role="dialog" aria-label={modal.title} onClick={e => e.stopPropagation()}><button className="bare close-modal" onClick={() => setModal(null)} aria-label="Tancar"><Icona nom="tanca" mida={25}/></button><h2>{modal.title}</h2><p>{modal.text}</p><button className="main-action" onClick={() => setModal(null)}>D’acord</button></section></div>}
  </div>
}

const boards = { principal: ['casa', 'armari', 'botiga'], activitats: ['jocs', 'apren', 'reptes'], comunitat: ['social', 'donacio', 'quiz'] }
const params = new URLSearchParams(location.search)
function Board({ group }) {
  const ids = boards[group] || boards.principal
  return <main className="board"><header className="board-heading"><span>SANGUI / ESTUDI D’INTERFÍCIE</span><h1>{group === 'activitats' ? 'Escollir, aprendre i ajudar' : group === 'comunitat' ? 'La causa continua present' : 'El personatge torna al centre'}</h1><p>Proposta visual · Mateixa mascota, mateixa sang virtual · {group === 'activitats' ? '02' : group === 'comunitat' ? '03' : '01'}</p></header><div className="board-screens">{ids.map((id, i) => <figure key={id}><div className="phone-frame"><Screen initial={id}/></div><figcaption><b>{String(i + 1).padStart(2, '0')} / {names[id]}</b><span>{descriptions[id]}</span></figcaption></figure>)}</div></main>
}

function Comparison() {
  return <main className="comparison"><header className="board-heading"><span>SANGUI / ABANS I PROPOSTA</span><h1>De controls en caixes a una escena de joc</h1><p>La mateixa funció, amb menys elements que competeixen amb en Sangui.</p></header><div className="comparison-screens"><figure><div className="phone-frame"><img src="./captures/actual-casa.jpg" alt="Habitació actual de Sangui"/></div><figcaption><b>UI ACTUAL</b><span>Franges, degradats i accions dins de targetes.</span></figcaption></figure><figure><div className="phone-frame"><Screen initial="casa"/></div><figcaption><b>PROPOSTA</b><span>Fons pla, objectes tocables i controls discrets.</span></figcaption></figure></div></main>
}

function Gallery() {
  return <main className="gallery"><header><span>SANGUI / PROPOSTA DE UI</span><h1>Una mascota que viu dins d’un joc.</h1><p>Prototip visual separat de la partida real. Navega per les pantalles o obre els taulers.</p><div className="gallery-links">{Object.keys(boards).map(id => <a href={'?tauler=' + id} key={id}>{id === 'principal' ? 'Casa, armari i botiga' : id === 'activitats' ? 'Jocs, aprèn i reptes' : 'Comunitat i donació'}</a>)}<a href="?tauler=comparativa">Abans i proposta</a><a href="./ANALISI.md">Anàlisi i decisions</a></div></header><div className="gallery-grid">{pages.map(id => <a href={'?pantalla=' + id} key={id}><div className="gallery-mini"><Screen initial={id}/></div><b>{names[id]}</b></a>)}</div></main>
}

export default function Prototype() {
  return params.has('pantalla') ? <Screen initial={pages.includes(params.get('pantalla')) ? params.get('pantalla') : 'casa'}/> : params.get('tauler') === 'comparativa' ? <Comparison/> : params.has('tauler') ? <Board group={params.get('tauler')}/> : <Gallery/>
}
