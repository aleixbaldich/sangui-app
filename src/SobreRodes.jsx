import { useEffect, useId, useRef, useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { AvisJoc, Boto, Capcalera, Resultat, Saldo } from './Interficie.jsx'
import { potJugar } from './cura.js'
import { XP_JOC } from './nivells.js'
import {
  alturaTerreny, avancaCursa, iniciaCursa, milloresVehicle, MILLORES_RODES, PREUS_RODES,
  TEMPS_RELLOTGE, TERRENYS, terrenyObert, VEHICLES,
} from './rodes.js'
import { PREMIS_JOC } from './estat.js'
import './rodes.css'

const dreta = ['ArrowRight', 'KeyD']
const esquerra = ['ArrowLeft', 'KeyA']
const PAS = 1 / 120
const DURADA_BOLCADA = 800

function Roda({ x, y = 10, r = 10, angle, estils = {} }) {
  const { pneum = '#27232d', vora = '#453849', llanta = '#c2cfd3', radis = '#625b6a' } = estils
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <circle r={r} fill={pneum} stroke={vora} strokeWidth="2.5"/>
    {r >= 12 && Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={-2.5} y={-r - 2} width="5" height="3" rx="1" fill={vora} transform={`rotate(${i * 45})`}/>
    ))}
    <circle r={r * 0.58} fill={llanta} stroke={radis} strokeWidth="1.6"/>
    <path d={`M${-r * 0.4} 0h${r * 0.8}M0${-r * 0.4}v${r * 0.8}`} stroke={radis} strokeWidth="1.5"/>
  </g>
}

