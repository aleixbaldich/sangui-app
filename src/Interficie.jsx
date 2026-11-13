import { useState } from 'react'
import { Icona, Mascota } from './Art.jsx'
import { format } from './contingut.js'
import { Compartir } from './Compartir.jsx'
import { COST_JOC, potJugar } from './cura.js'

export function Boto({ children, tipus = 'or', className = '', icona, type = 'button', ...props }) {
  return <button type={type} className={'boto boto--' + tipus + ' ' + className} {...props}>
    {icona && <Icona nom={icona} mida={20}/>}
    {children}
  </button>
}

export function Capcalera({ titol, enrere, dreta, classe = '' }) {
  return <header className={'capcalera ' + classe}>
    {enrere && <button type="button" className="boto-icona capcalera__enrere" aria-label="Tornar enrere" onClick={enrere}><Icona nom="enrere" mida={26}/></button>}
    <h1>{titol}</h1>
    {dreta}
  </header>
}

export function Saldo({ gotes, prefix = '' }) {
  return <span className="saldo" aria-label={prefix + format.format(gotes) + ' gotes de sang virtuals'}>
    <Icona nom="gota" mida={23}/>{prefix}{format.format(gotes)} gotes
  </span>
}

export function AvisJoc({ partida, joc, descansa }) {
  const disponible = potJugar(partida, joc)
  return <div className={'avis-energia' + (!disponible ? ' avis-energia--descans' : '')}>
    <p><Icona nom="energia" mida={19}/><strong>{COST_JOC[joc]} d’energia per partida</strong><span>· Tens {Math.floor(partida.energia)}</span></p>
    {!disponible && <>
      <p>{partida.cura.dormint ? 'En Sangui està dormint. Desperta’l per jugar.' : 'En Sangui necessita descansar per recuperar energia.'}</p>
      <Boto tipus="clar" icona="nit" onClick={descansa}>{partida.cura.dormint ? 'Anar a despertar-lo' : 'Anar a descansar'}</Boto>
    </>}
  </div>
}

export function Resultat({ titol, text, premi, experiencia = 0, aspecte, encert = true, assoliment, children }) {
  const [comparteix, posaComparteix] = useState(Boolean(encert && assoliment))
  return <section className="resultat">
    <div className={'resultat__targeta ' + (encert ? 'resultat__targeta--be' : '')}>
      <span className="etiqueta">{encert ? 'Repte completat' : 'Segueix practicant'}</span>
      <Mascota aspecte={aspecte} cansat={!encert}/>
      <h2>{titol}</h2>
      <p>{text}</p>
      {premi > 0 && <Saldo prefix="+" gotes={premi}/>}
      {experiencia > 0 && <span className="premi-xp"><Icona nom="estrella" mida={17}/>+{experiencia} XP</span>}
    </div>
    <div className="resultat__accions">
      {encert && assoliment && <Boto tipus="clar" icona="compartir" onClick={() => posaComparteix(true)}>Comparteix l’assoliment</Boto>}
      {children}
    </div>
    {comparteix && <Compartir missatge={assoliment} aspecte={aspecte} tanca={() => posaComparteix(false)}/>}
  </section>
}
