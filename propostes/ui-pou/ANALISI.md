# Sangui: proposta visual a partir de les captures de Pou

## Abast

Estudi de la UI actual i de les 18 captures de `captures_pou`. La sang virtual, els preus, l’XP i les regles de la partida continuen sent els del projecte. Aquest prototip està separat de `src`: no substitueix l’aplicació, no llegeix `localStorage` i no desa cap canvi a la partida real. Les quantitats i els estats que s’hi veuen són dades de mostra.

La mascota i les icones provenen dels SVG actuals de Sangui. No s’han reutilitzat il·lustracions de Pou ni s’ha redibuixat el personatge.

## Què fa que la UI actual sembli generada amb una plantilla

La valoració estètica és una interpretació del disseny, no una afirmació sobre qui ha creat cada element.

- Es repeteix la mateixa estructura de contenidor arrodonit, títol, text, recompensa i botó en activitats molt diferents.
- La capçalera, la barra de nivell, les accions, el registre de donació i el menú inferior competeixen amb l’escena. Molts elements tenen fons, vora, ombra i degradat propis.
- Les pantalles de botiga i jocs dediquen molt espai a una il·lustració de benvinguda abans de mostrar els productes o les activitats.
- Les descripcions expliquen accions que es podrien comunicar amb un objecte recognoscible. Aigua, poma o dessuadora no necessiten una targeta sencera per ser identificables.
- Els textos de saldo, cost, premi i estat es repeteixen en diverses zones. El menú dels jocs acaba funcionant com una llista de fitxes.
- Diversos accessoris queden petits dins de la seva targeta. La personalització té menys protagonisme que els marcs que l’envolten.

## Què aporten les captures de Pou

- Un escenari continu, amb molt espai lliure i la mascota com a protagonista.
- Estat i saldo en una franja petita, sempre al mateix lloc.
- Accions representades amb objectes grans: làmpada, micròfon, menjar, armari o botiga.
- Un color de fons identifica cada espai.
- Catàlegs que mostren directament els dibuixos i els noms. Les caixes no són el recurs principal per organitzar-los.
- Preus, quantitats i bloquejos al costat de l’acció corresponent.
- Ajudes que s’obren expressament.

No traslladaria les seves franges publicitàries, la tipografia amb contorns tan gruixuts, les opcions de compra amb diners reals ni la seva quantitat de categories. Sangui té un abast i una identitat propis.

## Direcció proposada

Escenes planes de color, contorns coherents amb els SVG actuals, espais amplis i controls sense caixes de fons. S’han retirat els degradats de la interfície i les ombres difuses. Es reserva un petit relleu per a les accions de confirmar o comprar.

| Pantalla | Canvi proposat | Què es mantindria en integrar-la |
| --- | --- | --- |
| Casa | Mascota més gran, làmpada real dins l’escena, aigua/menjar/micròfon com a objectes tocables | Cures, carícies, veu, descans, inventari i estats |
| Armari | Mascota visible, categories amb icones i peces soltes; confirmació amb una marca | Ranures, combinacions, propietat i desat d’aspecte |
| Botiga | Prestatges amb producte, nom, efecte, quantitat i un botó de compra curt | Mateixos preus i comprovacions; comprar continua afegint al rebost |
| Jocs | Il·lustració i nom com a entrada directa; les regles s’obren quan cal | Mateixos jocs, costos d’energia i premis |
| Aprèn | Una unitat per vista, tres nodes i un camí; canvi d’unitat amb fletxes | Les 6 unitats, les 18 lliçons, els bloquejos i el progrés |
| Reptes | Sis insígnies amb un nom curt i el premi; detall només en tocar | Text complet, confirmació personal i recompensa única |
| Social | Tres personatges sobre el podi, vot al costat de cada candidat | Dades fictícies, límit de vot i invitació voluntària |
| Donació | Codi, recompensa i una acció clara de simulació | Avís de demostració, premi únic i futura validació externa separada |
| Quiz | Pregunta i respostes sobre una superfície contínua | Correcció, explicació pedagògica i font oficial |

La proposta conserva les cinc entrades inferiors per mantenir una navegació visible. Només canvia l’etiqueta curta «Objectius» per «Reptes». Les fletxes de Casa són dreceres cap a Armari i Jocs; la resta de pantalles tenen retorn a Casa. És una adaptació dels patrons de Pou, no una còpia de la seva navegació per habitacions.

## Textos que cal mantenir

Noms breus d’acció, quantitats, preus, errors, estats que condicionen una acció i etiquetes accessibles. També s’han de mantenir les explicacions educatives, el caràcter de demostració de la donació i la comunitat, i la confirmació de les missions.

Es podrien retirar de les vistes inicials les benvingudes, els subtítols repetits i les instruccions que només són necessàries durant el primer ús. En integrar la proposta, els controls tindrien àrees tàctils d’almenys 44 px i els indicadors permetrien consultar el valor exacte.

## Prioritat d’implementació

1. Casa i controls comuns: és el canvi amb més impacte visual i es pot fer sense tocar el reductor.
2. Armari i botiga: fer protagonistes la mascota i els objectes.
3. Jocs i Reptes: retirar fitxes repetides i mostrar el detall quan l’usuari el demani.
4. Aprèn i Quiz: reduir el text de navegació mantenint el text pedagògic.
5. Social i Donació: adaptar els fluxos secundaris a la mateixa direcció visual.

## Què validar abans d’integrar

Amb 5–8 persones del públic objectiu: trobar aigua, distingir comprar de consumir, apagar la làmpada, provar/desar una peça i obrir una lliçó sense instruccions prèvies. Comprovar especialment si les icones es reconeixen, si les quantitats es llegeixen bé i si queda clar el registre simulat. A la pregunta «sembla un joc o una app de gestió?», recollir exemples concrets del que els ha fet pensar això.

La versió visual inclou navegació i algunes interaccions de mostra. Els minijocs, la veu, les recompenses i les regles completes continuen a l’app original; no s’han reimplementat aquí.

## Obrir el prototip

Des de l’arrel del projecte:

```powershell
npm.cmd run dev
```

Obrir l’adreça local que indiqui Vite amb el camí `/propostes/ui-pou/index.html`.

Taulers disponibles: `?tauler=principal`, `?tauler=activitats`, `?tauler=comunitat` i `?tauler=comparativa`. Una pantalla individual: `?pantalla=casa` (també `armari`, `botiga`, `jocs`, `apren`, `reptes`, `social`, `donacio` i `quiz`).

Les captures finals es desen a `captures/`. El fitxer `galeria.html` permet obrir-les directament sense iniciar Vite.
