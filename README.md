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

- Dona aigua a en Sangui i ajuda’l a recuperar energia.
- La botiga té 14 objectes comprables. Inclou barrets, ulleres, dessuadores de colors, ales, una capa i fons de bosc, platja i nit. Compra’ls, equipa’ls i combina’ls a l’armari. Els canvis es veuen al personatge i a l’escenari.
- Entra a **Jocs → Camí del coneixement**. Hi ha 6 unitats, 18 lliçons i 54 preguntes. Cada lliçó s’aprova amb dos encerts de tres. El primer aprovat dona 10 monedes i obre el node següent. Les partides amb les sis lliçons anteriors superades continuen des de la primera lliçó nova.
- Condueix a **Sangui sobre rodes**. Mantén premuda la dreta per accelerar i l’esquerra per frenar o anar enrere. També pots fer servir les fletxes ← → o A/D. Els rellotges afegeixen cinc segons i el garatge desa els terrenys i les millores.
- Descobreix les sis parelles de **Plasma Puzzle** i recull el premi quan acabis.
- Vota un personatge fictici a la passarel·la i comprova el recompte.
- Prova el registre simulat d’una donació amb el codi `SANGUI-DEMO`. Dona 1.500 monedes i equipa una insígnia exclusiva, una sola vegada. Les partides amb una donació registrada abans de l’actualització reben el premi en carregar-se.
- Completa **Objectius solidaris**, accessible des de l’habitació, Social i Jocs. Compartir una campanya dona 150 monedes, convidar algú en dona 200, ajudar a preparar una visita en dona 250 i acompanyar algú en dona 300. Cada premi es recull una vegada amb confirmació.
- Les partides noves comencen amb 60 monedes. Plasma Puzzle dona 15 monedes. La cursa dona 10 monedes per arribar a la meta i una per cada moneda recollida, fins a 27 en total. Es conserva el saldo de les partides anteriors.

La partida es desa en aquest navegador. La passarel·la, els imports i el registre de donació són de demostració. Els objectius solidaris es registren amb la confirmació de l’usuari. L’app fa servir dades locals i no està integrada amb els sistemes del Banc de Sang. Les explicacions del qüestionari enllacen a les fonts oficials.

## Comprovacions

```powershell
npm.cmd run lint
npm.cmd run build
```
