import { useEffect, useReducer, useRef, useState } from 'react'
import { Cami, Llico } from './Apren.jsx'
import { LLICONS } from './contingut.js'
import { CLAU, esOberta, recuperaPartida, redueix } from './estat.js'
import { Vestíbul } from './Jocs.jsx'
import { SobreRodes } from './SobreRodes.jsx'
import { JocSalt } from './JocsSalt.jsx'
import { JocNou } from './JocsNous.jsx'
import { COST_JOC } from './cura.js'
import { JOCS_NOUS } from './jocsNous.js'
import { Ajustos, Armari, Comunitat, Donacio, Habitacio, Objectius, PantallaMercat, TendaRoba } from './Pantalles.jsx'
import { aturaSons, sona } from './so.js'
import { CelebracioNivell } from './Nivells.jsx'
import { EstatJoc } from './EstatJoc.jsx'
import { SALES, useNavegacioLateral } from './navegacio.js'
import './App.css'

const vistes = ['habitacio', 'armari', 'botiga', 'mercat', 'rebost', 'roba', 'tenda', 'jocs', 'social', 'objectius', 'apren', 'donacio', 'ajustos', ...Object.keys(COST_JOC)]

function vistaActual() {
  const hash = window.location.hash.slice(1)
  const id = hash === 'roba' || hash === 'tenda' ? 'botiga' : hash === 'rebost' ? 'mercat' : hash
  if (vistes.includes(id) || /^(llico|armari|habitacio)\/[a-z]+$/.test(id) || id === 'donacio/reptes' || id === 'donacio/demo') return id
  return 'habitacio'
}

