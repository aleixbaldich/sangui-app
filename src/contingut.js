export const BANC = 'https://www.bancsang.net/ca/'
export const INFORMACIO_DONACIO = `${BANC}donacions/sang/`
export const PUNTS_DONACIO = `${INFORMACIO_DONACIO}on/`
export const AREA_DONANT = `${BANC}area-privada-donant/`
export const format = new Intl.NumberFormat('ca')
export const PREMI_DONACIO = 1500
export const PREMI_LLICO = 10
export const PREMIS_JOC = { cursa: 10, puzle: 15, skyjump: 1, waterhop: 1 }
export const VALOR_GOTA_CIRCUIT = 1
export const GOTES_INICIALS = 60
export const INSIGNIA_DONANT = 'insignia'
export const OBJECTIUS_SOLIDARIS = [
  {
    id: 'resoldubtes', nom: 'Ajuda a resoldre un dubte', premi: 125, icona: 'cor',
    descripcio: 'Busca amb una altra persona la resposta a un dubte sobre la donació al web oficial del Banc de Sang.',
    confirmacio: 'He ajudat algú a trobar informació oficial per resoldre un dubte.',
  },
  {
    id: 'comparteix', nom: 'Fes córrer una campanya', premi: 150, icona: 'social',
    descripcio: 'Comparteix una campanya del Banc de Sang amb el teu grup d’amics, de classe o de feina.',
    confirmacio: 'He compartit una campanya amb altres persones.',
  },
  {
    id: 'convida', nom: 'Convida algú a donar', premi: 200, icona: 'cor',
    descripcio: 'Parla amb una persona sobre la donació i convida-la a consultar una campanya.',
    confirmacio: 'He convidat una persona a informar-se i a donar.',
  },
  {
    id: 'prepara', nom: 'Prepareu la visita', premi: 250, icona: 'rellotge',
    descripcio: 'Ajuda algú a trobar un punt de donació i a organitzar la seva visita.',
    confirmacio: 'He ajudat una persona a preparar la seva visita.',
  },
  {
    id: 'acompanya', nom: 'Acompanya algú a donar', premi: 300, icona: 'sang',
    descripcio: 'Acompanya una persona al punt de donació i fes-li costat durant la visita.',
    confirmacio: 'He acompanyat una persona al punt de donació.',
  },
  {
    id: 'mobilitza', nom: 'Mobilitza el teu grup', premi: 400, icona: 'social',
    descripcio: 'Organitza amb el teu grup d’amics o de classe una visita a una campanya de donació.',
    confirmacio: 'He ajudat el meu grup a organitzar una visita a una campanya.',
  },
]
export const PREPARACIO = `${BANC}donacions/sang/abans-de-donar/`
const PREGUNTES = `${BANC}preguntes-frequents/cat/54/sang`
const MITES = `${BANC}noticies/1636/7-falses-creences-que-impedeixen-donar-sang`
const PLASMA = `${BANC}preguntes-frequents/cat/55/plasma`
const GUIA = 'https://www.bancsang.net/media/upload/arxius/empresa/Guia_APS_CAT_24_int.pdf'
const GRUPS = `${BANC}noticies/179/grups-sanguinis-multitudinaris-labo-lrh`
const RHD = `${BANC}productes-serveis/proves-laboratori/cataleg/99/grup-abo-rho-d`
const CONEIX_PLASMA = `${BANC}donacions/plasma/que-es-el-plasma/`
const PLAQUETES = `${BANC}productes-serveis/sang/components-sanguinis/6/concentrat-de-plaquetes-de-donant-unic`
const DUBTES = `${BANC}preguntes-frequents/`
const DONAR = `${BANC}donacions/sang/`
const ON_DONAR = `${BANC}donacions/sang/on/`
const DIFUSIO = `${BANC}noticies/4549/no-pots-donar-sang-pots-ajudar-millorar-donacions-lestiu`
const ACOMPANYAR = `${BANC}noticies/5161/ajudeu-nos-tenir-mes-persones-imprescindibles-que-donin-sang`
const PACIENTS = `${BANC}noticies/8650/tram-i-el-banc-de-sang-i-teixits-impulsen-la-desena-edicio-del-tramvida`
const CADUCITAT = `${BANC}noticies/8607/nova-campanya-de-donacio-de-sang-a-montserrat-coincidint-amb-el-mil-lenari`
const SANG_RARA = `${BANC}donacions/sang/donacions-especials/sang-de-fenotips-rars/`

