import { useId } from 'react'
import { PECES } from './contingut.js'

const simbols = {
  energetica: <><rect x="6" y="3" width="12" height="19" rx="3" fill="#ac96cc"/><path d="M7 4h10M8 2h8m-2 4-6 8h4l-1 5 6-8h-4Z" fill="#ffe9a5"/><path d="M8 7v4" stroke="#eaddf7" strokeWidth="2"/></>,
  menjar: <><path d="M12 7c-7-5-13 2-9 10 3 7 6 5 9 4 3 1 6 3 9-4 4-8-2-15-9-10Z" fill="#f47d75"/><path d="M12 8V3m0 2q3-5 7-3-1 5-7 3" fill="#8cc180"/><path d="M6 12v3" stroke="#ffe1bc" strokeWidth="2.5"/></>,
  ampolla: <><path d="M9 2h6v4H9z" fill="#90c4dd"/><path d="M9 6 6 10v10q0 2 2 2h8q2 0 2-2V10l-3-4Z" fill="#bce7f3"/><path d="M7 14h10v5H7Z" fill="#72bee2"/><path d="M10 10v3" stroke="#fff8eb" strokeWidth="2"/></>,
  entrepa: <><path d="M3 10 19 4q3 0 3 3v4L6 17l-4-4Z" fill="#f2c17d"/><path d="m2 13 4 4 16-6v4L6 21l-4-4Z" fill="#f0a45f"/><path d="m3 13 4 2 14-5v3L6 18l-3-2Z" fill="#91c17a"/><path d="m7 8 3 3m3-5 3 3" stroke="#fff1bf" strokeWidth="2"/></>,
  microfon: <><rect x="8" y="2" width="8" height="13" rx="4" fill="#ec9bc1"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-4 0h8"/><path d="M11 5v5" stroke="#ffe8ed" strokeWidth="2"/></>,
  objectius: <><circle cx="11" cy="13" r="9" fill="#f6c9a0"/><circle cx="11" cy="13" r="5" fill="#f18b87"/><circle cx="11" cy="13" r="1.5" fill="#fff1c2"/><path d="m11 13 9-9m-4 0h4v4" strokeWidth="2"/></>,
  so: <><path d="M3 9h4l5-5v16l-5-5H3Z" fill="#ffe5bd"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/></>,
  silenci: <><path d="M3 9h4l5-5v16l-5-5H3Z" fill="#ffe5bd"/><path d="m16 9 5 6m0-6-5 6"/></>,
  aigua: <><path d="M12 2c0 4 7 8 7 13a7 7 0 0 1-14 0c0-5 5-9 7-13Z" fill="#64c5ef"/><path d="M8 15c0 2 1 3 3 4" stroke="#e0f8ff"/></>,
  energia: <path d="m14 2-9 12h6l-1 8 9-12h-6Z" fill="#ffd363"/>,
  sang: <><path d="M9 2h6v4H9z" fill="#ffded3"/><rect x="5" y="6" width="14" height="15" rx="3" fill="#fff1e4"/><path d="M6 13q5 2 12 0v5q0 2-2 2H8q-2 0-2-2Z" fill="#e75157" stroke="none"/><path d="M12 21v2"/></>,
  gota: <><path d="M14 2C9 4 4 10 4 15a8 8 0 0 0 16 0c0-5-7-8-6-13Z" fill="#ed5b69"/><path d="M7 13q1-4 4-6" stroke="#ffd7d1" strokeWidth="2.2"/></>,
  compartir: <><circle cx="18" cy="5" r="3" fill="#ffc888"/><circle cx="6" cy="12" r="3" fill="#ffb5b5"/><circle cx="18" cy="19" r="3" fill="#b9dcaf"/><path d="m9 10 6-3m-6 7 6 3"/></>,
  copia: <><rect x="8" y="7" width="12" height="15" rx="2" fill="#ffefd7"/><path d="M15 7V3H4v15h4" fill="none"/></>,
  armari: <><path d="m4 4 9-2 7 3v17H4z" fill="#ba784d"/><path d="M4 5h12v16H4z" fill="#e9a86b"/><path d="M10 5v16M7 12h1m4 0h1m3-7 4-1"/></>,
  botiga: <><path d="M4 10h16v11H4z" fill="#f7c392"/><path d="M7 13h5v5H7zm8 0h3v8h-3z" fill="#9dd7ee"/><path d="m2 9 3-6h14l3 6v3q-3 2-5 0-2 2-5 0-3 2-5 0-2 2-5 0z" fill="#ec5c5d"/><path d="m8 4-1 7m5-7v7m4-7 1 7" stroke="#fff5e3"/></>,
  jocs: <><path d="M12 3h9v7h-5l-3 2V9h-1Z" fill="#ec5c65"/><path d="M7 10h10c3 0 4 2 5 7s-3 6-5 3l-1-2H8l-1 2c-2 3-6 2-5-3s2-7 5-7Z" fill="#8799b0"/><path d="M7 13v5m-2-2.5h4m7-1h.1m2 2h.1M16 5h2m-1 2h.1" stroke="#ffedac"/></>,
  social: <><path d="M2 6q6-1 10-4 4 3 10 4v6q0 6-10 10Q2 18 2 12Z" fill="#7b91bd"/><path d="M5 8q5-1 7-3 2 2 7 3v4q0 4-7 7-7-3-7-7Z" fill="#b5d5ea"/><circle cx="12" cy="10" r="2.5" fill="#f6848c"/><path d="M7 16c0-5 10-5 10 0" fill="#f6848c"/></>,
  estrella: <path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffd66b"/>,
  cor: <path d="M12 21 3 12C-2 5 6 1 12 7c6-6 14-2 9 5Z" fill="#f57e8b"/>,
  trofeu: <><path d="M7 3h10v7a5 5 0 0 1-10 0Z" fill="#ffc75d"/><path d="M7 5H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 3v5m-5 1h10"/></>,
  gorra: <><path d="M4 15c0-6 3-10 9-10s9 4 9 10l-10 2Z" fill="#ba6975"/><path d="M12 6q-4 3-4 9m6-9q4 3 5 8m-7 3c-6-3-10-2-11 0s3 4 6 2Z" fill="#445975"/></>,
  ulleres: <><path d="M2 8h8l2 2 2-2h8l-2 8h-5l-3-4-3 4H4Z" fill="#35394a"/><path d="m5 10 3 3m8-3 3 3" stroke="#9cbacc"/></>,
  dessuadora: <><path d="m7 4-4 3-2 7 4 2 1-3v7h12v-7l1 3 4-2-2-7-4-3q-5 5-10 0Z" fill="var(--tela, #5595c9)"/><path d="M8 6q4 5 8 0m-6 4v4m4-4v4m-5 3h6" stroke="var(--llum, #dcf1ff)"/></>,
  corona: <><path d="m3 7 5 4 4-8 4 8 5-4-2 13H5Z" fill="#ffd466"/><path d="M5 17h14m-7-4v2"/><circle cx="12" cy="3" r="1.5" fill="#ffe8a3"/></>,
  ales: <><path d="M11 20C3 19 1 12 2 5l5 5-1-5c5 4 7 9 5 15Zm2 0c8-1 10-8 9-15l-5 5 1-5c-5 4-7 9-5 15Z" fill="#c9eef8"/><path d="m5 12 4 5m10-5-4 5" stroke="#6ea6bb"/></>,
  ajustos: <><path d="m10 3 4 0 1 3 3 1 3 3-2 3v3l-3 2-2 3h-4l-2-3-3-2v-3l-2-3 3-3 3-1Z" fill="#ffebd4"/><circle cx="12" cy="12" r="3" fill="#ba4650"/></>,
  qr: <path d="M3 3h6v6H3zm12 0h6v6h-6zM3 15h6v6H3zm12 0h2v2h-2zm4 4h2v2h-2zm1-6h1v2h-1zm-6 6h2v2h-2z"/>,
  pany: <><rect x="5" y="10" width="14" height="11" rx="3" fill="#c5b9b5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
  fet: <path d="m5 12 4 4 10-9" strokeWidth="3"/>,
  enrere: <path d="m15 4-8 8 8 8" strokeWidth="2.8"/>,
  tanca: <path d="M6 6l12 12M18 6 6 18" strokeWidth="2.8"/>,
  roda: <><circle cx="12" cy="12" r="9" fill="#57434f"/><circle cx="12" cy="12" r="5" fill="#cad7d8"/><path d="M12 7v10M7 12h10" stroke="#746170"/></>,
  rellotge: <><circle cx="12" cy="13" r="8" fill="#c5e9f6"/><path d="M12 9v4l4 2M9 2h6m-3 0v3m5 2 2-2"/></>,
  molles: <><path d="M9 3h6m-6 18h6M12 3v3m0 12v3"/><path d="m9 6 6 2-6 2 6 2-6 2 6 2-6 2" stroke="#8a5b61" strokeWidth="2.2"/></>,
  insignia: <><path d="m7 14-2 8 7-4 7 4-2-8" fill="#df5863"/><circle cx="12" cy="10" r="8" fill="#ffd363"/><path d="M12 5c0 3 3 4 3 6a3 3 0 0 1-6 0c0-2 2-3 3-6Z" fill="#da344b"/></>,
  barretllana: <><path d="M5 15V11a7 7 0 0 1 14 0v4" fill="#54a782"/><rect x="3" y="14" width="18" height="6" rx="2" fill="#9ed8ad"/><circle cx="12" cy="4" r="3" fill="#e4f3cd"/><path d="M7 15v4m5-4v4m5-4v4"/></>,
  copalta: <><path d="m6 4 1 13h10l1-13Z" fill="#58466b"/><path d="M7 12h10v5H7Z" fill="#d97891"/><ellipse cx="12" cy="18" rx="10" ry="3" fill="#3a304c"/></>,
  flors: <><path d="M3 19q9-20 18 0" stroke="#559454" strokeWidth="3"/>{[6, 12, 18].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? 7 : 11})`}><path d="M0-4q4-2 3 2 5 2 1 4 0 5-4 2-4 3-4-2-4-2 1-4-1-4 3-2Z" fill="#f9b4cb"/><circle r="1.5" fill="#ffdc69"/></g>)}</>,
  ulleresrodones: <><circle cx="6.5" cy="12" r="5" fill="#d8f2f7"/><circle cx="17.5" cy="12" r="5" fill="#d8f2f7"/><path d="M11.5 11q.5-2 1 0M1 9l2 1m18 0 2-1"/></>,
  ulleresestrella: <><path d="m6 5 2 4 4 1-3 3 1 5-4-2-4 2 1-5-3-3 4-1Zm12 0 2 4 4 1-3 3 1 5-4-2-4 2 1-5-3-3 4-1Z" fill="#c581d2"/><path d="M10 11h4m-9-1 3 3m9-3 3 3" stroke="#ffe29a"/></>,
  capa: <><path d="M8 4h8l7 16-7-1-4 3-4-3-7 1Z" fill="#d84f61"/><path d="M8 5q4 5 8 0m-8 7-2 5m10-5 2 5" stroke="#ffb1aa"/><circle cx="12" cy="8" r="2" fill="#ffda69"/></>,
  bosc: <><path d="M2 21h20" stroke="#7f6242"/><path d="m7 2-6 12h4l-4 5h12l-4-5h4Zm11 4-5 10h3l-3 4h10l-3-4h3Z" fill="#5ba67a"/></>,
  platja: <><circle cx="18" cy="6" r="4" fill="#ffcf68"/><path d="M1 17q5-3 11 0t11 0v6H1Z" fill="#f3cb8d"/><path d="m6 19 1-12m0 0q-7-6-7 1m7-1q4-7 8-2m-8 2q6-1 7 5" stroke="#438d68" strokeWidth="2.5"/></>,
  muntanya: <><path d="M1 20 8 8l7 12Z" fill="#5c7a94"/><path d="M8 8 6 12l2 1 2-2 1 2 2-1Z" fill="#fff"/><path d="M11 20 17 5l6 15Z" fill="#47627a"/><path d="M17 5l-2 4 2 1 2-1 1 2 2-1Z" fill="#fff"/></>,
  nit: <><path d="M16 2a9 9 0 1 0 6 13A9 9 0 0 1 16 2Z" fill="#ffe6a0"/><path d="m18 4 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#ddbcf2"/></>,
  ulleresdesol: <><path d="M3 10h8l-1 5q-3 2-6 0Z" fill="#303545"/><path d="M13 10h8l-1 5q-3 2-6 0Z" fill="#303545"/><path d="M11 11h2M2 10l2 1m18-1-2 1"/><path d="M4 11l2 3m10-3 2 3" stroke="#7786a5"/></>,
  ullerescor: <><path d="M7 16 3 11c-2-2-1-5 2-5 2 0 3 1 4 2 1-1 2-2 4-2 3 0 4 3 2 5Zm10 0-4-5c-2-2-1-5 2-5 2 0 3 1 4 2 1-1 2-2 4-2 3 0 4 3 2 5Z" fill="#f4435b"/><path d="M10 11h4M1 10l2 1m20-1-2 1"/></>,
  antifas: <path d="M2 11c3-4 6-4 10-2 4-2 7-2 10 2 1 4-1 6-4 5-4-1-6-3-6-3s-2 2-6 3c-3 1-5-1-4-5Z" fill="#3a5180"/>,
  boina: <><ellipse cx="12" cy="13" rx="10" ry="4" fill="#cf703a"/><path d="M12 9V7" stroke="#683416" strokeWidth="2"/><path d="M5 14q7 4 14 0" fill="none" stroke="#7b3915"/></>,
  auriculars: <><path d="M5 13C4 6 8 3 12 3s8 3 7 10" fill="none" stroke="#33425b" strokeWidth="2.5"/><rect x="3" y="11" width="4" height="8" rx="2" fill="#4ec3e0"/><rect x="17" y="11" width="4" height="8" rx="2" fill="#4ec3e0"/></>,
  barretpirata: <><path d="M3 17C4 11 8 7 12 7s8 4 9 10q-4-3-9-3t-9 3Z" fill="#353047"/><circle cx="12" cy="11" r="2" fill="#ffd15c"/></>,
}

export function Icona({ nom, mida = 24, className }) {
  const peca = PECES.find(p => p.id === nom)
  const simbol = peca?.icona ?? (nom === 'estrelles' ? 'estrella' : nom)
  return <svg aria-hidden="true" className={className} style={peca?.paleta && { '--tela': peca.paleta.tela, '--llum': peca.paleta.llum }}
    width={mida} height={mida} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
    {simbols[simbol] ?? simbols.estrella}
  </svg>
}

function Consumir({ producte }) {
  const aigua = producte.id === 'aigua' || producte.beguda
  return <g className="mascota__consum" transform="translate(110 135)" aria-hidden="true">
    <g className={aigua ? 'mascota__ampolla' : 'mascota__aliment'}>
      <g transform="translate(-16 -5)"><Icona nom={producte.icona} mida={32}/></g>
    </g>
    {aigua ? <g className="mascota__glops" fill={producte.id === 'energetica' ? '#ead092' : '#9bdcf7'}><circle cx="7" cy="9" r="2.7"/><circle cx="12" cy="16" r="2"/></g>
      : <g className="mascota__molles" fill={producte.id === 'poma' ? '#ffba96' : '#e7b467'}>
        <circle cx="-8" cy="12" r="2.5"/><circle cx="8" cy="17" r="2"/><circle cx="2" cy="25" r="2.5"/>
      </g>}
  </g>
}

export function Mascota({ aspecte = {}, cansat = false, estat, className = '', consum }) {
  const uid = useId().replace(/:/g, '')
  const anim = estat ?? (cansat ? 'assedegat' : 'actiu')
  const set = anim === 'assedegat'
  const dormint = anim === 'dormint'
  const cansatAnim = anim === 'cansat'
  const migClucs = set || anim === 'avorrit'
  const etiquetes = { actiu: 'somriu', content: 'està content', assedegat: 'té set', cansat: 'té son', afamat: 'té gana', avorrit: 'està avorrit', dormint: 'està dormint' }
  const pell = set ? '#df8c89' : '#ff2630'
  const ombra = set ? '#b75d67' : '#d70c24'
  const contorn = '#5c101a'
  const roba = PECES.find(p => p.id === aspecte.roba && p.ranura === 'roba') ?? PECES.find(p => p.id === 'dessuadora')
  const { tela, ombra: ombraRoba, llum, vora } = roba.paleta
  const bevent = consum?.id === 'aigua' || consum?.beguda
  return <svg className={'mascota mascota--' + anim + (consum ? bevent ? ' mascota--bevent' : ' mascota--menjant' : '') + ' ' + className}
    role="img" aria-label={consum ? bevent ? 'En Sangui beu ' + consum.nom.toLowerCase() : 'En Sangui menja ' + consum.nom.toLowerCase() : 'En Sangui ' + etiquetes[anim]} width="220" height="240" viewBox="0 0 220 240">
    <ellipse cx="110" cy="223" rx="61" ry="12" fill="#913e45" opacity=".26"/>
    {aspecte.esquena === 'capa' && <g stroke="#7b293e" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M63 139q47-20 94 0l42 77-32-4-21 12-36-12-36 12-21-12-32 4Z" fill="#d34b64"/>
      <path d="M68 150 48 210m47-53-8 55m38-55 8 55m19-62 20 60" fill="none" stroke="#fa9b9e" strokeWidth="3"/>
    </g>}
    {aspecte.esquena === 'ales' && <g fill="#c6ebf6" stroke="#527f9f" strokeWidth="3" strokeLinejoin="round">
      <path d="M66 183C35 178 9 154 6 124c-1-9 6-6 17 9C10 114 7 92 13 89c7-2 15 16 32 28-14-18-20-31-14-35 8-2 13 16 24 26 13 12 22 28 24 45Zm87 0c31-5 57-29 60-59 1-9-6-6-17 9 13-19 16-41 10-44-7-2-15 16-32 28 14-18 20-31 14-35-8-2-13 16-24 26-13 12-22 28-24 45Z"/>
      <path d="M24 133q13 15 32 20m140-20q-13 15-32 20" stroke="#8dc5e2" fill="none"/>
    </g>}
    <g fill={ombra} stroke={contorn} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M69 201h31c-1 13-6 27-14 27-9 0-14-9-17-27Zm51 0h31c-3 18-8 27-17 27-8 0-13-14-14-27Z"/>
      <path d="M44 177c-8 0-12 8-12 14 1 8 12 10 18 3l7-9Z"/>
      <path className="mascota__ma-dreta" d="M176 177c8 0 12 8 12 14-1 8-12 10-18 3l-7-9Z"/>
    </g>
    <path d="M47 138c17-10 36 0 63 13 27-13 46-23 63-13 6 6 7 13 4 20l9 22-13 10-8-7-4 22q-8 9-51 9t-51-9l-4-22-8 7-13-10 9-22c-3-7-2-14 4-20Z"
      fill={tela} stroke={vora} strokeWidth="3.8" strokeLinejoin="round"/>
    <path d="M53 159q10 8 8 22l-5 9-6-9Zm114 0q-10 8-8 22l5 9 6-9ZM63 193q8 8 47 8t47-8l-2 10q-12 7-45 7t-45-7Z" fill={ombraRoba}/>
    <path d="M44 157q17 12 41 16l25 9 25-9q24-4 41-16M40 175l13 9m127-9-13 9" fill="none" stroke={llum} strokeWidth="3.2" strokeLinecap="round"/>
    <path d="M93 172v13m34-13v13" fill="none" stroke="#1a3556" strokeWidth="6" strokeLinecap="round"/>
    <path d="M93 172v13m34-13v13" fill="none" stroke="#eef8ff" strokeWidth="2.8" strokeLinecap="round"/>
    <path d="M146 24C131 23 91 51 68 78 46 104 38 128 55 146c12 12 37 11 55 24 18-13 43-12 55-24 17-18 9-41-3-61-12-20-27-40-16-61Z"
      fill={pell} stroke={contorn} strokeWidth="3.8" strokeLinejoin="round"/>
    <path d="M141 29c-5 21 8 41 20 62 11 20 14 37 1 52-11 11-34 11-52 23-14-9-34-11-46-19 18 7 42 11 64 2 38-15 41-31 23-69-11-23-16-34-10-51Z" fill={ombra}/>
    <path d="M52 119c4-35 45-71 81-89-37 26-70 57-81 89Z" fill="#ff9a9a"/>
    <ellipse cx="90" cy="66" rx="5" ry="11" transform="rotate(43 90 66)" fill="#ffc0bc"/>
    <circle cx="77" cy="80" r="2.7" fill="#ffc0bc"/>
    <ellipse cx="72" cy="133" rx="7" ry="3.2" fill={cansatAnim ? '#b85e68' : '#ff8589'} opacity={cansatAnim ? '.65' : '1'}/>
    <ellipse cx="148" cy="133" rx="7" ry="3.2" fill={cansatAnim ? '#b85e68' : '#ff8589'} opacity={cansatAnim ? '.65' : '1'}/>
    <path d={migClucs || dormint || cansatAnim ? 'M75 95q7-7 13-5m45 0q6-2 13 5' : 'M75 92q6-5 13-4m45 0q7-1 13 4'} fill="none" stroke={contorn} strokeWidth="4" strokeLinecap="round"/>
    {[81, 139].map(x => {
      const clipId = `ull-clip-${uid}-${x}`
      return <g key={x} transform={`translate(${x} 113)`}>
        {dormint ? <path d="M-13-1q13 12 26 0" fill="none" stroke={contorn} strokeWidth="3.5" strokeLinecap="round"/> : cansatAnim ? <>
          <defs>
            <clipPath id={clipId}>
              <ellipse rx="15" ry="15.5"/>
            </clipPath>
          </defs>
          <ellipse rx="15" ry="15.5" fill="#fff7f2"/>
          <g clipPath={`url(#${clipId})`}>
            <ellipse cy="4" rx="8" ry="7.5" fill="#64131f"/>
            <circle cx="-2.5" cy="2.5" r="2.2" fill="#fff"/>
            <path d="M -18 -18 H 18 V -1 Q 0 5 -18 -1 Z" fill={pell} stroke={contorn} strokeWidth="3.2" strokeLinejoin="round"/>
          </g>
          <ellipse rx="15" ry="15.5" fill="none" stroke={contorn} strokeWidth="2.7"/>
          <path d="M-11 -6 Q 0 -2 11 -6" fill="none" stroke={contorn} strokeWidth="2" strokeLinecap="round" opacity=".5"/>
          <path d="M-9 17 Q 0 20 9 17" fill="none" stroke="#64131f" strokeWidth="1.8" strokeLinecap="round" opacity=".35"/>
        </> : <>
          <ellipse rx="15" ry={migClucs ? 9 : 15.8} fill="#fff7f2" stroke={contorn} strokeWidth="2.7"/>
          <ellipse cy="1.6" rx={migClucs ? 7 : 10.4} ry={migClucs ? 6.8 : 11.9} fill="#64131f"/>
          {!migClucs && <path d="M-8 5Q0 10 8 5a9 9 0 0 1-16 0Z" fill="#d43442"/>}
          <circle cx="-3" cy={migClucs ? 0 : -4} r={migClucs ? 2.4 : 3.9} fill="#fff"/>
          {!migClucs && <circle cx="5" cy="7" r="1.6" fill="#fff3eb"/>}
        </>}
      </g>
    })}
    <g className="mascota__boca">{consum ? <ellipse cx="110" cy="138" rx={bevent ? 5 : 9} ry={bevent ? 5 : 6} fill={contorn}/>
      : dormint ? <ellipse cx="110" cy="139" rx={5} ry={6} fill={contorn}/>
      : cansatAnim ? <g>
          <ellipse cx="110" cy="140" rx="7" ry="9" fill={contorn}/>
          <path d="M106 144q4-3 8 0" fill="none" stroke="#ff727a" strokeWidth="2.2" strokeLinecap="round"/>
        </g>
      : anim === 'avorrit' ? <path d="M102 140h16" stroke={contorn} strokeWidth="3.2" strokeLinecap="round"/>
      : set || anim === 'afamat' ? <path d="M101 143q9-9 18 0" fill="none" stroke={contorn} strokeWidth="3.2" strokeLinecap="round"/> : <>
      <path d="M98 130q1-4 6-2 6 2 12 0 5-2 6 2 1 11-12 13-13-2-12-13Z" fill={contorn}/>
      <path d="M104 138q4-5 13-3-2 5-7 5-3 0-6-2Z" fill="#ff727a"/>
    </>}</g>
    {set && <path d="M164 105c0 5 7 9 7 14a6 6 0 0 1-12 0c0-5 4-9 5-14Z" fill="#9ddaf2" stroke="#4a8ca8" strokeWidth="1.8"/>}
    {cansatAnim && <path d="M168 95c0 4 5 7 5 11a5 5 0 0 1-10 0c0-4 3-7 5-11Z" fill="#a4d4ea" stroke="#487e99" strokeWidth="1.8"/>}
    {dormint && <g className="mascota__zzz" fill="#fff1c4" stroke="#716087" strokeWidth=".6" fontFamily="sans-serif" fontWeight="900" aria-hidden="true">
      <text x="165" y="78" fontSize="17">z</text><text x="184" y="57" fontSize="22">z</text><text x="199" y="30" fontSize="26">Z</text>
    </g>}
    {anim === 'content' && <g fill="#ffe6a0" stroke="#b67e32" strokeWidth="1.5" aria-hidden="true">
      <path d="m33 80 3 8 8 3-8 3-3 8-3-8-8-3 8-3Zm151 42 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>
    </g>}
    {aspecte.pit === 'insignia' && <g stroke="#865224" strokeWidth="1.5" strokeLinejoin="round">
      <path d="m108 197-2 9 6-3 6 3-2-9" fill="#e64f5a"/>
      <circle cx="112" cy="194" r="8" fill="#ffda69"/>
      <path d="M112 189c0 3 3 4 3 6a3 3 0 0 1-6 0c0-2 2-3 3-6Z" fill="#dc3045" stroke="none"/>
    </g>}
    {aspecte.cap === 'gorra' && <g stroke="#4f2029" strokeWidth="3.6" strokeLinejoin="round">
      <path d="M54 96c0-34 18-60 53-62 34-1 55 17 58 49l-17 16-60-4z" fill="#b96e78"/><path d="M67 92c0-30 11-47 30-55m38 1c14 7 20 22 22 42" fill="none" stroke="#703c47"/>
      <path d="M84 92c1-14 9-21 23-20 15 1 24 9 26 23" fill="#c34849"/><path d="M90 86l33 3 1 10-35-3z" fill="#2c5278"/><path d="M134 93c17-10 33-15 46-12 17 5 25 13 22 19-4 7-23 3-35 2l-30 1z" fill="#284663"/>
    </g>}
    {aspecte.cap === 'corona' && <g stroke="#774022" strokeWidth="3.3" strokeLinejoin="round"><path d="M67 69 59 39l24 14 20-27 18 22 31-20-9 36c-26-7-51-5-76 5z" fill="#ffce61"/><path d="M69 66q37-12 75-2l-2 8q-33-8-71 3Z" fill="#e58d25"/><path d="m103 51 6 5-6 7-6-6z" fill="#f45b63"/><circle cx="59" cy="38" r="5" fill="#ffe78a"/><circle cx="103" cy="25" r="5" fill="#ffe78a"/><circle cx="152" cy="28" r="5" fill="#ffe78a"/></g>}
    {aspecte.cap === 'barretllana' && <g stroke="#245747" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M53 87c0-38 22-61 57-61s57 23 57 61Z" fill="#51a47a"/>
      <circle cx="110" cy="26" r="13" fill="#d3e7b2"/>
      <path d="M55 76q55-13 110 0l5 21q-60-11-120 0Z" fill="#a0d8ae"/>
      <path d="M66 80v11m17-13v11m18-13v11m18-11v11m18-9v11m17-9v11" stroke="#5b9c72" strokeWidth="2"/>
    </g>}
    {aspecte.cap === 'copalta' && <g stroke="#3c284f" strokeWidth="3.5" strokeLinejoin="round">
      <path d="m70 19 8 67h64l8-67q-40-10-80 0Z" fill="#604773"/>
      <path d="M77 63q33-6 66 0l-2 20H79Z" fill="#dc7894"/>
      <ellipse cx="110" cy="87" rx="67" ry="12" fill="#45324f"/>
      <path d="M83 24q8-2 15-2" fill="none" stroke="#a087b0" strokeWidth="4" strokeLinecap="round"/>
    </g>}
    {aspecte.cap === 'flors' && <g stroke="#447a4b" strokeWidth="2.5">
      <path d="M55 87q42-51 105-28" strokeWidth="6" fill="none"/>
      {[[63, 78], [91, 58], [121, 48], [151, 56]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>
        <path d="M0-10c9-8 16 1 10 7 11 4 5 16-3 11-2 12-16 9-14-1-12 1-13-12-3-14-3-10 7-14 10-3Z" fill="#ffc3d1" stroke="#b45f7c"/>
        <circle r="4.5" fill="#ffdb6d" stroke="#b08136"/>
      </g>)}
    </g>}
    {aspecte.cap === 'boina' && <g stroke="#562c16" strokeWidth="3.4" strokeLinejoin="round">
      <ellipse cx="106" cy="62" rx="56" ry="22" transform="rotate(-12 106 62)" fill="#c96d3b"/>
      <path d="M62 67c10 11 38 18 72 13" fill="none" stroke="#87401c" strokeWidth="3.2"/>
      <path d="M101 40v-8" fill="none" stroke="#562c16" strokeWidth="3" strokeLinecap="round"/>
    </g>}
    {aspecte.cap === 'auriculars' && <g stroke="#1d2636" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M52 110C48 55 72 32 110 32s62 23 58 78" fill="none" strokeWidth="6" stroke="#2a374d"/>
      <path d="M75 36q35-8 70 0" fill="none" stroke="#4ec3e0" strokeWidth="4" strokeLinecap="round"/>
      <rect x="36" y="94" width="20" height="34" rx="9" fill="#3b4d6b"/>
      <rect x="164" y="94" width="20" height="34" rx="9" fill="#3b4d6b"/>
      <circle cx="46" cy="111" r="5" fill="#4ec3e0" stroke="none"/>
      <circle cx="174" cy="111" r="5" fill="#4ec3e0" stroke="none"/>
    </g>}
    {aspecte.cap === 'barretpirata' && <g stroke="#1a1824" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M42 84C46 52 75 30 110 30s64 22 68 54q-34-14-68-14t-68 14Z" fill="#2d283e"/>
      <path d="M46 80q32-12 64-12t64 12" fill="none" stroke="#ffd15c" strokeWidth="3"/>
      <circle cx="110" cy="52" r="7" fill="#ffd15c"/>
      <path d="M110 48c-2 2-3 4-3 5a3 3 0 0 0 6 0c0-1-1-3-3-5Z" fill="#d93644" stroke="none"/>
    </g>}
    {aspecte.ulls === 'ulleresrodones' && <g stroke="#3a3953" strokeWidth="3.3" fill="#d0edf4" fillOpacity=".28">
      <circle cx="81" cy="113" r="20"/><circle cx="139" cy="113" r="20"/>
      <path d="M101 109q9-9 18 0m-58-3-8-4m106 4 8-4" fill="none"/>
      <path d="m71 104 6-5m53 5 6-5" stroke="#fff4e7" strokeWidth="2"/>
    </g>}
    {aspecte.ulls === 'ulleresestrella' && <g stroke="#513459" strokeWidth="3.2" strokeLinejoin="round">
      <path d="m80 91 7 13 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Zm60 0 7 13 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill="#9e61b4"/>
      <path d="M101 109h18m-65-3 6 2m100 0 7-4" fill="none"/>
      <path d="m74 106 10 10m50-10 10 10" fill="none" stroke="#efc8f5" strokeWidth="3"/>
    </g>}
    {aspecte.ulls === 'ulleresdesol' && <g stroke="#1a1c24" strokeWidth="3.2" strokeLinejoin="round">
      <path d="M57 101h46l-4 22q-19 6-38 0Z" fill="#232733"/>
      <path d="M117 101h46l-4 22q-19 6-38 0Z" fill="#232733"/>
      <path d="M103 103h14m-61 0-7-4m107 4 7-4" fill="none"/>
      <path d="M63 105l8 12m60-12 8 12" fill="none" stroke="#67738f" strokeWidth="2.2" strokeLinecap="round" opacity=".7"/>
    </g>}
    {aspecte.ulls === 'ullerescor' && <g stroke="#5c1020" strokeWidth="3" strokeLinejoin="round">
      <path d="M81 127 65 110c-6-6-3-15 5-16 6-1 10 3 11 6 1-3 5-7 11-6 8 1 11 10 5 16Z" fill="#f4435b" fillOpacity=".85"/>
      <path d="M139 127 123 110c-6-6-3-15 5-16 6-1 10 3 11 6 1-3 5-7 11-6 8 1 11 10 5 16Z" fill="#f4435b" fillOpacity=".85"/>
      <path d="M98 107q12-3 24 0m-63 0-6-3m75 3 6-3" fill="none"/>
      <path d="M69 105q3-4 6-2m58 2q3-4 6-2" fill="none" stroke="#ffc0cb" strokeWidth="2"/>
    </g>}
    {aspecte.ulls === 'antifas' && <g stroke="#182747" strokeWidth="3.2" strokeLinejoin="round">
      <path d="M51 113c12-16 28-15 48-7 6 3 16 3 22 0 20-8 36-9 48 7 3 15-4 25-18 20-15-5-22-12-41-12s-26 7-41 12c-14 5-21-5-18-20Z" fill="#2c4270"/>
      <ellipse cx="81" cy="115" rx="14" ry="10" fill="#fff7f2" stroke="#182747" strokeWidth="2.5"/>
      <ellipse cx="139" cy="115" rx="14" ry="10" fill="#fff7f2" stroke="#182747" strokeWidth="2.5"/>
    </g>}
    {aspecte.ulls === 'ulleres' && <g transform="translate(0 -12)" stroke="#24222e" strokeWidth="3.4" strokeLinejoin="round"><path d="M54 114q18-7 39-4l15 5 15-5q24-4 45 2l-1 5-4 2c-1 11-4 21-17 23-16 4-27-4-31-17-2-5-10-5-12 0-4 13-12 20-28 17-13-2-16-12-17-23l-4-2z" fill="#2a3448"/><path d="m68 118 10 12m1-14 11 11m39-10 11 12m1-15 10 10" fill="none" stroke="#7991a5" strokeWidth="2.2" opacity=".76"/></g>}
    {consum && <Consumir key={consum.torn} producte={consum}/>}
  </svg>
}

