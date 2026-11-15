# Sangui

Sangui és un joc web en català per aprendre sobre la donació de sang. El disseny parteix del [prototip de Figma](https://www.figma.com/design/85hnaE1CHxjgDcQ5WBpSSI?node-id=3-2031) de l’equip Vicoo.

## Engegar el projecte

Cal Node.js 22.12 o posterior compatible amb Vite. Des de la carpeta del projecte:

```powershell
npm.cmd ci
npm.cmd run dev
```

Obre l’adreça local que indiqui Vite. A macOS o Linux, fes servir `npm` en aquestes ordres.

## Què es pot provar

- La interfície segueix la proposta visual de `propostes/ui-pou`: escenes planes, objectes tocables, peces a l’armari, prestatges a la botiga i insígnies als Reptes.
- Les pantalles principals formen una fila: **Armari → Botiga → Casa → Jocs → Reptes → Social**. Canvia de sala amb les fletxes superiors o lliscant horitzontalment sobre l’escena. Als extrems només hi ha la fletxa que permet continuar; la fila no dona la volta. La mascota conserva les carícies i els formularis, diàlegs, quiz i minijocs mantenen els seus gestos. Les pantalles secundàries tenen retorn a la pantalla corresponent.
- La franja superior mostra el saldo de sang virtual, tres indicadors i l’estrella de nivell. Toca els indicadors per veure els percentatges exactes, controlar els sons o obrir Ajustos. Toca el saldo per anar a la botiga.
- A **Aprèn** les sis unitats formen un camí vertical continu amb les 18 lliçons. Es desbloquegen en ordre; pots repetir les superades. En tornar-hi, l’app et situa a la següent lliçó pendent quan ja has arribat a la segona unitat. La fletxa de retorn continua visible mentre fas scroll.
- El **fons estrellat** és una habitació de tons blaus amb estrelles de diverses mides i constel·lacions. La foscor de dormir ocupa tota l’escena amb qualsevol fons; la làmpada continua accessible per despertar-lo.

- En donar aigua, en Sangui acosta l'ampolla a la boca i beu; en donar-li una poma o un entrepà, el menjar es consumeix amb mossegades i molles. L'animació dura 2,2 segons. Una acció consumeix una sola unitat, encara que premis ràpidament. Donar des del rebost tanca el diàleg per mostrar l'animació. Les animacions respecten la preferència de moviment reduït.
- Hi ha 8 nivells, amb llindars acumulats de 0, 50, 120, 220, 360, 550, 800 i 1.100 XP. Superar una lliçó nova dona 30 XP, completar un Plasma Puzzle 10 XP, arribar a la meta d'una cursa 15 XP, completar una missió 60 XP i registrar la donació de prova 100 XP. Les lliçons, missions i donació donen XP una vegada; els jocs, per partida guanyada i recollida. Comprar, consumir, acariciar, parlar o descansar no dona XP. Les gotes continuen sent l'única moneda.
- Toca l’estrella de nivell per veure el progrés i els propers accessoris. Al nivell 2 s'obren les flors i el bosc; al 3, les ulleres estrella i la dessuadora lila; al 4, el barret de copa i la platja; al 5, la corona; al 6, les ales; al 7, la capa; al 8, el fons de nit. S'han de comprar amb gotes. Els objectes comprats abans de l'actualització continuen disponibles.
- Les partides anteriors reben l'experiència corresponent a les lliçons superades, els minijocs guanyats, les missions i la donació ja registrades. Es conserven les gotes i tot l'inventari. La pujada de nivell es mostra després de tancar altres diàlegs i no es repeteix en recarregar un cop acceptada.

- Compra aigua (3 gotes, +50% d'hidratació), pomes (5 gotes, +40% d'alimentació) i entrepans (8 gotes, +70%) a **Botiga → Cures** o tocant Aigua/Menjar a l'habitació. Les compres van al rebost i es consumeixen amb Donar o amb les icones de l'habitació. Cap cura dona energia. L'alimentació baixa un punt cada deu minuts; tenir gana o set no bloqueja els jocs ni els quiz.
- Toca o acaricia en Sangui arrossegant el dit per veure'l reaccionar amb cors. Les carícies l'alegren i no donen gotes ni energia.
- Toca **Parlar**, permet el micròfon i digues una frase. Toca **Repetir** per sentir-la amb una veu més aguda; la gravació s'atura sola als vuit segons. Es pot cancel·lar en qualsevol moment. El micròfon es tanca en acabar, adormir en Sangui, canviar de pantalla o amagar la pestanya. L'àudio es processa només al dispositiu, no s'envia ni es desa. Requereix HTTPS o localhost i un navegador amb MediaRecorder; si es denega el permís, les altres funcions continuen accessibles.
- Casa mostra controls visuals i l’avís de descans només quan té poca energia o dorm. Els objectius són a Reptes; toca una insígnia per llegir els detalls i confirmar l’acció.
- Dona aigua a en Sangui i posa'l a dormir amb la làmpada de la cantonada superior dreta de l'habitació. Apaga-la perquè dormi i encén-la per despertar-lo. L'aigua recupera hidratació, però no energia. La hidratació baixa un punt cada cinc minuts.
- Dormir recupera 5 punts d'energia per minut (20 minuts del 0 al 100), també amb l'app tancada. Pots despertar-lo en qualsevol moment i conservar l'energia recuperada. Continua dormint fins que el despertis, encara que arribi al 100%.
- Cada intent de Sangui sobre rodes, Plasma Puzzle, Sky Jump i Water Hop costa 10 punts d'energia. El cost es descompta en començar, inclosos els reintents, i no durant la partida. Pots acabar un intent ja començat encara que el marcador hagi arribat a zero. Cal estar despert per començar els minijocs.
- Els quiz, el camí del coneixement, els objectius solidaris i la informació de donació continuen accessibles mentre dorm o té poca energia.
- En Sangui canvia d'expressió quan té set, gana, son, està avorrit, content o dormint. S'avorreix després de quatre hores sense jugar, fer quiz o rebre carícies; una mica d'aigua, jugar o superar un quiz l'alegren durant quinze minuts, si està descansat i hidratat.
- Els sons suaus de dormir i despertar estan desactivats inicialment. Activa’ls tocant els indicadors superiors o a Ajustos. La preferència es desa; obrir l'app no reprodueix cap so automàticament.
- La secció Estil de la botiga té 14 accessoris comprables amb gotes de sang virtuals. També es fan servir per a les millores del garatge. Inclou barrets, ulleres, dessuadores de colors, ales, una capa i fons de bosc, platja i nit. Compra’ls, equipa’ls i combina’ls a l’armari. Els canvis es veuen al personatge i a l’escenari.
- Entra a **Jocs → Camí del coneixement**. Hi ha 6 unitats, 18 lliçons i 54 preguntes. Cada lliçó s’aprova amb dos encerts de tres. El primer aprovat dona 10 gotes i obre el node següent. Les partides amb les sis lliçons anteriors superades continuen des de la primera lliçó nova.
- Condueix a **Sangui sobre rodes**. Mantén premuda la dreta per accelerar i l’esquerra per frenar o anar enrere. També pots fer servir les fletxes ← → o A/D. Els rellotges afegeixen cinc segons i el garatge desa els terrenys i les millores.
- Descobreix les sis parelles de **Plasma Puzzle** i recull el premi quan acabis.
- A **Sky Jump**, en Sangui rebota automàticament. Mantén els botons d’esquerra/dreta o les tecles ← → / A D per aterrar als núvols i arribar a 1.200 m. Pots travessar els laterals. Les plataformes es fan més petites a mesura que puges; tens 100 segons.
- A **Water Hop**, salta al nenúfar següent amb els tres botons o amb ← ↑ → / A W D (espai també salta recte). El nenúfar amb flor indica el següent. Salta abans que la barra de temps s’esgoti; cal travessar 24 nenúfars. La ruta canvia en cada intent.
- Els dos jocs nous guarden el rècord encara que perdis. Superar-los afegeix automàticament 20 gotes i 15 XP una sola vegada per intent. Es poden pausar, i es posen en pausa si canvies de pestanya o la finestra perd el focus. Reprendre no gasta energia. Els desats antics reben els comptadors nous sense perdre el progrés.
- Vota un personatge fictici a la passarel·la i comprova el recompte.
- Prova el registre simulat d’una donació amb el codi `SANGUI-DEMO`. Dona 1.500 gotes i equipa una insígnia exclusiva, una sola vegada. Les partides amb una donació registrada abans de l’actualització reben el premi en carregar-se.
- Completa els objectius solidaris a **Reptes**. Resoldre un dubte amb informació oficial dona 125 gotes, compartir una campanya en dona 150, convidar algú en dona 200, ajudar a preparar una visita en dona 250, acompanyar algú en dona 300 i organitzar una visita en grup en dona 400. Cada premi es recull una vegada amb confirmació.
- Les partides noves comencen amb 60 gotes. Plasma Puzzle dona 15 gotes. La cursa dona 10 gotes per arribar a la meta i una per cada gota recollida, fins a 27 en total. El saldo antic es converteix en gotes amb una equivalència d’1 a 1. Es conserven les compres, l’aspecte i el progrés.
- Quan superes un quiz, completes un minijoc, registres una donació de demostració o compleixes una missió, s’obre una felicitació per compartir l’assoliment. Pots tancar-la i continuar. A Social també hi ha un botó per convidar altres persones a jugar.
- La finestra prepara el missatge per a les apps del dispositiu, WhatsApp o X. També el pots copiar. La cancel·lació de la compartició conserva el resultat. Les accions de compartir no afegeixen premis ni marquen missions com a completades.
- En un domini públic, el missatge inclou un enllaç al camí del coneixement. En local, prepara el text sense incloure una adreça privada o de localhost.

La partida es desa en aquest navegador. La passarel·la, els imports i el registre de donació són de demostració. Els objectius solidaris es registren amb la confirmació de l’usuari. L’app fa servir dades locals i no està integrada amb els sistemes del Banc de Sang. Les explicacions del qüestionari enllacen a les fonts oficials.

## Comprovacions

```powershell
node --test src/navegacio.test.js src/salts.test.js
npm.cmd run lint
npm.cmd run build
```
