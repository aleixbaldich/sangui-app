import { useEffect, useRef, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { Boto, Saldo } from './Interficie.jsx'
import { DURADA_CONSUM, PROVISIONS } from './cura.js'

export function Rebost({ partida, compra, dona, jocs, saldo = true }) {
  const [missatge, posaMissatge] = useState('')
  return <div className="rebost">
    {saldo && <Saldo gotes={partida.gotes}/>}
    <div className="rebost__productes">
      {PROVISIONS.map(p => {
        const suficient = partida.gotes >= p.preu
        const quantitat = partida.rebost[p.id] ?? 0
        return <article className="provisio" key={p.id}>
          <Icona nom={p.icona} mida={86}/>
          <div className="provisio__nom"><h3>{p.nom}</h3>
            <small><Icona nom={p.nivell === 'menjar' ? 'menjar' : p.nivell} mida={15}/>+{p.quantitat}%<span aria-label={quantitat + ' unitats al rebost'}>×{quantitat}</span></small>
          </div>
          <div className="provisio__accions">
            <Boto className="compra-provisio" disabled={!suficient || quantitat >= 99} aria-label={'Comprar ' + p.nom + ' per ' + p.preu + ' gotes' + (!suficient ? '. Saldo insuficient' : quantitat >= 99 ? '. Rebost ple' : '')}
              onClick={() => { compra(p.id); posaMissatge('Compra feta: ' + p.nom + '.') }}><span className="compra-provisio__mes" aria-hidden="true">+</span><Saldo gotes={p.preu} compacte/></Boto>
            {dona && <Boto tipus="clar" disabled={!quantitat || partida.cura.dormint || partida[p.nivell] >= 99.5}
              aria-label={'Donar ' + p.nom + ' a en Sangui'} onClick={() => { dona(p.id); posaMissatge(p.nivell === 'energia' ? 'Energia recuperada!' : 'Bon profit, Sangui!') }}>Donar</Boto>}
          </div>
        </article>
      })}
    </div>
    {missatge && <p className="rebost__missatge" role="status">{missatge}</p>}
    {partida.gotes < 3 && <Boto tipus="clar" icona="jocs" onClick={jocs}>Jugar per guanyar gotes</Boto>}
  </div>
}

export function NinoInteractiu({ aspecte, estat, acaricia, parlant, consum }) {
  const [gest, posaGest] = useState(0)
  const moviment = useRef(null)
  const animacio = useRef(null)
  const ultim = useRef(0)
  const comptador = useRef(0)
  const dormint = estat === 'dormint'
  useEffect(() => () => clearTimeout(animacio.current), [])

  function reacciona() {
    if (dormint || consum) return
    posaGest(++comptador.current)
    acaricia()
    clearTimeout(animacio.current)
    animacio.current = setTimeout(() => posaGest(0), 950)
  }

  return <button type="button" className={'nino-interactiu' + (parlant ? ' nino-interactiu--parlant' : '') + (consum ? ' nino-interactiu--consumint' : '')}
    style={{ '--durada-consum': DURADA_CONSUM + 'ms' }}
    disabled={dormint || Boolean(consum)} aria-label={dormint ? 'En Sangui està dormint' : consum ? 'En Sangui està ' + (consum.id === 'aigua' || consum.beguda ? 'bevent' : 'menjant') : 'Acariciar en Sangui'}
    onPointerDown={event => {
      if (event.button !== 0 || !event.isPrimary) return
      moviment.current = { id: event.pointerId, x: event.clientX, y: event.clientY, acariciat: false }
      event.currentTarget.setPointerCapture(event.pointerId)
    }}
    onPointerMove={event => {
      const gest = moviment.current
      if (!gest || gest.id !== event.pointerId || !event.buttons) return
      if (Math.hypot(event.clientX - gest.x, event.clientY - gest.y) < 12 || performance.now() - ultim.current < 180) return
      gest.x = event.clientX; gest.y = event.clientY; gest.acariciat = true
      ultim.current = performance.now()
      reacciona()
    }}
    onPointerCancel={() => { moviment.current = null }}
    onClick={event => {
      if (event.detail === 0 || !moviment.current?.acariciat) reacciona()
      moviment.current = null
    }}>
    <span key={gest} className={'nino-interactiu__cos' + (gest && !dormint ? ' nino-interactiu__cos--content' : '')}>
      <Mascota aspecte={aspecte} estat={estat} consum={consum}/>
      {gest > 0 && !dormint && <span className="caricies" aria-hidden="true">{[0, 1, 2].map(i => <Icona key={i} nom="cor" mida={21 + i * 3} className={'caricies__cor caricies__cor--' + i}/>)}</span>}
    </span>
  </button>
}