export const UNITATS = [
  { nom: 'Descobreix la donació', resum: 'Els primers passos per donar sang amb confiança.', icona: 'sang' },
  { nom: 'Segueix la gota', resum: 'Què passa després i per què cada donació compta.', icona: 'trofeu' },
  { nom: 'La sang per dins', resum: 'Grups sanguinis, plasma i plaquetes.', icona: 'sang' },
  { nom: 'De la bossa a l’hospital', resum: 'Descobreix el recorregut i les necessitats dels pacients.', icona: 'rellotge' },
  { nom: 'Dona amb confiança', resum: 'Cures, preguntes i seguretat durant la visita.', icona: 'cor' },
  { nom: 'Fes créixer la cadena', resum: 'Acompanya, comparteix i posa a prova el que saps.', icona: 'social' },
]

export const LLICONS = [
  {
    id: 'mites', unitat: 0, nom: 'Mite o realitat?', icona: 'estrella',
    resum: 'Desmunta tres mites abans de començar.',
    preguntes: [
      { text: 'Per donar sang cal anar-hi en dejú?', opcions: ['Sí, sempre', 'No, pots haver menjat', 'Només a la tarda'], correcta: 1,
        explicacio: 'El Banc de Sang recomana haver fet un àpat normal abans de donar.', font: MITES },
      { text: 'Donar sang és un acte remunerat?', opcions: ['Sí, a totes les campanyes', 'Només la primera vegada', 'No, és un acte altruista'], correcta: 2,
        explicacio: 'El model de donació de sang a Catalunya és voluntari i altruista.', font: `${BANC}noticies/2722/plasma-model-public-altruista` },
      { text: 'On pots anar a donar sang?', opcions: ['A punts fixos i a campanyes de donació', 'Només a un únic hospital', 'Només quan hi ha una emergència'], correcta: 0,
        explicacio: 'Hi ha punts fixos i campanyes en diferents municipis. Pots consultar-los al web del Banc de Sang.', font: `${BANC}donacions/sang/` },
    ],
  },
  {
    id: 'preparacio', unitat: 0, nom: 'Abans de donar', icona: 'aigua',
    resum: 'Prepara la visita amb tres gestos senzills.',
    preguntes: [
      { text: 'Què recomana el Banc de Sang abans de la visita?', opcions: ['Evitar beure aigua', 'Hidratar-se bé', 'Fer exercici intens just abans'], correcta: 1,
        explicacio: 'Beure líquids i arribar ben hidratat forma part de la preparació.', font: PREPARACIO },
      { text: 'Què has de portar per identificar-te?', opcions: ['Un tiquet de compra', 'Una targeta de transport', 'Un document oficial d’identitat'], correcta: 2,
        explicacio: 'Porta un document oficial, com el DNI, el NIE, el passaport o el permís de conduir.', font: PREPARACIO },
      { text: 'On pots consultar els punts de donació?', opcions: ['Al web del Banc de Sang', 'Només al teu centre d’estudis', 'A la pantalla de jocs de Sangui'], correcta: 0,
        explicacio: 'Al web oficial pots consultar els punts de donació i demanar cita.', font: PREPARACIO },
    ],
  },
  {
    id: 'visita', unitat: 0, nom: 'El dia de la visita', icona: 'cor',
    resum: 'Coneix què passa quan arribes al punt de donació.',
    preguntes: [
      { text: 'Qui valora si pots donar sang aquell dia?', opcions: ['El personal sanitari a l’entrevista', 'El teu avatar', 'La persona que fa cua darrere teu'], correcta: 0,
        explicacio: 'El personal sanitari valora el teu cas durant l’entrevista prèvia.', font: PREPARACIO },
      { text: 'Per a què serveix el qüestionari previ?', opcions: ['Per triar una recompensa', 'Per conèixer aspectes de salut i hàbits rellevants', 'Per comparar puntuacions'], correcta: 1,
        explicacio: 'Les respostes ajuden el personal sanitari a valorar la seguretat de la donació.', font: PREPARACIO },
      { text: 'Què es pot comprovar abans de donar?', opcions: ['La talla de les sabates', 'La nota d’un test', 'El nivell d’hemoglobina'], correcta: 2,
        explicacio: 'La comprovació de l’hemoglobina ajuda a valorar si es pot fer la donació.', font: PREPARACIO },
    ],
  },
  {
    id: 'components', unitat: 1, nom: 'Què hi ha dins la sang?', icona: 'sang',
    resum: 'Identifica components que ajuden pacients diferents.',
    preguntes: [
      { text: 'Quin d’aquests és un component que es pot obtenir de la sang donada?', opcions: ['Plasma', 'Aigua destil·lada', 'Sal de cuina'], correcta: 0,
        explicacio: 'La sang donada es pot separar en components com el plasma, les plaquetes i els glòbuls vermells.', font: GUIA },
      { text: 'Quin component ajuda a aturar hemorràgies?', opcions: ['El cabell', 'Les plaquetes', 'Les ungles'], correcta: 1,
        explicacio: 'Les plaquetes intervenen en la coagulació i es poden utilitzar per prevenir o tractar hemorràgies.', font: GUIA },
      { text: 'En una donació només de plasma, què es reté?', opcions: ['Tota la sang', 'Els glòbuls vermells', 'El plasma'], correcta: 2,
        explicacio: 'L’equip separa i reté el plasma i retorna la resta de components al donant.', font: PLASMA },
    ],
  },
  {
    id: 'solidaritat', unitat: 1, nom: 'La cadena solidària', icona: 'social',
    resum: 'Segueix el recorregut de la donació.',
    preguntes: [
      { text: 'Per què fan falta donants?', opcions: ['Perquè la sang no es pot fabricar', 'Per desbloquejar el podi del joc', 'Perquè tots els hospitals produeixen sang'], correcta: 0,
        explicacio: 'Els tractaments que necessiten sang i plasma depenen de les donacions.', font: `${BANC}noticies/2722/plasma-model-public-altruista` },
      { text: 'Què permet separar la sang en components?', opcions: ['Canviar el grup sanguini', 'Fer servir cada component segons les necessitats dels pacients', 'Convertir-la en punts del joc'], correcta: 1,
        explicacio: 'La separació permet aprofitar els diferents components per a usos clínics diversos.', font: GUIA },
      { text: 'Quina entitat organitza la donació a Catalunya?', opcions: ['La botiga de Sangui', 'La comunitat del joc', 'El Banc de Sang i Teixits'], correcta: 2,
        explicacio: 'El Banc de Sang i Teixits és l’entitat pública responsable d’obtenir i processar la sang donada a Catalunya.', font: BANC },
    ],
  },
  {
    id: 'repte', unitat: 1, nom: 'El repte d’en Sangui', icona: 'trofeu',
    resum: 'Posa a prova tot el que has après.',
    preguntes: [
      { text: 'Si tens dubtes sobre si pots donar, què faries?', opcions: ['Preguntar-ho en un rànquing', 'Consultar el Banc de Sang o el personal sanitari', 'Decidir-ho a partir del joc'], correcta: 1,
        explicacio: 'La informació oficial i l’entrevista sanitària són els punts de referència per valorar cada cas.', font: PREGUNTES },
      { text: 'Quin ordre descriu millor l’inici d’una visita?', opcions: ['Identificació, qüestionari i entrevista', 'Joc, premi i compra', 'Donació, cita i identificació'], correcta: 0,
        explicacio: 'En arribar t’identifiques i completes els passos de valoració previs a la donació.', font: PREPARACIO },
      { text: 'Quina combinació inclou tres components de la sang?', opcions: ['Aigua, gel i sal', 'Oxigen, aire i vapor', 'Glòbuls vermells, plaquetes i plasma'], correcta: 2,
        explicacio: 'Aquests són els tres components que la guia educativa del Banc de Sang presenta després de separar una donació.', font: GUIA },
    ],
  },
  {
    id: 'grups', unitat: 2, nom: 'Quin grup tens?', icona: 'sang',
    resum: 'Coneix les classificacions ABO i Rh.',
    preguntes: [
      { text: 'Quins grups formen el sistema ABO?', opcions: ['A, B, C i D', 'A, B, AB i O', 'Positiu, negatiu i neutre'], correcta: 1,
        explicacio: 'El sistema ABO distingeix A, B, AB i O.', font: GRUPS },
      { text: 'Què acompanya sovint la lletra del teu grup sanguini?', opcions: ['Un signe positiu o negatiu per al Rh', 'La teva alçada', 'La teva edat actual'], correcta: 0,
        explicacio: 'Els resultats ABO/Rh poden ser, per exemple, A positiu o A negatiu.', font: RHD },
      { text: 'Per què és important conèixer la compatibilitat sanguínia?', opcions: ['Per decidir la quantitat d’aigua que beus', 'Per calcular quan has nascut', 'Per seleccionar sang compatible en una transfusió'], correcta: 2,
        explicacio: 'Els grups sanguinis intervenen en la compatibilitat entre donant i receptor.', font: GRUPS },
    ],
  },
  {
    id: 'plasma', unitat: 2, nom: 'El món del plasma', icona: 'aigua',
    resum: 'Descobreix la part líquida de la sang.',
    preguntes: [
      { text: 'Com és el plasma?', opcions: ['Un líquid groguenc', 'Una cèl·lula vermella', 'Un os petit'], correcta: 0,
        explicacio: 'El plasma és la part líquida de la sang i té un to groguenc.', font: CONEIX_PLASMA },
      { text: 'Què constitueix la major part del plasma?', opcions: ['Greix', 'Aigua', 'Ferro sòlid'], correcta: 1,
        explicacio: 'Aproximadament el 90% del plasma és aigua.', font: CONEIX_PLASMA },
      { text: 'Què es pot obtenir d’algunes proteïnes del plasma?', opcions: ['Nous grups sanguinis', 'Vacunes per a qualsevol malaltia', 'Medicaments per a determinats tractaments'], correcta: 2,
        explicacio: 'Del plasma s’obtenen proteïnes que es fan servir en medicaments hemoderivats.', font: CONEIX_PLASMA },
    ],
  },
  {
    id: 'plaquetes', unitat: 2, nom: 'Petites però importants', icona: 'cor',
    resum: 'Aprèn com s’obtenen i es conserven les plaquetes.',
    preguntes: [
      { text: 'En quin procés participen les plaquetes?', opcions: ['La formació dels ossos', 'La coagulació de la sang', 'La digestió dels aliments'], correcta: 1,
        explicacio: 'Les plaquetes col·laboren amb els factors de coagulació per aturar el sagnat.', font: CONEIX_PLASMA },
      { text: 'Quina caducitat indica el Banc de Sang per al concentrat de plaquetes de donant únic?', opcions: ['Cinc anys', 'Quaranta-dos mesos', 'Cinc dies'], correcta: 2,
        explicacio: 'Aquest component té una caducitat de cinc dies.', font: PLAQUETES },
      { text: 'En una donació de plaquetes per afèresi, què fa l’equip?', opcions: ['Reté les plaquetes i retorna altres components', 'Converteix els glòbuls vermells en plaquetes', 'Extreu totes les cèl·lules sense separar-les'], correcta: 0,
        explicacio: 'El separador recull les plaquetes i retorna la resta de components sanguinis.', font: PLAQUETES },
    ],
  },
  {
    id: 'recorregut', unitat: 3, nom: 'El viatge d’una bossa', icona: 'sang',
    resum: 'Segueix els components abans que arribin als pacients.',
    preguntes: [
      { text: 'Per què una donació pot ajudar pacients amb necessitats diferents?', opcions: ['Perquè tots necessiten exactament el mateix', 'Perquè es separa en components', 'Perquè la sang es pot copiar'], correcta: 1,
        explicacio: 'La separació permet destinar components a necessitats diferents.', font: PACIENTS },
      { text: 'Quin és l’objectiu principal de les analítiques de les donacions?', opcions: ['Garantir la seguretat transfusional', 'Substituir totes les revisions mèdiques', 'Calcular la puntuació del donant'], correcta: 0,
        explicacio: 'Les anàlisis de les donacions se centren en la seguretat de les transfusions.', font: DUBTES },
      { text: 'Quina dada ajuda a identificar una unitat de plaquetes?', opcions: ['El color preferit del donant', 'La talla de la roba', 'El número d’unitat de l’etiqueta'], correcta: 2,
        explicacio: 'L’etiquetatge identifica cada unitat i inclou dades com la seva caducitat.', font: PLAQUETES },
    ],
  },
  {
    id: 'reserves', unitat: 3, nom: 'Les reserves es mouen', icona: 'rellotge',
    resum: 'Entén per què les donacions calen al llarg de l’any.',
    preguntes: [
      { text: 'Per què cal renovar les reserves de sang?', opcions: ['Perquè els components caduquen', 'Perquè només es poden usar a l’hivern', 'Perquè totes les bosses es descarten cada nit'], correcta: 0,
        explicacio: 'Els components sanguinis tenen un temps limitat de conservació.', font: DIFUSIO },
      { text: 'Què pot passar amb les donacions durant les vacances?', opcions: ['Desapareix la necessitat de transfusions', 'Poden baixar pels canvis d’hàbits', 'Tots els hospitals deixen d’utilitzar sang'], correcta: 1,
        explicacio: 'Les vacances poden alterar el ritme de donacions mentre els pacients continuen necessitant sang.', font: PACIENTS },
      { text: 'Quina caducitat habitual indica el Banc de Sang per als glòbuls vermells?', opcions: ['Tres anys', 'Unes poques hores', 'Quaranta-dos dies'], correcta: 2,
        explicacio: 'Els glòbuls vermells es conserven fins a 42 dies en les condicions establertes.', font: CADUCITAT },
    ],
  },
  {
    id: 'pacients', unitat: 3, nom: 'Qui rep aquesta ajuda?', icona: 'social',
    resum: 'Posa cara a diferents necessitats de transfusió.',
    preguntes: [
      { text: 'En quin tractament poden fer falta transfusions?', opcions: ['En tots els tractaments sense excepció', 'En alguns tractaments contra el càncer', 'Només per tractar un refredat'], correcta: 1,
        explicacio: 'Alguns tractaments oncològics necessiten components sanguinis.', font: PACIENTS },
      { text: 'Les transfusions només es fan servir després d’accidents?', opcions: ['Sí, exclusivament', 'Sí, i només a la carretera', 'No, també en operacions i malalties cròniques'], correcta: 2,
        explicacio: 'Les transfusions també formen part de tractaments i intervencions programades.', font: PACIENTS },
      { text: 'Què pot necessitar una persona amb un fenotip sanguini rar?', opcions: ['Un donant amb sang compatible difícil de trobar', 'Qualsevol bossa, sense comprovar res', 'Una donació que hagi canviat de grup'], correcta: 0,
        explicacio: 'Alguns fenotips poc freqüents requereixen cercar donants compatibles específics.', font: SANG_RARA },
    ],
  },
  {
    id: 'despres', unitat: 4, nom: 'Després de donar', icona: 'aigua',
    resum: 'Repassa les recomanacions per després de la visita.',
    preguntes: [
      { text: 'Quina beguda t’ajuda a seguir la recomanació d’hidratar-te?', opcions: ['Una beguda alcohòlica', 'Aigua', 'Cap líquid fins l’endemà'], correcta: 1,
        explicacio: 'Després de donar es recomana beure líquids.', font: DONAR },
      { text: 'Què recomana el Banc de Sang sobre els esforços físics importants?', opcions: ['Evitar-los durant les 24 hores posteriors', 'Fer-los immediatament', 'Fer-los només amb el braç punxat'], correcta: 0,
        explicacio: 'S’han d’evitar els esforços importants durant les 24 hores següents.', font: DONAR },
      { text: 'Quin ambient és preferible després de donar?', opcions: ['Un lloc molt calorós', 'Un espai sense ventilació', 'Una zona fresca i ventilada'], correcta: 2,
        explicacio: 'Es recomana evitar la calor intensa.', font: DONAR },
    ],
  },
  {
    id: 'dubtes', unitat: 4, nom: 'Preguntar dona confiança', icona: 'cor',
    resum: 'Resol els dubtes amb l’equip que t’atén.',
    preguntes: [
      { text: 'Si prens medicació i tens dubtes, què és millor fer?', opcions: ['Amagar-la al qüestionari', 'Suposar que mai no té importància', 'Consultar el cas amb el Banc de Sang'], correcta: 2,
        explicacio: 'El motiu de la medicació i la situació de salut s’han de valorar.', font: `${BANC}donacions/sang/salut/295/medicaments` },
      { text: 'Qui valora la teva situació de salut el dia de la visita?', opcions: ['L’equip sanitari que t’entrevista', 'Els companys d’una classificació del joc', 'La persona que ha compartit el cartell'], correcta: 0,
        explicacio: 'L’entrevista prèvia permet valorar cada donant.', font: PREPARACIO },
      { text: 'Què convé fer amb els dubtes sobre el qüestionari?', opcions: ['Triar respostes a l’atzar', 'Demanar aclariments a l’equip sanitari', 'Copiar les respostes d’un amic'], correcta: 1,
        explicacio: 'L’equip pot aclarir les preguntes de la valoració prèvia.', font: PREPARACIO },
    ],
  },
  {
    id: 'seguretat', unitat: 4, nom: 'Decisions amb confiança', icona: 'insignia',
    resum: 'Coneix el paper de la informació i el consentiment.',
    preguntes: [
      { text: 'Pots canviar d’opinió durant el procés de donació?', opcions: ['Només després d’una altra donació', 'Només si ho autoritza un amic', 'Sí, pots canviar d’opinió'], correcta: 2,
        explicacio: 'La participació és voluntària.', font: DONAR },
      { text: 'Què cal fer amb la informació de salut del qüestionari?', opcions: ['Respondre amb sinceritat', 'Ajustar-la per aconseguir un premi', 'Ometre tot el que no recordis bé'], correcta: 0,
        explicacio: 'La valoració prèvia necessita informació de salut i hàbits rellevant.', font: PREPARACIO },
      { text: 'Les analítiques de donació substitueixen una revisió mèdica general?', opcions: ['Sí, revisen qualsevol problema de salut', 'No, tenen un objectiu de seguretat transfusional', 'Sí, i també substitueixen les visites futures'], correcta: 1,
        explicacio: 'Aquestes anàlisis estan orientades a la seguretat dels components donats.', font: DUBTES },
    ],
  },
  {
    id: 'acompanya', unitat: 5, nom: 'Un bon acompanyant', icona: 'social',
    resum: 'Ajuda una persona a fer el primer pas.',
    preguntes: [
      { text: 'Com pots donar suport a algú que hi va per primera vegada?', opcions: ['Acompanyant-lo i escoltant els seus dubtes', 'Prometent-li que serà apte', 'Responent el qüestionari per ell'], correcta: 0,
        explicacio: 'Acompanyar una persona que s’estrena pot ajudar-la a fer el pas.', font: ACOMPANYAR },
      { text: 'Acompanyar algú et permet decidir si pot donar?', opcions: ['Sí, si el coneixes bé', 'No, ho valora l’equip sanitari', 'Sí, si tu ja has donat'], correcta: 1,
        explicacio: 'La valoració correspon a l’equip sanitari.', font: PREPARACIO },
      { text: 'Si avui no pots donar, com pots participar?', opcions: ['Inventant requisits per als altres', 'Deixant de parlar de la donació', 'Difonent campanyes i animant l’entorn'], correcta: 2,
        explicacio: 'Compartir informació pot apropar altres persones a la donació.', font: DIFUSIO },
    ],
  },
  {
    id: 'campanyes', unitat: 5, nom: 'Una campanya ben compartida', icona: 'estrella',
    resum: 'Fes arribar informació que es pugui fer servir.',
    preguntes: [
      { text: 'Com pots cercar un punt proper al web del Banc de Sang?', opcions: ['Indicant població, comarca o codi postal', 'Indicant el nivell del teu Sangui', 'Triant un grup sanguini a l’atzar'], correcta: 0,
        explicacio: 'El cercador permet buscar punts segons la ubicació.', font: ON_DONAR },
      { text: 'Què convé comprovar abans de reenviar un cartell antic?', opcions: ['Quantes gotes donava el joc', 'Si la campanya i les dades continuen vigents', 'Si té molts colors'], correcta: 1,
        explicacio: 'Consulta la informació actual del punt al cercador oficial.', font: ON_DONAR },
      { text: 'A qui pots fer arribar una campanya de donació?', opcions: ['Només a persones que ja hagin donat', 'Només als teus contactes amb grup O', 'A amistats, familiars i companys'], correcta: 2,
        explicacio: 'El Banc de Sang anima a difondre la donació a l’entorn proper.', font: DIFUSIO },
    ],
  },
  {
    id: 'reptefinal', unitat: 5, nom: 'El gran repte solidari', icona: 'trofeu',
    resum: 'Combina coneixement i acció en tres situacions.',
    preguntes: [
      { text: 'Una amiga vol anar-hi i no sap on. Quin primer pas li proposes?', opcions: ['Esperar que surti un anunci qualsevol', 'Buscar juntes un punt al cercador oficial', 'Fer servir un cartell sense data'], correcta: 1,
        explicacio: 'El cercador ajuda a localitzar punts i campanyes.', font: ON_DONAR },
      { text: 'Com encaixen la donació individual i les reserves dels hospitals?', opcions: ['Les donacions sostingudes ajuden a cobrir les necessitats', 'Una sola jornada elimina les necessitats de tot l’any', 'La sang es conserva indefinidament'], correcta: 0,
        explicacio: 'La caducitat dels components fa necessària una aportació continuada.', font: CADUCITAT },
      { text: 'Quina proposta pot ajudar a incorporar nous donants?', opcions: ['Pressionar algú perquè respongui diferent', 'Afirmar que totes les persones són aptes', 'Proposar una visita acompanyada amb informació oficial'], correcta: 2,
        explicacio: 'Acompanyar persones que encara no han donat ajuda a ampliar la cadena.', font: ACOMPANYAR },
    ],
  },
]