const decorats = {
  bosc: <>
    <path d="M0 167Q60 130 130 168t130-5q60-25 100 7v70H0Z" fill="#99c79a"/>
    <g fill="#4f8965" stroke="#3e7357" strokeWidth="2">
      <path d="m41 62-29 55h16l-27 46h80l-27-46h16Z"/>
      <path d="m318 42-32 63h17l-30 50h90l-30-50h17Z"/>
    </g>
    <path d="M37 163h8v33h-8zm276-8h10v38h-10z" fill="#8b674b"/>
    <path d="M0 212q70-23 146-3t214 0v31H0Z" fill="#79ad79"/>
  </>,
  platja: <>
    <circle cx="286" cy="44" r="21" fill="#ffdd8c"/>
    <path d="M0 130q60-8 120 0t120 0 120 0v75H0Z" fill="#72c4cf"/>
    <path d="M0 161q60 15 120 0t120 0 120 0" fill="none" stroke="#d7f2e1" strokeWidth="6"/>
    <path d="M0 181q70-18 150 0t210-3v62H0Z" fill="#f2ce9c"/>
    <path d="m47 184 8-103" fill="none" stroke="#a97b53" strokeWidth="9"/>
    <path d="M55 82Q15 47 0 79q27-9 55 3-7-46 29-39-26 12-29 39 31-35 60-2-34-8-60 2 33 2 37 32-21-21-37-32Z" fill="#4e9b76"/>
  </>,
  muntanya: <>
    <path d="M0 160q60-20 120 0t120-10 120 10v80H0Z" fill="#8ca870"/>
    <g stroke="#395268" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M20 175 95 62l65 113Z" fill="#5c7a94"/>
      <path d="M95 62 76 92l19 8 15-12 11 14 15-10-26-30Z" fill="#eaf4fb"/>
      <path d="M140 180 235 45l80 135Z" fill="#4a667e"/>
      <path d="M235 45l-24 38 22 10 19-14 16 16 18-12-27-38Z" fill="#ffffff"/>
      <path d="M280 185 330 98l40 87Z" fill="#53728b"/>
      <path d="M330 98l-14 24 14 6 12-8 10 10 8-8-16-24Z" fill="#eaf4fb"/>
    </g>
    <path d="M0 205q80-18 170 0t190-6v41H0Z" fill="#6e8f52"/>
  </>,
  nit: <>
    <path d="M300 27a29 29 0 1 0 24 42 29 29 0 0 1-24-42Z" fill="#ffe4a6"/>
    <g fill="#f8e6c0">
      <path d="m51 34 3 8 8 3-8 3-3 8-3-8-8-3 8-3Zm243 75 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>
      <circle cx="108" cy="29" r="2.5"/><circle cx="215" cy="66" r="2"/><circle cx="36" cy="122" r="2"/><circle cx="333" cy="151" r="2.5"/>
    </g>
    <path d="M0 183q70-31 152 0t208-8v65H0Z" fill="#68618f"/>
  </>,
}

