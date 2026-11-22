import { useRef } from 'react'
import { Icona } from './Art.jsx'
import { Boto } from './Interficie.jsx'
import { conflictesSudoku, JOCS_LOGICA, MIDA_SUDOKU, NUMEROS_SUDOKU, rutaConnectada, veinsGraella } from './jocsLogica.js'
import './jocsLogica.css'

const direccions = ['dalt', 'dreta', 'baix', 'esquerra']
const parelles = [
  { icona: 'cor', nom: 'Cor', color: '#ac3155' },
  { icona: 'aigua', nom: 'Gota', color: '#256b9f' },
  { icona: 'estrella', nom: 'Estrella', color: '#a16916' },
  { icona: 'energia', nom: 'Llamp', color: '#286d56' },
  { icona: 'flors', nom: 'Flors', color: '#7551ab' },
]

const nomCasella = (i, mida) => `Fila ${Math.floor(i / mida) + 1}, columna ${i % mida + 1}`

export function Sudoku({ estat, juga }) {
  const { caselles, pistes, seleccionada } = estat
  const repetides = conflictesSudoku(caselles)
  const pendents = caselles.filter(valor => !valor).length
  const fixa = Boolean(pistes[seleccionada])
  const escriu = valor => juga({ tipus: 'escriu', valor })

  function tecles(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (/^[1-9]$/.test(event.key) || ['Backspace', 'Delete'].includes(event.key)) {
      event.preventDefault()
      escriu(Number(event.key) || 0)
      return
    }
    const direccio = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(event.key)
    if (direccio < 0) return
    event.preventDefault()
    const seguent = veinsGraella(seleccionada, MIDA_SUDOKU)[direccio]
    if (seguent < 0) return
    juga({ tipus: 'selecciona', index: seguent })
    event.currentTarget.querySelector(`[data-sudoku-index="${seguent}"]`)?.focus()
  }

  return <section className="sudoku" aria-label="Sudoku 9 × 9" onKeyDown={tecles}>
    <p className="minijoc-estat" role="status">{repetides.size > 0 ? 'Revisa els números repetits' : pendents === 1 ? 'Queda una casella' : `Queden ${pendents} caselles`}</p>
    <div className="sudoku__tauler" role="group" aria-label="Graella del sudoku">
      {caselles.map((valor, i) => {
        const fila = Math.floor(i / MIDA_SUDOKU)
        const columna = i % MIDA_SUDOKU
        const fixaCasella = Boolean(pistes[i])
        return <button key={i} type="button" className="sudoku__casella" data-sudoku-index={i} tabIndex={seleccionada === i ? 0 : -1}
          data-fixa={fixaCasella || undefined} data-repetida={repetides.has(i) || undefined}
          data-separa-dreta={columna % 3 === 2 && columna < MIDA_SUDOKU - 1 || undefined}
          data-separa-baix={fila % 3 === 2 && fila < MIDA_SUDOKU - 1 || undefined}
          aria-pressed={seleccionada === i} aria-label={`${nomCasella(i, MIDA_SUDOKU)}, ${valor || 'buida'}${fixaCasella ? ', pista fixa' : ''}${repetides.has(i) ? ', número repetit' : ''}`}
          onClick={() => juga({ tipus: 'selecciona', index: i })}>{valor || ''}</button>
      })}
    </div>
    <div className="sudoku__teclat" role="group" aria-label="Números del sudoku">
      {NUMEROS_SUDOKU.map(valor => <button key={valor} type="button" disabled={fixa} onClick={() => escriu(valor)}>{valor}</button>)}
      <button type="button" className="sudoku__esborra" disabled={fixa || !caselles[seleccionada]} onClick={() => escriu(0)}>Esborra</button>
    </div>
  </section>
}

