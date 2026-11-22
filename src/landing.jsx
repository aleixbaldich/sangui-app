import { createRoot } from 'react-dom/client'
import { Icona, Mascota } from './Art.jsx'
import { CotxeJoc, LlibreJoc } from './ArtJocs.jsx'
import { PUNTS_DONACIO } from './contingut.js'
import './index.css'
import './landing.css'

export function Landing() {
  return <>
    <header className="portada-cap ample">
      <a className="portada-marca" href="./landing.html"><Icona nom="sang" mida={32}/>Sangui</a>
      <nav aria-label="Navegació de la presentació">
        <a className="cap-descobreix" href="#com-es-juga">Com s’hi juga</a>
        <a className="cap-juga" href="./index.html#habitacio">Entra al joc</a>
      </nav>
    </header>
    <main>
      <section className="portada ample" aria-labelledby="titol-portada">
        <div className="portada-text">
          <p className="portada-context">Un joc sobre la donació de sang</p>
          <h1 id="titol-portada">Cuida en Sangui.<br/>Descobreix la <em>donació de sang.</em></h1>
          <p className="portada-resum">Alimenta la teva mascota, juga i resol dubtes sobre la donació. Quan vulguis fer el pas, troba una campanya a prop teu.</p>
          <div className="portada-accions">
            <a className="portada-boto" href="./index.html#habitacio">Juga amb en Sangui</a>
            <a className="portada-enllac" href={PUNTS_DONACIO}>On puc donar sang?</a>
          </div>
        </div>
        <div className="portada-escena" aria-hidden="true">
          <div className="portada-orbita"/>
          <Icona nom="cor" mida={56} className="portada-cor"/>
          <Icona nom="estrella" mida={48} className="portada-estrella"/>
          <Icona nom="aigua" mida={36} className="portada-aigua"/>
          <Mascota aspecte={{ roba: 'dessuadora', ulls: 'ulleresestrella' }} estat="content"/>
          <span className="portada-terra"/>
        </div>
      </section>

      <section className="portada-com" id="com-es-juga" aria-labelledby="titol-com">
        <div className="ample">
          <h2 id="titol-com">Què hi pots fer?</h2>
          <div className="portada-activitats">
            <article>
              <Icona nom="ampolla" mida={55}/>
              <h3>Cuida la teva mascota</h3>
              <p>Dona-li aigua i menjar, deixa-la descansar i tria com la vols vestir.</p>
            </article>
            <article>
              <CotxeJoc/>
              <h3>Guanya gotes jugant</h3>
              <p>Fes una cursa, busca parelles o salta entre núvols i nenúfars.</p>
              <a href="./index.html#jocs">Explora els minijocs</a>
            </article>
            <article>
              <LlibreJoc/>
              <h3>Resol dubtes sobre la donació</h3>
              <p>Fes lliçons curtes amb explicacions i fonts del Banc de Sang i Teixits.</p>
              <a href="./index.html#apren">Obre el Camí del coneixement</a>
            </article>
          </div>
        </div>
      </section>

      <section className="portada-donacio ample" aria-labelledby="titol-donacio-portada">
        <Icona nom="sang" mida={78}/>
        <div>
          <h2 id="titol-donacio-portada">Prepara la teva visita</h2>
          <p>Consulta els punts del Banc de Sang. També pots compartir una campanya o acompanyar algú que hi vagi per primera vegada.</p>
        </div>
        <a className="portada-boto" href={PUNTS_DONACIO}>Troba un punt de donació</a>
      </section>
    </main>
    <footer className="portada-peu ample"><span>Sangui</span><p>Projecte universitari de màrqueting i sensibilització sobre la donació de sang.</p></footer>
  </>
}

createRoot(document.getElementById('root')).render(<Landing/>)