export function Lampada({ encesa, canvia, bloquejada = false }) {
  const accio = encesa ? 'Apagar el llum i posar en Sangui a dormir' : 'Encendre el llum i despertar en Sangui'
  return <button type="button" className={'lampada' + (encesa ? ' lampada--encesa' : '')}
    onClick={canvia} disabled={bloquejada} aria-label={accio} aria-pressed={encesa} title={accio}>
    <svg width="66" height="74" viewBox="0 0 66 74" fill="none" aria-hidden="true">
      <path className="lampada__llum" d="M16 39 1 73h64L50 39Z" fill="#ffe6a0" opacity=".32"/>
      <path d="M33 0v16" stroke="#683c49" strokeWidth="3"/>
      <path d="M29 12h8v9h-8Z" fill="#a86959" stroke="#683c49" strokeWidth="2"/>
      <ellipse cx="33" cy="40" rx="9" ry="7" fill={encesa ? '#fff5bf' : '#afa3b2'} stroke="#735166" strokeWidth="2"/>
      <path d="M21 18h24l12 23q-24 7-48 0Z" fill={encesa ? '#ffd174' : '#95829e'} stroke="#683c49" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="m24 22-6 15" stroke={encesa ? '#fff0bc' : '#c6b7cb'} strokeWidth="3" strokeLinecap="round"/>
      <path d="M52 43v15" stroke="#683c49" strokeWidth="2"/>
      <circle cx="52" cy="61" r="3.5" fill={encesa ? '#ffd174' : '#c5b4ce'} stroke="#683c49" strokeWidth="2"/>
    </svg>
    <span aria-hidden="true">{encesa ? 'Apagar' : 'Encendre'}</span>
  </button>
}

