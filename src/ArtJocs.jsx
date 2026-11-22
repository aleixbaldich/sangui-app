import { Icona, Mascota } from './Art.jsx'

export function CotxeJoc() {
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

export function ParellesJoc() {
  return <span className="puzzle-art" aria-hidden="true">{['gota', 'cor', 'estrella', 'sang'].map((icon, i) => <span key={icon} style={{ transform: `rotate(${[-10, 8, -4, 10][i]}deg)` }}><Icona nom={icon} mida={37}/></span>)}</span>
}

export function LlibreJoc() {
  return <svg className="book-art" viewBox="0 0 190 135" aria-hidden="true"><path d="M21 19q35-14 74 5 39-19 74-5v95q-38-9-74 7-38-16-74-7Z" fill="#fff4d8" stroke="#755442" strokeWidth="3" strokeLinejoin="round"/><path d="M95 24v97" stroke="#a98964" strokeWidth="2"/><path d="M37 39h36m-36 11h27m46 34h37m-37 11h29" stroke="#bfa47e" strokeWidth="4" strokeLinecap="round"/><g transform="translate(110 29)"><Icona nom="gota" mida={38}/></g><g transform="translate(40 64)"><Icona nom="bosc" mida={39}/></g><path d="M79 25v35l9-6 9 6V25" fill="#dc6b63" stroke="#755442" strokeWidth="2"/></svg>
}

export function SaltJoc({ aigua = false }) {
  return <svg viewBox="0 0 170 140" className="game-art" aria-hidden="true">
    {aigua ? <>
      <ellipse cx="85" cy="103" rx="80" ry="27" fill="#9cd6d6"/>
      <path d="M11 105q27-12 53 0m38 9q28-10 53-2" fill="none" stroke="#d6f0e3" strokeWidth="3"/>
      <path d="M17 92a27 13 0 1 0 38-12l-12 11Z" fill="#7ea960" stroke="#5f8050" strokeWidth="2"/>
      <path d="M106 107a25 12 0 1 0 35-11l-11 10Z" fill="#93b66d" stroke="#5f8050" strokeWidth="2"/>
    </> : <>
      <path d="M14 112q-3-13 10-15 4-15 17-9 12-1 15 12 17 0 16 12Z" fill="#fff4d6" stroke="#849eac" strokeWidth="2"/>
      <path d="M103 61q-2-12 10-14 4-14 17-8 11 0 14 12 16 0 15 11Z" fill="#fff4d6" stroke="#849eac" strokeWidth="2"/>
      <path d="m126 11 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#f4ce75" stroke="#9b855b" strokeWidth="2"/>
    </>}
    <path d={aigua ? 'M49 73q29-52 61 13' : 'M53 73q25-54 55-33'} fill="none" stroke="#8b9a71" strokeWidth="2" strokeDasharray="4 5"/>
    <g transform={aigua ? 'translate(57 -3) scale(.32)' : 'translate(40 -10) scale(.32)'}><Mascota/></g>
  </svg>
}