export function Cotxe({ aspecte, girRodes = 0, tipus = 'classic' }) {
  if (tipus === 'motocross') {
    return <>
      <Roda x={-20} y={10} r={10} angle={girRodes}/>
      <Roda x={20} y={10} r={10} angle={girRodes}/>
      {/* Xassís i basculant */}
      <path d="M-20 10 L-6 -2 L20 10" fill="none" stroke="#5a5663" strokeWidth="3.2" strokeLinecap="round"/>
      <path d="M20 10 L9 -14" fill="none" stroke="#8a94a2" strokeWidth="3.4" strokeLinecap="round"/>
      <path d="M-10 2 L-21 2" fill="none" stroke="#abb4c2" strokeWidth="3" strokeLinecap="round"/>
      <rect x="-8" y="-2" width="12" height="10" rx="2" fill="#383640" stroke="#1f1e24" strokeWidth="1.5"/>
      {/* Xassís taronja de competició */}
      <path d="M-18 -5 L-4 -5 L3 -8 L11 -12 L7 -2 L-6 0 Z" fill="#f76e3b" stroke="#752a18" strokeWidth="2.2" strokeLinejoin="round"/>
      <path d="M10 -13 L17 -11" fill="none" stroke="#25242b" strokeWidth="3" strokeLinecap="round"/>
      {/* En Sangui pilotant la moto ben col·locat al seient */}
      <g transform="translate(-23 -34) scale(.14) rotate(10 16 22)">
        <Mascota aspecte={aspecte}/>
      </g>
    </>
  }

  if (tipus === 'monstertruck') {
    return <>
      <Roda x={-24} y={11} r={14} angle={girRodes} estils={{ pneum: '#221d24', vora: '#423340', llanta: '#ffd152', radis: '#997316' }}/>
      <Roda x={24} y={11} r={14} angle={girRodes} estils={{ pneum: '#221d24', vora: '#423340', llanta: '#ffd152', radis: '#997316' }}/>
      {/* Eixos i amortidors gegants */}
      <path d="M-24 11 L-24 -4 M24 11 L24 -4" stroke="#ffbb33" strokeWidth="3.5" strokeDasharray="3 3"/>
      <path d="M-30 -2 H30 V4 H-30 Z" fill="#393845" stroke="#1d1c24" strokeWidth="1.8"/>
      {/* Interior de la cabina */}
      <path d="M-20 -16 L-9 -32 H7 L14 -16 Z" fill="#2d1c3a"/>
      {/* En Sangui pilotant des del centre de la cabina */}
      <g transform="translate(-19 -46) scale(.15)">
        <Mascota aspecte={aspecte}/>
      </g>
      {/* Volant Monster Truck */}
      <path d="M6 -17 L10 -22 M8 -20 L11 -18" stroke="#ffd152" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Carrosseria morada del Monster Truck */}
      <path d="M-32 -4 L-32 -16 L-9 -16 L7 -16 L15 -14 L30 -12 L33 -4 Z" fill="#6c449c" stroke="#372054" strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Marc i vidre translúcid que permet veure en Sangui perfectament */}
      <path d="M-20 -16 L-9 -32 H7 L14 -16 Z" fill="#bde7f7" fillOpacity="0.4" stroke="#372054" strokeWidth="2.4" strokeLinejoin="round"/>
      <line x1="-3" y1="-32" x2="-5" y2="-16" stroke="#372054" strokeWidth="2"/>
      <path d="M-13 -20 L3 -29" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
      {/* Barra de sostre i fars auxiliars grocs */}
      <path d="M-11 -32 L-13 -36 H8 L6 -32" fill="none" stroke="#ffda66" strokeWidth="2.5"/>
      <circle cx="-8" cy="-37" r="2.8" fill="#fff7d1" stroke="#a67c1e" strokeWidth="1"/>
      <circle cx="3" cy="-37" r="2.8" fill="#fff7d1" stroke="#a67c1e" strokeWidth="1"/>
    </>
  }

  if (tipus === 'esportiu') {
    return <>
      <Roda x={-22} y={10} r={9} angle={girRodes} estils={{ pneum: '#1f1e24', vora: '#423d4c', llanta: '#f2be3f', radis: '#8a6410' }}/>
      <Roda x={22} y={10} r={9} angle={girRodes} estils={{ pneum: '#1f1e24', vora: '#423d4c', llanta: '#f2be3f', radis: '#8a6410' }}/>
      {/* Aleró posterior i suports estil F1 */}
      <path d="M-28 0 L-32 -16 M-23 0 L-27 -16" stroke="#25242b" strokeWidth="2.5"/>
      <path d="M-36 -16 H-18" stroke="#d92332" strokeWidth="4" strokeLinecap="round"/>
      <path d="M-36 -17 H-18" stroke="#5c101a" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      {/* Presa d'aire superior (airbox F1) darrere del cap */}
      <path d="M-15 -6 L-10 -25 L-4 -25 L-2 -6 Z" fill="#b31725" stroke="#5c101a" strokeWidth="2.2" strokeLinejoin="round"/>
      <ellipse cx="-7" cy="-20" rx="2.5" ry="3.5" fill="#1f1014"/>
      {/* En Sangui assegut a la cabina oberta d'un monoplaça */}
      <g transform="translate(-15 -35) scale(.145)">
        <Mascota aspecte={aspecte}/>
      </g>
      {/* Volant de competició */}
      <rect x="7" y="-12" width="3" height="6" rx="1.2" fill="#25242b" stroke="#ffd152" strokeWidth="1"/>
      {/* Carrosseria aerodinàmica vermella */}
      <path d="M-32 6 L-29 -2 L-13 -6 L8 -6 L28 4 L37 7 Z" fill="#d92332" stroke="#5c101a" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M-10 1 H11" stroke="#f6c23e" strokeWidth="2" strokeLinecap="round"/>
      {/* Paravents aerodinàmic petit i transparent */}
      <path d="M7 -6 L12 -14 L16 -6 Z" fill="#c3ebf7" fillOpacity="0.55" stroke="#5c101a" strokeWidth="1.8" strokeLinejoin="round"/>
      {/* Splitter davanter */}
      <path d="M30 7 H38" stroke="#25242b" strokeWidth="3" strokeLinecap="round"/>
    </>
  }

  // classic (4x4 Clàssic)
  return <>
    <Roda x={-23} y={10} r={10} angle={girRodes}/>
    <Roda x={23} y={10} r={10} angle={girRodes}/>
    {/* Fons interior del vehicle */}
    <path d="M-31 5h62v9h-62z" fill="#653e42"/>
    <path d="m-15 1 7-17h19L23 1" fill="#2a1e22" stroke="#643743" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* En Sangui al seient del conductor ben centrat a la finestra */}
    <g transform="translate(-16 -34) scale(.145)">
      <Mascota aspecte={aspecte}/>
    </g>
    {/* Volant */}
    <path d="M10 -4 L14 -10" stroke="#4a3b32" strokeWidth="2.4" strokeLinecap="round"/>
    {/* Carrosseria vermella 4x4 */}
    <path d="M-31 7v-5l8-7 13 2 7 3h26q9 0 11 5v7h-64Z" fill="#dc5056" stroke="#62343e" strokeWidth="2.7" strokeLinejoin="round"/>
    <path d="M-23 1h10m20 3h17" stroke="#ff9b8f" strokeWidth="2.6" strokeLinecap="round"/>
    <path d="M28 5h6v5h-6z" fill="#ffe3a1" stroke="#824549" strokeWidth="1.5"/>
    <path d="M-31 6h5v4h-5z" fill="#ff9e97"/>
    {/* Marc de la cabina i vidre davanter transparent */}
    <path d="m-15 1 7-17h19L23 1" fill="none" stroke="#643743" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M11 -16 L22 0 H12 L3 -16 Z" fill="#bce2ec" fillOpacity="0.35"/>
  </>
}