const estrellesFons = Array.from({ length: 42 }, (_, i) => ({
  x: 4 + (i * 37 % 93), y: 4 + (i * 23 % 87), mida: i % 5 === 0 ? 21 : i % 3 === 0 ? 14 : 8,
}))

export function Escenari({ tipus = 'habitacio', aspecte, cansat, estat, text, children, nino }) {
  return <div className={'escenari escenari--' + tipus + (aspecte.fons ? ' escenari--' + aspecte.fons : '') + (estat === 'dormint' ? ' escenari--dormint' : '')}>
    {decorats[aspecte.fons] && <svg className="escenari__decorat" viewBox="0 0 360 240" preserveAspectRatio="none" aria-hidden="true">{decorats[aspecte.fons]}</svg>}
    {aspecte.fons === 'estrelles' && <div className="escenari__estrelles" aria-hidden="true">
      <svg className="constellacio" viewBox="0 0 360 200" preserveAspectRatio="none"><path d="m28 58 38 32 30-57 48 21m72 72 41-37 50 20 27-57" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4"/></svg>
      {estrellesFons.map((estrella, i) => <svg key={i} viewBox="0 0 24 24" style={{ left: estrella.x + '%', top: estrella.y + '%', width: estrella.mida, '--retard': -(i % 7) + 's' }}>
        {i % 3 === 0 ? <path d="m12 1 3.2 7.8L23 12l-7.8 3.2L12 23l-3.2-7.8L1 12l7.8-3.2Z" fill="#fff1b8" stroke="#f8db94"/>
          : <circle cx="12" cy="12" r={i % 2 ? 3 : 5} fill="#fff8dc"/>}
      </svg>)}
    </div>}
    {text && <span className="bombolla-text">{text}</span>}
    {nino ?? <Mascota aspecte={aspecte} cansat={cansat} estat={estat}/>}
    {children}
    {estat === 'dormint' && <div className="escenari__foscor" aria-hidden="true"/>}
  </div>
}

export function Mostrador({ jocs = false }) {
  return <div className={'mostrador ' + (jocs ? 'mostrador--jocs' : '')}>
    {jocs ? <><div className="cortina esquerra"/><div className="cortina dreta"/></> : <div className="tendal"/>}
    <div className="prestatge" aria-hidden="true"><Icona nom="armari"/><Icona nom="gota"/></div>
    <span className="cartell">{jocs ? 'A jugar!' : 'Benvingut!'}</span>
    <Mascota aspecte={jocs ? { cap: 'gorra' } : {}}/>
    <div className="taulell" aria-hidden="true"/>
  </div>
}