export const PECES = [
  { id: 'gorra', nom: 'Gorra', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', inicial: true, color: 'lila' },
  { id: 'ulleres', nom: 'Ulleres', categoria: 'Ulls', ranura: 'ulls', raresa: 'Comú', inicial: true, color: 'rosa' },
  { id: 'dessuadora', nom: 'Dessuadora blava', categoria: 'Roba', ranura: 'roba', raresa: 'Comú', inicial: true, color: 'blau',
    paleta: { tela: '#4b88b8', ombra: '#286294', llum: '#77b7e1', vora: '#142c4b' } },
  { id: 'estrelles', nom: 'Fons estrellat', categoria: 'Fons', ranura: 'fons', raresa: 'Especial', inicial: true, color: 'groc' },
  { id: 'corona', nivell: 5, nom: 'Corona', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', preu: 250, color: 'verd' },
  { id: 'ales', nivell: 6, nom: 'Ales d’àngel', categoria: 'Roba', ranura: 'esquena', raresa: 'Especial', preu: 300, color: 'blau' },
  { id: INSIGNIA_DONANT, nom: 'Insígnia de donant', categoria: 'Roba', ranura: 'pit', raresa: 'Llegenda', donacio: true, color: 'groc' },
  { id: 'barretllana', nom: 'Barret de llana', categoria: 'Caps', ranura: 'cap', raresa: 'Comú', preu: 100, color: 'verd' },
  { id: 'boina', nom: 'Boina d’artista', categoria: 'Caps', ranura: 'cap', raresa: 'Comú', preu: 130, color: 'taronja' },
  { id: 'auriculars', nivell: 3, nom: 'Auriculars DJ', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', preu: 220, color: 'blau' },
  { id: 'copalta', nivell: 4, nom: 'Barret de copa', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', preu: 300, color: 'lila' },
  { id: 'flors', nivell: 2, nom: 'Diadema de flors', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', preu: 180, color: 'rosa' },
  { id: 'barretpirata', nivell: 6, nom: 'Barret de pirata', categoria: 'Caps', ranura: 'cap', raresa: 'Especial', preu: 340, color: 'lila' },
  { id: 'ulleresrodones', nom: 'Ulleres rodones', categoria: 'Ulls', ranura: 'ulls', raresa: 'Comú', preu: 120, color: 'blau' },
  { id: 'ulleresdesol', nom: 'Ulleres de sol', categoria: 'Ulls', ranura: 'ulls', raresa: 'Comú', preu: 140, color: 'lila' },
  { id: 'ullerescor', nivell: 2, nom: 'Ulleres de cor', categoria: 'Ulls', ranura: 'ulls', raresa: 'Rar', preu: 190, color: 'rosa' },
  { id: 'ulleresestrella', nivell: 3, nom: 'Ulleres estrella', categoria: 'Ulls', ranura: 'ulls', raresa: 'Rar', preu: 220, color: 'groc' },
  { id: 'antifas', nivell: 5, nom: 'Antifaç d’heroi', categoria: 'Ulls', ranura: 'ulls', raresa: 'Especial', preu: 260, color: 'blau' },
  { id: 'dessuadoraverda', nom: 'Dessuadora verda', categoria: 'Roba', ranura: 'roba', raresa: 'Comú', preu: 160, color: 'verd', icona: 'dessuadora',
    paleta: { tela: '#51a677', ombra: '#2b7554', llum: '#a0d9b2', vora: '#204f3c' } },
  { id: 'dessuadorataronja', nom: 'Dessuadora taronja', categoria: 'Roba', ranura: 'roba', raresa: 'Comú', preu: 160, color: 'taronja', icona: 'dessuadora',
    paleta: { tela: '#e6954b', ombra: '#b86a33', llum: '#ffd19a', vora: '#814527' } },
  { id: 'dessuadorarosa', nom: 'Dessuadora rosa', categoria: 'Roba', ranura: 'roba', raresa: 'Comú', preu: 160, color: 'rosa', icona: 'dessuadora',
    paleta: { tela: '#e2558c', ombra: '#b52f63', llum: '#ffa8ce', vora: '#681534' } },
  { id: 'dessuadoragroga', nom: 'Dessuadora daurada', categoria: 'Roba', ranura: 'roba', raresa: 'Comú', preu: 170, color: 'groc', icona: 'dessuadora',
    paleta: { tela: '#eeb33b', ombra: '#bd841e', llum: '#ffe18a', vora: '#6e4807' } },
  { id: 'dessuadoraroja', nivell: 2, nom: 'Dessuadora carmesí', categoria: 'Roba', ranura: 'roba', raresa: 'Rar', preu: 180, color: 'rosa', icona: 'dessuadora',
    paleta: { tela: '#cc2938', ombra: '#991522', llum: '#ff707e', vora: '#570810' } },
  { id: 'dessuadoralila', nivell: 3, nom: 'Dessuadora lila', categoria: 'Roba', ranura: 'roba', raresa: 'Rar', preu: 180, color: 'lila', icona: 'dessuadora',
    paleta: { tela: '#9c72c8', ombra: '#6c499e', llum: '#d3b4ee', vora: '#47316b' } },
  { id: 'dessuadoranegra', nivell: 3, nom: 'Dessuadora negra', categoria: 'Roba', ranura: 'roba', raresa: 'Rar', preu: 200, color: 'lila', icona: 'dessuadora',
    paleta: { tela: '#31343d', ombra: '#1b1d24', llum: '#666a7b', vora: '#101115' } },
  { id: 'dessuadoraturquesa', nivell: 4, nom: 'Dessuadora turquesa', categoria: 'Roba', ranura: 'roba', raresa: 'Rar', preu: 190, color: 'blau', icona: 'dessuadora',
    paleta: { tela: '#22a89f', ombra: '#14766f', llum: '#72e0d8', vora: '#0a423e' } },
  { id: 'capa', nivell: 7, nom: 'Capa de superheroi', categoria: 'Roba', ranura: 'esquena', raresa: 'Llegenda', preu: 450, color: 'rosa' },
  { id: 'bosc', nivell: 2, nom: 'Bosc tranquil', categoria: 'Fons', ranura: 'fons', raresa: 'Rar', preu: 250, color: 'verd' },
  { id: 'platja', nivell: 4, nom: 'Dia de platja', categoria: 'Fons', ranura: 'fons', raresa: 'Rar', preu: 300, color: 'taronja' },
  { id: 'muntanya', nivell: 5, nom: 'Muntanya nevada', categoria: 'Fons', ranura: 'fons', raresa: 'Rar', preu: 350, color: 'blau' },
  { id: 'nit', nivell: 8, nom: 'Nit estrellada', categoria: 'Fons', ranura: 'fons', raresa: 'Llegenda', preu: 400, color: 'lila' },
]

export const CATEGORIES = ['Caps', 'Ulls', 'Roba', 'Fons']

export const PODI = [
  { id: 'lia', nom: 'Lia_G', vots: 1340, color: 'rosa', aspecte: { cap: 'gorra', ulls: 'ulleres' } },
  { id: 'joan', nom: 'Joan_88', vots: 1850, color: 'groc', aspecte: { cap: 'corona', esquena: 'ales' } },
  { id: 'marc', nom: 'Marc_BCN', vots: 1100, color: 'lila', aspecte: { cap: 'gorra' } },
]

export const JOCS = [
  { id: 'apren', nom: 'Camí del coneixement', descripcio: 'Avança lliçó a lliçó i posa a prova el que saps.', premi: '+' + PREMI_LLICO + ' per lliçó nova', icona: 'sang', color: 'rosa' },
  { id: 'cursa', nom: 'Sangui sobre rodes', descripcio: 'Condueix entre turons i recull gotes i rellotges.', premi: '+' + PREMIS_JOC.cursa + ' a la meta i les gotes recollides', icona: 'roda', color: 'verd' },
  { id: 'puzle', nom: 'Plasma Puzzle', descripcio: 'Memoritza les cartes i troba les parelles.', premi: 'Gotes per tauler resolt', icona: 'aigua', color: 'blau' },
  { id: 'skyjump', nom: 'Sky Jump', descripcio: 'Puja sense límit i suma un punt per cada núvol nou.', premi: '1 gota per punt', icona: 'estrella', color: 'blau' },
  { id: 'waterhop', nom: 'Water Hop', descripcio: 'Salta sense límit entre nenúfars, cada vegada amb menys temps.', premi: '1 gota per salt', icona: 'aigua', color: 'verd' },
]
