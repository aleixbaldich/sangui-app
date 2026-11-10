import { Icona, Mascota } from './Art.jsx'
import { format } from './contingut.js'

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

export function Saldo({ monedes, prefix = '' }) {
  return <span className="saldo"><Icona nom="moneda" mida={23}/>{prefix}{format.format(monedes)} monedes</span>
}

export function Resultat({ titol, text, premi, aspecte, encert = true, children }) {
  return <section className="resultat">
    <div className={'resultat__targeta ' + (encert ? 'resultat__targeta--be' : '')}>
      <span className="etiqueta">{encert ? 'Repte completat' : 'Segueix practicant'}</span>
      <Mascota aspecte={aspecte} cansat={!encert}/>
      <h2>{titol}</h2>
      <p>{text}</p>
      {premi > 0 && <Saldo prefix="+" monedes={premi}/>}
    </div>
    <div className="resultat__accions">{children}</div>
  </section>
}