export function Camins({ estat, juga }) {
  const gest = useRef(null)
  const caselles = new Map()
  const extrems = new Map(estat.parelles.flatMap((parella, i) => parella.map(index => [index, i])))
  for (const [grup, ruta] of estat.rutes.entries()) {
    for (const [i, index] of ruta.entries()) {
      const veins = veinsGraella(index, estat.mida)
      const connexions = [ruta[i - 1], ruta[i + 1]].map(vei => direccions[veins.indexOf(vei)]).filter(Boolean)
      caselles.set(index, { grup, connexions })
    }
  }
  const completats = estat.rutes.filter((ruta, i) => rutaConnectada(ruta, estat.parelles[i])).length

  function prem(event) {
    const boto = event.target.closest('[data-camins-index]')
    if (!boto || estat.resolt || gest.current || event.button !== 0) return
    const index = Number(boto.dataset.caminsIndex)
    gest.current = { id: event.pointerId, index }
    event.currentTarget.setPointerCapture(event.pointerId)
    juga({ tipus: 'prem', index })
  }

  function arrossega(event) {
    if (gest.current?.id !== event.pointerId || estat.resolt) return
    const boto = event.currentTarget.ownerDocument.elementFromPoint(event.clientX, event.clientY)?.closest('[data-camins-index]')
    if (!boto || !event.currentTarget.contains(boto)) return
    const index = Number(boto.dataset.caminsIndex)
    if (gest.current.index === index) return
    gest.current.index = index
    juga({ tipus: 'arrossega', index })
  }

  function acaba(event) {
    if (gest.current?.id === event.pointerId) gest.current = null
  }

  function accioTauler(tipus) {
    return {
      onPointerUp(event) {
        if (event.pointerType !== 'touch') return
        const sotaElDit = event.currentTarget.ownerDocument.elementFromPoint(event.clientX, event.clientY)
        if (event.currentTarget.contains(sotaElDit)) juga({ tipus })
      },
      onClick(event) {
        if (event.detail === 0 || event.nativeEvent.pointerType !== 'touch') juga({ tipus })
      },
    }
  }

  return <>
    <p className="minijoc-estat" role="status">{estat.resolt ? 'Tauler complet!' : `${completats}/${estat.parelles.length} parelles · ${caselles.size}/${estat.mida ** 2} caselles`}</p>
    <div className="camins__tauler" style={{ '--columnes': estat.mida }} role="group" aria-label={`Tauler de camins ${estat.mida} × ${estat.mida}`}
      onPointerDown={prem} onPointerMove={arrossega} onPointerUp={acaba} onPointerCancel={acaba} onLostPointerCapture={acaba}>
      {Array.from({ length: estat.mida ** 2 }, (_, index) => {
        const extrem = extrems.get(index)
        const ruta = caselles.get(index)
        const grup = extrem ?? ruta?.grup
        const parella = parelles[grup]
        return <button key={index} type="button" className="camins__casella" data-camins-index={index} aria-disabled={estat.resolt || undefined}
          data-activa={grup !== undefined && grup === estat.activa || undefined} style={parella && { '--cami-color': parella.color }}
          aria-label={`${nomCasella(index, estat.mida)}, ${extrem !== undefined ? parella.nom : parella ? 'camí de ' + parella.nom : 'buida'}`}
          onClick={event => { if (event.detail === 0) juga({ tipus: 'prem', index }) }}>
          {ruta && <span className="camins__segment" aria-hidden="true">
            {ruta.connexions.map(costat => <i className={'camins__linia camins__linia--' + costat} key={costat}/>)}
          </span>}
          {extrem !== undefined && <span className="camins__extrem"><Icona nom={parella.icona} mida={25}/></span>}
        </button>
      })}
    </div>
    {estat.resolt ? <Boto {...accioTauler('seguent')}>
      {estat.punts === JOCS_LOGICA.caminsdecolors.maxim ? 'Veure el resultat' : 'Tauler següent'}
    </Boto>
      : <Boto tipus="clar" disabled={!caselles.size} {...accioTauler('neteja')}>Esborra els camins</Boto>}
    <p className="ajuda minijoc-logica__ajuda">Pots arrossegar el dit o tocar les caselles una a una.</p>
  </>
}

export function Mosaic({ estat, juga }) {
  const veins = veinsGraella(estat.buit, estat.mida)
  return <>
    <p className="minijoc-estat" role="status">{estat.resolt ? 'Mosaic ordenat!' : `${estat.moviments} ${estat.moviments === 1 ? 'moviment' : 'moviments'}`}</p>
    <div className="mosaic__tauler" role="group" aria-label={`Mosaic ${estat.mida} × ${estat.mida}`} style={{ '--columnes': estat.mida }}>
      {estat.peces.map((peca, i) => peca ? <button key={peca} type="button" className="mosaic__peca" data-peca={peca}
        data-en-ordre={peca === i + 1 || undefined} disabled={estat.resolt || !veins.includes(i)}
        aria-label={`Peça ${peca}. ${nomCasella(i, estat.mida)}`} onClick={() => juga(i)}>{peca}</button>
        : <span key={0} className="mosaic__buit" aria-label={`Buit. ${nomCasella(i, estat.mida)}`}/>) }
    </div>
    {estat.resolt && <Boto onClick={() => juga('seguent')}>Mosaic següent</Boto>}
    <p className="ajuda minijoc-logica__ajuda">Ordena les peces de l’1 al {estat.mida ** 2 - 1}, amb el buit a baix a la dreta.</p>
  </>
}

export function ArtJocLogic({ joc }) {
  if (joc === 'caminsdecolors') return <span className="minijoc-art minijoc-art--caminsdecolors" aria-hidden="true">
    {parelles.slice(0, 3).map(parella => <span className="camins-mini__ruta" key={parella.nom} style={{ '--cami-color': parella.color }}>
      <Icona nom={parella.icona} mida={17}/><Icona nom={parella.icona} mida={17}/>
    </span>)}
  </span>
  const nums = joc === 'sudoku' ? [2, '', 5, '', 1, '', 3, '', 6] : [1, 2, '', 3]
  return <span className={'minijoc-art minijoc-art--' + joc} aria-hidden="true">
    <span className="logica-mini__graella" style={{ '--columnes': Math.sqrt(nums.length) }}>
      {nums.map((numero, i) => <span key={i}>{numero}</span>)}
    </span>
  </span>
}