export default function App() {
  const [partida, accio] = useReducer(redueix, undefined, () => recuperaPartida())
  const actual = useRef(partida)
  const casa = useRef(null)
  const [vista, posaVista] = useState(vistaActual)
  const [entrada, posaEntrada] = useState(0)
  const [pagina, detall] = vista.split('/')
  const navegacio = useNavegacioLateral(pagina, navega)
  const a = (dest) => () => navega(dest)
  const aCasa = a('habitacio')
  const aJocs = a('jocs')
  const alCami = a('apren')

  useEffect(() => { actual.current = partida }, [partida])

  useEffect(() => {
    const sincronitza = () => accio({ tipus: 'rellotge', ara: Date.now() })
    const visible = () => { if (!document.hidden) sincronitza() }
    const rellotge = window.setInterval(sincronitza, 15_000)
    window.addEventListener('focus', sincronitza)
    document.addEventListener('visibilitychange', visible)
    return () => {
      window.clearInterval(rellotge)
      window.removeEventListener('focus', sincronitza)
      document.removeEventListener('visibilitychange', visible)
      aturaSons()
    }
  }, [])

  useEffect(() => {
    function canvi() {
      posaVista(vistaActual())
    }
    window.addEventListener('hashchange', canvi)
    return () => window.removeEventListener('hashchange', canvi)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [vista])

  useEffect(() => {
    try {
      window.localStorage.setItem(CLAU, JSON.stringify(partida))
    } catch {
      // La partida es pot jugar durant la sessió encara que el navegador bloquegi el desat.
    }
  }, [partida])

  function navega(dest) {
    if (vista === dest) return
    const origen = SALES.findIndex(sala => sala.id === pagina)
    const desti = SALES.findIndex(sala => sala.id === dest.split('/')[0])
    posaEntrada(origen >= 0 && desti >= 0 ? Math.sign(desti - origen) : 0)
    window.location.hash = dest
    posaVista(dest)
  }

  function obreLlico(id) {
    if (esOberta(partida.lliçons, id)) navega('llico/' + id)
  }

  function desaAspecte(aspecte) {
    accio({ tipus: 'aspecte', aspecte })
    navega('habitacio')
  }

  function iniciaJoc(joc, id) {
    const ordre = { tipus: 'iniciaJoc', joc, id, ara: Date.now() }
    if (actual.current.partidesIniciades.includes(id)) return false
    const seguent = redueix(actual.current, ordre)
    if (!seguent.partidesIniciades.includes(id)) return false
    actual.current = seguent
    accio(ordre)
    return true
  }

  function cuida(tipus, id) {
    if (tipus === 'descans' && partida.cura.sons) sona(partida.cura.dormint ? 'despertar' : 'dormir')
    accio({ tipus, id, ara: Date.now() })
  }

  function canviaSons() {
    const activats = !partida.cura.sons
    accio({ tipus: 'sons', activats })
    if (activats) sona('despertar')
    else aturaSons()
  }

  const llico = LLICONS.find(l => l.id === detall && esOberta(partida.lliçons, l.id))
  const minijoc = Object.hasOwn(COST_JOC, pagina)
  const immersiva = minijoc || (pagina === 'llico' && Boolean(llico))
  let contingut
  switch (pagina) {
    case 'armari':
      contingut = <Armari key={vista} partida={partida} desa={desaAspecte} enrere={aCasa} inicial={detall} navegacio={navegacio.capcalera}/>
      break
    case 'mercat':
    case 'rebost':
      contingut = <PantallaMercat partida={partida} enrere={aCasa} navegacio={navegacio.capcalera}
        compraCura={id => cuida('compraCura', id)} jocs={aJocs}/>
      break
    case 'botiga':
    case 'roba':
    case 'tenda':
      contingut = <TendaRoba partida={partida} enrere={aCasa} navegacio={navegacio.capcalera} compra={id => accio({ tipus: 'compra', id })}
        prova={id => navega('armari/' + id)} equipa={peca => desaAspecte({ ...partida.aspecte, [peca.ranura]: peca.id })}
        registraDonacio={a('donacio/demo')}/>
      break
    case 'jocs':
      contingut = <Vestíbul partida={partida} enrere={aCasa} navega={navega} navegacio={navegacio.capcalera}/>
      break
    case 'apren':
    case 'llico':
      contingut = pagina === 'llico' && llico
        ? <Llico key={llico.id} llico={llico} registre={partida.lliçons[llico.id]} aspecte={partida.aspecte}
          desaResultat={(id, puntuacio) => accio({ tipus: 'lliço', id, puntuacio })}
          obrir={obreLlico} enrere={alCami}/>
        : <Cami partida={partida} obrir={obreLlico} enrere={aJocs}/>
      break
    case 'cursa':
      contingut = <SobreRodes partida={partida} accio={accio} iniciaJoc={iniciaJoc} descansa={aCasa} enrere={aJocs}/>
      break
    case 'skyjump':
    case 'waterhop':
      contingut = <JocSalt key={pagina} joc={pagina} partida={partida} accio={accio} iniciaJoc={iniciaJoc} descansa={aCasa} enrere={aJocs}/>
      break
    case 'social':
      contingut = <Comunitat partida={partida} enrere={aCasa} navegacio={navegacio.capcalera} vota={id => accio({ tipus: 'vot', id })}/>
      break
    case 'objectius':
      contingut = <Objectius partida={partida} enrere={aCasa} navegacio={navegacio.capcalera} donacio={a('donacio/reptes')}
        completa={id => accio({ tipus: 'objectiu', id })}/>
      break
    case 'donacio':
      contingut = <Donacio partida={partida} demoInicial={detall === 'demo'}
        enrere={detall === 'reptes' ? a('objectius') : detall === 'demo' ? a('botiga') : aCasa}
        registra={codi => accio({ tipus: 'donacio', codi })}/>
      break
    case 'ajustos':
      contingut = <Ajustos partida={partida} enrere={aCasa} canviaSons={canviaSons} desaNom={nom => accio({ tipus: 'nom', nom })}
        reinicia={() => { aturaSons(); accio({ tipus: 'reinicia' }); navega('habitacio') }}/>
      break
    default:
      contingut = Object.hasOwn(JOCS_NOUS, pagina)
        ? <JocNou key={pagina} joc={pagina} partida={partida} accio={accio} iniciaJoc={iniciaJoc} descansa={aCasa} enrere={aJocs}/>
        : <Habitacio ref={casa} partida={partida} cuida={cuida} navega={navega} navegacio={navegacio.capcalera} rebostInicial={detall === 'rebost'}/>
  }

  return <div className={'app app--' + pagina + (immersiva ? ' app--immersiva' : '')}>
    {!minijoc && <EstatJoc key={pagina} partida={partida} botiga={a('botiga')} ajustos={a('ajustos')}
      rebost={() => pagina === 'habitacio' ? casa.current?.obreRebost() : navega('mercat')} canviaSons={canviaSons}/>}
    <main key={'pantalla/' + vista} className={'pantalla' + (navegacio.capcalera ? ' pantalla--lateral' : '') + (entrada ? ' pantalla--entra-' + (entrada > 0 ? 'dreta' : 'esquerra') : '')}
      {...navegacio.gestos}>{contingut}</main>
    <CelebracioNivell partida={partida} accepta={() => accio({ tipus: 'nivellVist' })}/>
  </div>
}
