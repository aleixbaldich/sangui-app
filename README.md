# Sangui

Sangui és un joc web en català per aprendre sobre la donació de sang. El disseny parteix del [prototip de Figma](https://www.figma.com/design/85hnaE1CHxjgDcQ5WBpSSI?node-id=3-2031) de l’equip Vicoo.

## Engegar el projecte

Cal Node.js 22.12 o posterior compatible amb Vite. Des de la carpeta del projecte:

```powershell
npm.cmd ci
npm.cmd run dev
```

Obre l’adreça local que indiqui Vite. A macOS o Linux, fes servir `npm` en aquestes ordres.

La [landing del projecte](landing.html) es pot obrir amb `/landing.html`. El joc continua a l’arrel i conserva els enllaços directes a les pantalles. `npm.cmd run build` genera les dues entrades dins de `dist/`.

## Campanya i presentació

- [Dos cartells A3 per imprimir](materials/cartells-sangui.pdf), un per presentar el projecte i un per convidar a consultar els punts de donació.
- [Diapositiva final editable](materials/sangui-propers-passos.pptx) amb el pressupost orientatiu del pilot i els passos per portar-lo a producció.
- La missió principal **Dona sang** obre els punts oficials i un recordatori opcional. La data introduïda es desa en aquest navegador i es pot esborrar des del recordatori. El compte es basa en els dos mesos mínims del Banc de Sang per a la sang sencera. L’Àrea Privada del donant permet consultar la data personal.

## Què es pot provar

- La interfície té escenes planes, objectes tocables, peces a l’armari, prestatges a la botiga i insígnies als Reptes.
- Les pantalles principals formen una fila: **Armari → Tenda de roba → Mercat → Casa → Jocs → Reptes → Social**. Canvia de sala amb les fletxes superiors o lliscant horitzontalment sobre l’escena. Als extrems només hi ha la fletxa que permet continuar; la fila no dona la volta. La mascota conserva les carícies i els formularis, diàlegs, quiz i minijocs mantenen els seus gestos. Les pantalles secundàries tenen retorn a la pantalla corresponent.
- La franja superior mostra el saldo de sang virtual, tres indicadors i l’estrella de nivell. Toca els indicadors per veure els percentatges exactes, controlar els sons o obrir Ajustos. Toca el saldo per anar a la botiga.
- A **Aprèn** les sis unitats formen un camí vertical continu amb les 18 lliçons. Es desbloquegen en ordre; pots repetir les superades. En tornar-hi, l’app et situa a la següent lliçó pendent quan ja has arribat a la segona unitat. La fletxa de retorn continua visible mentre fas scroll.
- El **fons estrellat** és una habitació de tons blaus amb estrelles de diverses mides i constel·lacions. La foscor de dormir ocupa tota l’escena amb qualsevol fons; la làmpada continua accessible per despertar-lo.

- En donar aigua, en Sangui acosta l'ampolla a la boca i beu; en donar-li una poma o un entrepà, el menjar es consumeix amb mossegades i molles. L'animació dura 2,2 segons. Una acció consumeix una sola unitat, encara que premis ràpidament. Donar des del rebost tanca el diàleg per mostrar l'animació. Les animacions respecten la preferència de moviment reduït.
- Hi ha 8 nivells, amb llindars acumulats de 0, 50, 120, 220, 360, 550, 800 i 1.100 XP. Superar una lliçó nova dona 30 XP, completar un Plasma Puzzle 10 XP, arribar a la meta d'una cursa 15 XP, completar una missió 60 XP i registrar la donació de prova 100 XP. Les lliçons, missions i donació donen XP una vegada; els jocs, per partida guanyada i recollida. Comprar, consumir, acariciar, parlar o descansar no dona XP. Les gotes continuen sent l'única moneda.
- Toca l’estrella de nivell per veure el progrés i els propers accessoris. Al nivell 2 s'obren les flors i el bosc; al 3, les ulleres estrella i la dessuadora lila; al 4, el barret de copa i la platja; al 5, la corona; al 6, les ales; al 7, la capa; al 8, el fons de nit. S'han de comprar amb gotes. Els objectes comprats abans de l'actualització continuen disponibles.
- Les partides anteriors reben l'experiència corresponent a les lliçons superades, els minijocs guanyats, les missions i la donació ja registrades. Es conserven les gotes i tot l'inventari. La pujada de nivell es mostra després de tancar altres diàlegs i no es repeteix en recarregar un cop acceptada.

- Compra aigua (3 gotes, +50% d'hidratació), pomes (5 gotes, +40% d'alimentació), entrepans (8 gotes, +70%) i begudes energètiques (15 gotes, +50% d'energia) al **Mercat**. Les compres van al rebost; comprar no consumeix l’objecte. Toca Aigua/Menjar a Casa per obrir el rebost o consumir una cura disponible. Quan falta energia, els indicadors superiors ofereixen **Beguda energètica**, que obre directament el rebost de Casa. Dona-la des del rebost: se’n consumeix una unitat i l’energia arriba com a màxim a 100, sense donar XP. Dormir continua recuperant energia gratuïtament. L'alimentació baixa un punt cada deu minuts; tenir gana o set no bloqueja els jocs ni els quiz.
- Toca o acaricia en Sangui arrossegant el dit per veure'l reaccionar amb cors. Les carícies l'alegren i no donen gotes ni energia.
- Toca **Parlar**, permet el micròfon i digues una frase. Toca **Repetir** per sentir-la amb una veu més aguda; la gravació s'atura sola als vuit segons. Es pot cancel·lar en qualsevol moment. El micròfon es tanca en acabar, adormir en Sangui, canviar de pantalla o amagar la pestanya. L'àudio es processa només al dispositiu, no s'envia ni es desa. Requereix HTTPS o localhost i un navegador amb MediaRecorder; si es denega el permís, les altres funcions continuen accessibles.
- Casa mostra controls visuals i l’avís de descans només quan té poca energia o dorm. Els objectius són a Reptes; toca una insígnia per llegir els detalls i confirmar l’acció.
- Dona aigua a en Sangui i posa'l a dormir amb la làmpada de la cantonada superior dreta de l'habitació. Apaga-la perquè dormi i encén-la per despertar-lo. L'aigua recupera hidratació, però no energia. La hidratació baixa un punt cada cinc minuts.
- Dormir recupera 5 punts d'energia per minut (20 minuts del 0 al 100), també amb l'app tancada. Pots despertar-lo en qualsevol moment i conservar l'energia recuperada. Continua dormint fins que el despertis, encara que arribi al 100%.
- Cada intent dels minijocs costa 10 punts d'energia. El cost es descompta en començar, inclosos els reintents, i no durant la partida. Pots acabar un intent ja començat amb l’energia baixa. Cal estar despert per començar els minijocs.
- Els quiz, el camí del coneixement, els objectius solidaris i la informació de donació continuen accessibles mentre dorm o té poca energia.
- En Sangui canvia d'expressió quan té set, gana, son, està avorrit, content o dormint. S'avorreix després de quatre hores sense jugar, fer quiz o rebre carícies; una mica d'aigua, jugar o superar un quiz l'alegren durant quinze minuts, si està descansat i hidratat.
- Els sons suaus de dormir i despertar estan desactivats inicialment. Activa’ls tocant els indicadors superiors o a Ajustos. La preferència es desa; obrir l'app no reprodueix cap so automàticament.
- La **Tenda de roba** té 26 accessoris comprables amb gotes de sang virtuals. També es fan servir per a les millores del garatge. Inclou barrets, gorres, boines, ulleres, dessuadores de colors variats, ales, una capa i fons de bosc, platja, muntanya i nit. Compra’ls, equipa’ls i combina’ls a l’armari. Els canvis es veuen al personatge i a l’escenari.
- Entra a **Jocs → Camí del coneixement**. Hi ha 6 unitats, 18 lliçons i 54 preguntes. Cada lliçó s’aprova amb dos encerts de tres. El primer aprovat dona 10 gotes i obre el node següent. Les partides amb les sis lliçons anteriors superades continuen des de la primera lliçó nova.
- Condueix a **Sangui sobre rodes**. Mantén premuda la dreta per accelerar i l’esquerra per frenar o anar enrere. També pots fer servir les fletxes ← → o A/D. Els rellotges afegeixen cinc segons i el garatge desa els terrenys i les millores.
- A **Plasma Puzzle**, memoritza les cartes abans que es tapin. Els taulers tenen cada cop més parelles i menys temps de memòria. La primera parella incorrecta acaba la partida.
- A **Sky Jump**, en Sangui rebota automàticament. Mantén el dit al costat esquerre o dret del cel per moure’l i arrossega’l cap a l’altre costat per canviar de direcció. També pots fer servir els botons o les tecles ← → / A D. Cada núvol nou suma un punt, pots travessar els laterals i es generen núvols mentre puges. Al **tram 8** (70 punts) les plataformes s’allunyen en ziga-zaga i es trenquen al primer rebot. Al **tram 9** (80 punts) es fan encara més estretes i separades, amb núvols mòbils i d’un sol ús.
- A **Water Hop**, salta al nenúfar següent amb els tres botons o amb ← ↑ → / A W D (espai també salta recte). El nenúfar amb flor indica el següent. El joc és infinit: es generen nous nenúfars i cada salt suma un punt al rècord. El temps per decidir comença a 3,2 segons i disminueix a cada salt, acostant-se a mig segon. La barra i el cronòmetre mostren el temps disponible; si s’esgota o saltes a l’aigua, acaba l’intent. La ruta canvia en cada intent i només es mantenen en memòria els nenúfars propers.
- Els dos jocs de salts guarden el rècord i acaben quan caus. Cada punt de Sky Jump o salt correcte de Water Hop es converteix en una gota; cada bloc de cinc dona 5 XP, fins a 30 XP per intent. Els premis es registren una sola vegada per intent. Els jocs es poden pausar i es posen en pausa si canvies de pestanya o la finestra perd el focus. Reprendre no gasta energia. Els rècords antics de Sky Jump en metres es reinicien perquè la nova puntuació és en núvols; els rècords de Water Hop i la resta de progrés es conserven.
- A **Rebost exprés**, toca un carril per recollir les provisions que cauen. La velocitat i els entrebancs augmenten. Perdre una provisió acaba la partida.
- A **Codi de llums**, memoritza seqüències més llargues i ràpides. La primera resposta incorrecta acaba la partida.
- A **Circuit de llum**, gira les peces del tauler per fer arribar l’energia del llamp a l’estrella. Tens un límit de girs a cada tauler.
- A **Òrbita estel·lar**, prem quan l’estrella entri a la zona daurada. Es mou més ràpid i la zona s’estreny a cada encert. La primera errada acaba la partida.
- A **Camins de colors**, uneix parelles iguals i cobreix el tauler abans que s’acabi el temps. El tauler creix de 4 × 4 a 6 × 6 i, a les rondes avançades, hi ha més parelles i menys temps per casella.
- El **Sudoku** genera graelles de 9 × 9 amb solució única i cada cop menys pistes. Toca una casella i escriu el número amb el teclat de pantalla o les tecles 1–9. Un número incorrecte acaba l’intent.
- A **Mosaic lliscant**, mou les peces cap a la casella buida. Els taulers creixen de 3 × 3 a 5 × 5 i la partida acaba si et quedes sense moviments.
- Aquests minijocs de rècord continuen generant rondes mentre les superes. En acabar, la partida desa el rècord complet i calcula el premi, amb un màxim de 25 gotes i 30 XP per intent per als minijocs de rondes.
- Vota un personatge fictici a la passarel·la i comprova el recompte.
- Prova el registre simulat d’una donació amb el codi `SANGUI-DEMO`. Dona 1.500 gotes i equipa una insígnia exclusiva, una sola vegada. Les partides amb una donació registrada abans de l’actualització reben el premi en carregar-se.
- Completa els objectius solidaris a **Reptes**. Resoldre un dubte amb informació oficial dona 125 gotes, compartir una campanya en dona 150, convidar algú en dona 200, ajudar a preparar una visita en dona 250, acompanyar algú en dona 300 i organitzar una visita en grup en dona 400. Cada premi es recull una vegada amb confirmació.
- Les partides noves comencen amb 60 gotes. Plasma Puzzle dona 15 gotes. La cursa dona 10 gotes per arribar a la meta i una per cada gota recollida, fins a 27 en total. El saldo antic es converteix en gotes amb una equivalència d’1 a 1. Es conserven les compres, l’aspecte i el progrés.
- **Reiniciar partida** a Ajustos crea una partida al nivell 1, amb hidratació, alimentació i energia al 100%, només els objectes inicials i la dessuadora blava equipada. Elimina les compres, el barret de llana, els accessoris equipats, els quiz fets, les missions, els rècords i el registre de donació de prova. Totes les lliçons queden pendents i la primera disponible; no s’obren totes alhora.
- Quan superes un quiz, completes un minijoc, registres una donació de demostració o compleixes una missió, s’obre una felicitació per compartir l’assoliment. Pots tancar-la i continuar. A Social també hi ha un botó per convidar altres persones a jugar.
- La finestra prepara el missatge per a les apps del dispositiu, WhatsApp o X. També el pots copiar. La cancel·lació de la compartició conserva el resultat. Les accions de compartir no afegeixen premis ni marquen missions com a completades.
- En un domini públic, el missatge inclou un enllaç al camí del coneixement. En local, prepara el text sense incloure una adreça privada o de localhost.

La partida es desa en aquest navegador. La passarel·la, els imports i el registre de donació són de demostració. Els objectius solidaris es registren amb la confirmació de l’usuari. L’app fa servir dades locals i no està integrada amb els sistemes del Banc de Sang. Les explicacions del qüestionari enllacen a les fonts oficials.

## Comprovacions

```powershell
node --test src/*.test.js
npm.cmd run lint
npm.cmd run build
```