function TerrenyTargeta({ terreny, obert, record = 0 }) {
  const [cel, horitzo, lluny, marge, terra, vora] = terreny.colors
  return <div className="stage-card">
    <div className="stage-card__header">
      <h2 className="stage-card__titol">{terreny.nom.toUpperCase()}</h2>
      <span className="stage-card__subtitol">{terreny.detall}</span>
    </div>
    <div className="stage-card__visual">
      <svg className="stage-card__svg" viewBox="0 0 320 160" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-cel-${terreny.id}`} x2="0" y2="1">
            <stop stopColor={cel}/>
            <stop offset="1" stopColor={horitzo}/>
          </linearGradient>
          <linearGradient id={`grad-terra-${terreny.id}`} x2="0" y2="1">
            <stop stopColor={terra}/>
            <stop offset="1" stopColor={vora}/>
          </linearGradient>
        </defs>
        <rect width="320" height="160" fill={`url(#grad-cel-${terreny.id})`}/>
        <circle cx="270" cy="36" r="16" fill="#fffbe0" opacity=".85"/>
        <path d="M20 40q10-8 20 0t20 0q10-10 20 0h-60Z" fill="#ffffff" opacity=".7"/>
        <path d="M180 50q12-10 24 0t24 0q12-10 24 0h-72Z" fill="#ffffff" opacity=".6"/>
        <path d="M0 90 Q 70 65 150 92 T 320 85 L 320 160 H 0 Z" fill={lluny} opacity=".8"/>
        <path d="M0 115 Q 80 95 160 118 T 320 110 L 320 160 H 0 Z" fill={`url(#grad-terra-${terreny.id})`}/>
        <path d="M0 115 Q 80 95 160 118 T 320 110" fill="none" stroke={marge} strokeWidth="6"/>
        <path d="M0 118 Q 80 98 160 121 T 320 113" fill="none" stroke={vora} strokeWidth="3"/>
        {/* Arbres decoratius */}
        <path d="M45 105 l-7 14 h14 z M45 98 l-5 10 h10 z" fill="#3a6946"/>
        <path d="M110 108 l-9 16 h18 z M110 100 l-6 11 h12 z" fill="#3a6946"/>
        <path d="M260 102 l-8 15 h16 z" fill="#3a6946"/>
        {/* Línia de meta */}
        <g transform="translate(290 85)">
          <path d="M0 0 v28" stroke="#333" strokeWidth="2.5"/>
          <path d="M0 0 h18 v12 H0 Z" fill="#d9383a" stroke="#871b1d" strokeWidth="1.2"/>
        </g>
      </svg>
      {/* Gift badge superior */}
      <div className="stage-badge-gift">
        <span className="stage-badge-gift__icon">🎁</span>
        <span>+10 gotes</span>
      </div>
      {/* Overlay inferior amb Rècord i Distància objectiu */}
      <div className="stage-card__stats-overlay">
        <div className="stage-stat stage-stat--record">
          <span className="stage-stat__icon" aria-hidden="true">👑</span>
          <div>
            <small>RÈCORD</small>
            <strong>{record}m</strong>
          </div>
        </div>
        <div className="stage-stat stage-stat--flag">
          <span className="stage-stat__icon" aria-hidden="true">🚩</span>
          <div>
            <small>LONGITUD</small>
            <strong>{terreny.longitud}m</strong>
          </div>
        </div>
      </div>
      {!obert && <div className="stage-card__bloquejat">
        <Icona nom="pany" mida={38}/>
        <strong>Bloquejat</strong>
        <small>Supera el circuit anterior</small>
      </div>}
    </div>
  </div>
}

function Paisatge({ cursa, aspecte }) {
  const id = useId()
  const { terreny, x, y, angle, peces, recollides, vehicle } = cursa
  const [cel, horitzo, lluny, marge, terra, vora] = terreny.colors
  const camera = Math.max(0, Math.min(x - 105, terreny.longitud - 329))
  const centre = alturaTerreny(terreny, camera + 145)
  const vertical = (altura) => 181 + centre - altura
  const cami = Array.from({ length: 51 }, (_, i) => {
    const px = i * 8 - 5
    return (i ? 'L' : 'M') + px + ' ' + vertical(alturaTerreny(terreny, camera + px)).toFixed(2)
  }).join(' ')
  const turons = Array.from({ length: 23 }, (_, i) => {
    const px = i * 18
    const fons = 120 + 14 * Math.sin((px + camera * .28) / 64) + 8 * Math.sin((px + camera * .28) / 29)
    return (i ? 'L' : 'M') + px + ' ' + fons.toFixed(1)
  }).join(' ')
  const meta = terreny.longitud - camera

  return <svg className="rodes-paisatge" viewBox="0 0 390 248" role="img" aria-label={'Circuit de ' + terreny.nom.toLowerCase()}>
    <defs>
      <linearGradient id={id + 'cel'} x2="0" y2="1"><stop stopColor={cel}/><stop offset="1" stopColor={horitzo}/></linearGradient>
      <linearGradient id={id + 'terra'} x2="0" y2="1"><stop stopColor={terra}/><stop offset="1" stopColor={vora}/></linearGradient>
      <pattern id={id + 'meta'} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#fff3db"/><path d="M0 0h4v4H0zm4 4h4v4H4z" fill="#4b3544"/>
      </pattern>
    </defs>
    <rect width="390" height="248" fill={`url(#${id}cel)`}/>
    <circle cx="302" cy="40" r="19" fill="#fff5b5" opacity=".85"/>
    <g fill="#fff9e9" opacity=".71">
      <path transform={`translate(${-(camera * .10 % 50)} 0)`} d="M29 59q1-8 9-8 4-12 16-8 7 0 10 8 8 1 10 8z"/>
      <path d="M166 41q4-8 11-7 3-9 13-7 7 0 9 7 9 0 12 7z"/>
    </g>
    <path d={turons + 'L396 248H0Z'} fill={lluny}/>
    <path d={cami + 'L395 260H-5Z'} fill={`url(#${id}terra)`}/>
    <path d={cami} fill="none" stroke={vora} strokeWidth="9"/>
    <path d={cami} fill="none" stroke={marge} strokeWidth="5"/>
    {meta < 412 && <g transform={`translate(${meta} ${vertical(alturaTerreny(terreny, terreny.longitud))})`}>
      <path d="M0 2v-58" stroke="#65484c" strokeWidth="3"/>
      <path d="M2-54h34v23H2z" fill={`url(#${id}meta)`} stroke="#65484c" strokeWidth="1.5"/>
    </g>}
    {peces.map(peca => {
      if (recollides.has(peca.id) || peca.x < camera - 12 || peca.x > camera + 402) return null
      const rellotge = peca.tipus === 'rellotge'
      return <g key={peca.id} transform={`translate(${peca.x - camera} ${vertical(peca.y)})`} stroke={rellotge ? '#336e87' : '#96283e'} strokeWidth="1.8">
        {rellotge ? <>
          <circle r="9" fill="#d1f3ff"/>
          <path d="M0-5v5l4 2M-3-11h6" fill="none" strokeLinecap="round"/>
        </> : <>
          <path d="M2-10C-2-7-8-2-8 3a8 8 0 0 0 16 0c0-5-7-8-6-13Z" fill="#ef6373"/>
          <path d="m-4-1 3-4" stroke="#ffcac4" strokeLinecap="round"/>
        </>}
      </g>
    })}
    <g transform={`translate(${x - camera} ${vertical(y)}) rotate(${-angle * 180 / Math.PI})`}>
      <Cotxe aspecte={aspecte} girRodes={x * 5.8} tipus={vehicle?.id ?? 'classic'}/>
    </g>
  </svg>
}

function GaratgeHillClimb({ partida, terreny, triaTerreny, millora, canviaVehicle, compraVehicle, comenca, descansa }) {
  const [pestanya, posaPestanya] = useState('stage')
  const { superats, vehicle: vehicleActualId = 'classic', vehiclesDesbloquejats = ['classic'], recordsDistancia = {} } = partida.garatge
  const indexTerreny = TERRENYS.findIndex(t => t.id === terreny.id)
  const obert = terrenyObert(superats, terreny.id)
  const vehicleActual = VEHICLES.find(v => v.id === vehicleActualId) ?? VEHICLES[0]
  const [indexVehicle, posaIndexVehicle] = useState(() => VEHICLES.findIndex(v => v.id === vehicleActualId))
  const vehicleVist = VEHICLES[indexVehicle] ?? VEHICLES[0]
  const teVehicleVist = vehiclesDesbloquejats.includes(vehicleVist.id)
  const equipatVist = vehicleActualId === vehicleVist.id
  const recordStage = recordsDistancia[terreny.id] ?? (superats.includes(terreny.id) ? terreny.longitud : 0)
  const milloresActives = milloresVehicle(partida.garatge, vehicleActual.id)

  function seguentTerreny(delta) {
    const nou = (indexTerreny + delta + TERRENYS.length) % TERRENYS.length
    triaTerreny(TERRENYS[nou].id)
  }

  function seguentVehicle(delta) {
    posaIndexVehicle((indexVehicle + delta + VEHICLES.length) % VEHICLES.length)
  }

  return <section className="hillclimb-hub">
    {/* Capçalera superior d'estat */}
    <div className="hillclimb-topbar">
      <h1 className="hillclimb-titol">
        {pestanya === 'stage' ? terreny.nom.toUpperCase() : pestanya === 'vehicle' ? vehicleVist.nom.toUpperCase() : 'MILLORES'}
      </h1>
      <Saldo gotes={partida.gotes}/>
    </div>

    {/* Panell central segons pestanya activa */}
    <div className="hillclimb-screen">
      {pestanya === 'stage' && (
        <div className="hillclimb-stage-view">
          <div className="hillclimb-carousel">
            <button type="button" className="hillclimb-nav-btn" onClick={() => seguentTerreny(-1)} aria-label="Circuit anterior">‹</button>
            <TerrenyTargeta terreny={terreny} obert={obert} record={recordStage}/>
            <button type="button" className="hillclimb-nav-btn" onClick={() => seguentTerreny(1)} aria-label="Circuit següent">›</button>
          </div>
          {/* Indicadors de circuits */}
          <div className="hillclimb-dots">
            {TERRENYS.map((t, idx) => (
              <button key={t.id} type="button"
                className={`hillclimb-dot ${idx === indexTerreny ? 'hillclimb-dot--actiu' : ''}`}
                onClick={() => triaTerreny(t.id)} aria-label={t.nom}/>
            ))}
          </div>
        </div>
      )}

      {pestanya === 'vehicle' && (
        <div className="hillclimb-vehicle-view">
          <div className="hillclimb-carousel">
            <button type="button" className="hillclimb-nav-btn" onClick={() => seguentVehicle(-1)} aria-label="Vehicle anterior">‹</button>
            <div className="vehicle-card">
              <div className="vehicle-card__preview">
                <svg viewBox="-45 -48 90 70" width="160" height="124" aria-hidden="true">
                  <Cotxe aspecte={partida.aspecte} girRodes={0} tipus={vehicleVist.id}/>
                </svg>
              </div>
              <h3 className="vehicle-card__nom">{vehicleVist.nom}</h3>
              <p className="vehicle-card__desc">{vehicleVist.descripcio}</p>
              {/* Barres d'estadístiques */}
              <div className="vehicle-stats">
                {Object.entries(vehicleVist.stats).map(([clau, val]) => (
                  <div key={clau} className="vehicle-stat-row">
                    <span>{clau.toUpperCase()}</span>
                    <div className="stat-bars">
                      {[1, 2, 3, 4, 5].map(step => (
                        <span key={step} className={`stat-pip ${step <= val ? 'stat-pip--on' : ''}`}/>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {/* Botó d'equipament o compra */}
              <div className="vehicle-card__boto">
                {equipatVist ? (
                  <Boto tipus="clar" disabled>EQUIPAT</Boto>
                ) : teVehicleVist ? (
                  <Boto tipus="or" onClick={() => canviaVehicle(vehicleVist.id)}>SELECCIONAR</Boto>
                ) : (
                  <Boto tipus="verd" disabled={partida.gotes < vehicleVist.preu}
                    onClick={() => compraVehicle(vehicleVist.id)}>
                    COMPRAR · <Icona nom="gota" mida={15}/>{vehicleVist.preu}
                  </Boto>
                )}
              </div>
            </div>
            <button type="button" className="hillclimb-nav-btn" onClick={() => seguentVehicle(1)} aria-label="Vehicle següent">›</button>
          </div>
        </div>
      )}

      {pestanya === 'tune' && (
        <div className="hillclimb-tune-view">
          <div className="tune-preview-header">
            <svg viewBox="-40 -40 80 60" width="84" height="60" aria-hidden="true">
              <Cotxe aspecte={partida.aspecte} girRodes={0} tipus={vehicleActual.id}/>
            </svg>
            <div>
              <strong>{vehicleActual.nom}</strong>
              <small>Millora per a aquest vehicle</small>
            </div>
          </div>
          <div className="tune-modules">
            {MILLORES_RODES.map(opcio => {
              const nivell = milloresActives[opcio.id] ?? 0
              const maxNivell = PREUS_RODES.length
              const preu = PREUS_RODES[nivell]
              const max = nivell >= maxNivell
              return <div key={opcio.id} className="tune-module">
                <div className="tune-module__info">
                  <div className="tune-module__nom">
                    <Icona nom={opcio.icona} mida={20}/>
                    <strong>{opcio.nom}</strong>
                  </div>
                  <div className="tune-pips">
                    {Array.from({ length: maxNivell }, (_, i) => (
                      <span key={i} className={`tune-pip ${i < nivell ? 'tune-pip--on' : ''}`}/>
                    ))}
                  </div>
                </div>
                <Boto
                  tipus={max ? 'clar' : 'or'}
                  disabled={max || !preu || preu > partida.gotes}
                  onClick={() => millora(opcio.id, vehicleActual.id)}
                  className="tune-module__btn"
                >
                  {max ? 'MÀX' : <><Icona nom="gota" mida={15}/>{preu}</>}
                </Boto>
              </div>
            })}
          </div>
        </div>
      )}
    </div>

    {/* Avis d'energia abans del botó d'inici */}
    <AvisJoc partida={partida} joc="cursa" descansa={descansa}/>

    {/* Botó principal de START / COMENÇAR */}
    <button
      type="button"
      className="hillclimb-start-btn"
      disabled={!obert || !potJugar(partida, 'cursa')}
      onClick={comenca}
    >
      <span className="hillclimb-start-btn__text">COMENÇAR LA CURSA</span>
      <span className="hillclimb-start-btn__cost">⚡ 10</span>
    </button>

    {/* Barra inferior d'estil Hill Climb Racing: STAGE, VEHICLE, TUNE */}
    <nav className="hillclimb-tabs" aria-label="Menú Hill Climb Racing">
      <button
        type="button"
        className={`hillclimb-tab ${pestanya === 'stage' ? 'hillclimb-tab--active' : ''}`}
        onClick={() => posaPestanya('stage')}
      >
        <span className="hillclimb-tab__icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path d="M4 14 Q 8 10 12 13 T 20 12 v6 H 4 Z" opacity=".7"/>
          </svg>
        </span>
        <span className="hillclimb-tab__label">STAGE</span>
      </button>

      <button
        type="button"
        className={`hillclimb-tab ${pestanya === 'vehicle' ? 'hillclimb-tab--active' : ''}`}
        onClick={() => posaPestanya('vehicle')}
      >
        <span className="hillclimb-tab__icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M3 13 L6 7 H 18 L21 13 v5 H 3 Z" fill="none" stroke="currentColor" strokeWidth="1.8"/>
            <circle cx="7" cy="17" r="3"/>
            <circle cx="17" cy="17" r="3"/>
          </svg>
        </span>
        <span className="hillclimb-tab__label">VEHICLE</span>
      </button>

      <button
        type="button"
        className={`hillclimb-tab ${pestanya === 'tune' ? 'hillclimb-tab--active' : ''}`}
        onClick={() => posaPestanya('tune')}
      >
        <span className="hillclimb-tab__icon">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M19 8a5 5 0 0 0-4.5-4.9l-2 2a3 3 0 0 1 1.4 1.4l-7.7 7.7a2 2 0 1 0 2.8 2.8l7.7-7.7a3 3 0 0 1 1.4 1.4l2-2A5 5 0 0 0 19 8Z"/>
          </svg>
        </span>
        <span className="hillclimb-tab__label">TUNE</span>
      </button>
    </nav>
  </section>
}

export function SobreRodes({ partida, accio, iniciaJoc, descansa, enrere }) {
  const [fase, posaFase] = useState('garatge')
  const [tria, posaTria] = useState(TERRENYS[0].id)
  const [fotograma, dibuixa] = useState(null)
  const [direccio, posaDireccio] = useState(0)
  const [trucActiu, posaTrucActiu] = useState(null)
  const idTrucVist = useRef(null)
  const temporitzadorTruc = useRef(null)
  const cursa = useRef(null)
  const pressions = useRef(new Map())
  const terreny = TERRENYS.find(t => t.id === tria) ?? TERRENYS[0]
  const vehicleActual = partida.garatge.vehicle ?? 'classic'

  function inicia(id = tria) {
    const circuit = TERRENYS.find(t => t.id === id)
    if (!circuit || !terrenyObert(partida.garatge.superats, id)) return
    const intent = globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random()
    if (!iniciaJoc('cursa', intent)) return
    pressions.current.clear()
    posaDireccio(0)
    posaTria(id)
    idTrucVist.current = null
    clearTimeout(temporitzadorTruc.current)
    posaTrucActiu(null)
    const milloresVeh = milloresVehicle(partida.garatge, vehicleActual)
    cursa.current = iniciaCursa(circuit, milloresVeh, intent, vehicleActual)
    dibuixa({ ...cursa.current })
    posaFase('cursa')
  }

  function controla(clau, sentit) {
    if (sentit) pressions.current.set(clau, sentit)
    else pressions.current.delete(clau)
    posaDireccio(Math.sign([...pressions.current.values()].reduce((suma, n) => suma + n, 0)))
  }

  function toca(event, costat) {
    if (event.button !== 0 || cursa.current?.resultat) return
    if (costat) event.stopPropagation()
    const marc = event.currentTarget.getBoundingClientRect()
    const sentit = costat || (event.clientX - marc.left < marc.width / 2 ? -1 : 1)
    event.currentTarget.setPointerCapture(event.pointerId)
    controla(event.pointerId, sentit)
  }

  const deixa = event => controla(event.pointerId, 0)
  const controlsTactils = {
    onPointerUp: deixa, onPointerCancel: deixa, onLostPointerCapture: deixa,
  }

  function pedalTeclat(event, sentit) {
    if (event.code !== 'Space' && event.code !== 'Enter') return
    event.preventDefault()
    controla(event.code, event.type === 'keydown' ? sentit : 0)
  }

  useEffect(() => {
    if (fase !== 'cursa') return
    let raf, abans, iniciBolcada, pendent = 0
    const mapa = pressions.current

    function teclat(event) {
      const sentit = dreta.includes(event.code) ? 1 : esquerra.includes(event.code) ? -1 : 0
      if (!sentit) return
      event.preventDefault()
      if (cursa.current.resultat) return
      controla(event.code, event.type === 'keydown' ? sentit : 0)
    }

    function perdFocus() {
      mapa.clear()
      posaDireccio(0)
    }

    function actualitza(ara) {
      const estat = cursa.current
      if (abans !== undefined) pendent += Math.min(.05, (ara - abans) / 1000)
      abans = ara
      const control = Math.sign([...mapa.values()].reduce((suma, n) => suma + n, 0))
      while (pendent >= PAS && !estat.resultat) {
        avancaCursa(estat, control, PAS)
        pendent -= PAS
      }

      if (estat.ultimTruc && estat.ultimTruc.id !== idTrucVist.current) {
        idTrucVist.current = estat.ultimTruc.id
        posaTrucActiu(estat.ultimTruc)
        clearTimeout(temporitzadorTruc.current)
        temporitzadorTruc.current = setTimeout(() => {
          posaTrucActiu(null)
        }, 1600)
      }

      if (!estat.resultat) {
        dibuixa({ ...estat })
        raf = requestAnimationFrame(actualitza)
        return
      }

      if (iniciBolcada === undefined) {
        mapa.clear()
        posaDireccio(0)
        accio({
          tipus: 'resultatRodes',
          id: estat.id,
          terreny: estat.terreny.id,
          meta: estat.resultat === 'meta',
          gotes: estat.gotes,
          bonusTrucs: estat.trucsGotes ?? 0,
          distancia: Math.floor(estat.distanciaMax ?? estat.x),
        })
      }

      if (estat.resultat === 'bolcada') {
        iniciBolcada ??= ara
        const fraccio = Math.min(1, (ara - iniciBolcada) / DURADA_BOLCADA)
        const progrés = 1 - (1 - fraccio) ** 2
        const sostre = alturaTerreny(estat.terreny, estat.x) + 16
        const angleFinal = Math.sign(estat.angle || estat.gir || 1) * Math.PI
        dibuixa({
          ...estat,
          y: estat.y + (sostre - estat.y) * progrés,
          angle: estat.angle + (angleFinal - estat.angle) * progrés,
        })
        if (fraccio < 1) {
          raf = requestAnimationFrame(actualitza)
          return
        }
      } else {
        dibuixa({ ...estat })
      }
      posaFase('resultat')
    }

    window.addEventListener('keydown', teclat)
    window.addEventListener('keyup', teclat)
    window.addEventListener('blur', perdFocus)
    raf = requestAnimationFrame(actualitza)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(temporitzadorTruc.current)
      window.removeEventListener('keydown', teclat)
      window.removeEventListener('keyup', teclat)
      window.removeEventListener('blur', perdFocus)
      mapa.clear()
    }
  }, [fase, accio])

  let contingut
  if (fase === 'garatge') {
    contingut = <GaratgeHillClimb
      partida={partida}
      terreny={terreny}
      triaTerreny={posaTria}
      millora={(id, vId = vehicleActual) => accio({ tipus: 'milloraRodes', id, vehicle: vId })}
      canviaVehicle={id => accio({ tipus: 'canviaVehicleRodes', id })}
      compraVehicle={id => accio({ tipus: 'compraVehicleRodes', id })}
      comenca={() => inicia()}
      descansa={descansa}
    />
  } else if (fase === 'resultat') {
    const meta = fotograma.resultat === 'meta'
    const seguent = TERRENYS[TERRENYS.indexOf(terreny) + 1]
    const text = meta
      ? 'Has arribat a la meta de ' + terreny.nom.toLowerCase() + '! ' + (seguent ? 'Ja pots córrer a ' + seguent.nom.toLowerCase() + '.' : 'Has superat tots els terrenys!')
      : fotograma.resultat === 'temps'
        ? 'S’ha acabat el temps. Agafa els rellotges del circuit per allargar la cursa.'
        : undefined
    const totalGotes = fotograma.gotes + (fotograma.trucsGotes ?? 0) + (meta ? PREMIS_JOC.cursa : 0)
    contingut = <Resultat
      titol={meta ? 'Has arribat a la meta!' : 'Fi de la cursa'}
      text={text}
      premi={totalGotes}
      aspecte={partida.aspecte}
      encert={meta}
      experiencia={meta ? XP_JOC.cursa : 0}
      assoliment={meta ? 'He arribat a la meta del circuit de ' + terreny.nom.toLowerCase() + ' a Sangui sobre rodes!' : undefined}
    >
      <div className="resultat-detalls">
        <span>Distància recorreguda: <strong>{Math.floor(fotograma.distanciaMax ?? fotograma.x)}m / {terreny.longitud}m</strong></span>
        {fotograma.trucsGotes > 0 && (
          <span className="bonus-voltes">
            <Icona nom="gota" mida={16}/> Bonus per voltes a l’aire: <strong>+{fotograma.trucsGotes} gotes</strong>
          </span>
        )}
      </div>
      <AvisJoc partida={partida} joc="cursa" descansa={descansa}/>
      {meta && seguent
        ? <Boto disabled={!potJugar(partida, 'cursa')} onClick={() => inicia(seguent.id)}>Següent terreny · {seguent.nom}</Boto>
        : <Boto disabled={!potJugar(partida, 'cursa')} onClick={() => inicia()}>Torna a provar</Boto>}
      <Boto tipus="clar" onClick={() => posaFase('garatge')}>Torna al garatge</Boto>
    </Resultat>
  } else {
    const temps = Math.ceil(fotograma.temps)
    const metres = Math.floor(fotograma.x)
    const distancia = Math.floor(Math.min(fotograma.x / terreny.longitud * 100, 100))
    const bolcat = fotograma.resultat === 'bolcada'
    const aTerra = fotograma.aTerra
    const totalGotesPartida = fotograma.gotes + (fotograma.trucsGotes ?? 0)

    contingut = <section className="rodes-cursa" onPointerDown={event => toca(event, 0)} {...controlsTactils}>
      <div className="rodes-hud">
        <span className={temps < 6 ? 'rodes-hud__urgent' : ''}><Icona nom="rellotge" mida={19}/><strong aria-label={'Temps restant: ' + temps + ' segons'}>{temps} s</strong></span>
        <span><Icona nom="gota" mida={20}/><strong>{totalGotesPartida}</strong></span>
        <span>🚩 {metres}m / {terreny.longitud}m</span>
      </div>
      <progress aria-label="Distància fins a la meta" value={distancia} max={100}/>
      <div className="rodes-escena">
        <Paisatge cursa={fotograma} aspecte={partida.aspecte}/>
        {trucActiu && (
          <div className="flip-toast" role="status">
            <Icona nom="gota" mida={18}/>
            <span>{trucActiu.nom}! +{trucActiu.bonus} gotes</span>
          </div>
        )}
      </div>

      {/* Pedals Hill Climb Racing */}
      <div className="pedals" aria-label="Controls de conducció">
        <button
          type="button"
          className={`pedal pedal--brake ${direccio < 0 ? 'pedal--premut' : ''}`}
          disabled={bolcat}
          onPointerDown={event => toca(event, -1)}
          onKeyDown={event => pedalTeclat(event, -1)}
          onKeyUp={event => pedalTeclat(event, -1)}
        >
          <span className="pedal__nom">BRAKE</span>
          <span className="pedal__air-label">{aTerra ? 'Frena / Enrere' : 'Volta enrere ↺'}</span>
        </button>

        <button
          type="button"
          className={`pedal pedal--gas ${direccio > 0 ? 'pedal--premut' : ''}`}
          disabled={bolcat}
          onPointerDown={event => toca(event, 1)}
          onKeyDown={event => pedalTeclat(event, 1)}
          onKeyUp={event => pedalTeclat(event, 1)}
        >
          <span className="pedal__nom">GAS</span>
          <span className="pedal__air-label">{aTerra ? 'Accelera' : 'Volta endavant ↻'}</span>
        </button>
      </div>

      <p className="rodes-ajuda">
        {bolcat
          ? 'El vehicle ha bolcat!'
          : aTerra
            ? 'Fre per frenar/recular · Gas per accelerar'
            : 'A l’aire: Fre = volta enrere ↺ · Gas = volta endavant ↻'}
      </p>
    </section>
  }

  return <>
    <Capcalera titol="Sangui sobre rodes" enrere={enrere}/>
    {contingut}
  </>
}
