export const BANC = 'https://www.bancsang.net/ca/'
export const format = new Intl.NumberFormat('ca')
export const PREMI_DONACIO = 1500
export const PREMI_LLICO = 10
export const PREMIS_JOC = { cursa: 10, puzle: 15 }
export const VALOR_MONEDA_CIRCUIT = 1
export const MONEDES_INICIALS = 60
export const INSIGNIA_DONANT = 'insignia'
export const OBJECTIUS_SOLIDARIS = [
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
]
export const PREPARACIO = `${BANC}donacions/sang/abans-de-donar/`
const PREGUNTES = `${BANC}preguntes-frequents/cat/54/sang`
const MITES = `${BANC}noticies/1636/7-falses-creences-que-impedeixen-donar-sang`
const PLASMA = `${BANC}preguntes-frequents/cat/55/plasma`
const GUIA = 'https://www.bancsang.net/media/upload/arxius/empresa/Guia_APS_CAT_24_int.pdf'

export const UNITATS = [
  { nom: 'Descobreix la donació', resum: 'Els primers passos per donar sang amb confiança.', icona: 'sang' },
  { nom: 'Segueix la gota', resum: 'Què passa després i per què cada donació compta.', icona: 'trofeu' },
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
]

export const PECES = [
  { id: 'gorra', nom: 'Gorra', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', inicial: true, color: 'lila' },
  { id: 'ulleres', nom: 'Ulleres', categoria: 'Ulls', ranura: 'ulls', raresa: 'Comú', inicial: true, color: 'rosa' },
  { id: 'dessuadora', nom: 'Dessuadora blava', categoria: 'Roba', raresa: 'Comú', inicial: true, color: 'blau' },
  { id: 'estrelles', nom: 'Fons estrellat', categoria: 'Fons', ranura: 'fons', raresa: 'Especial', inicial: true, color: 'groc' },
  { id: 'corona', nom: 'Corona', categoria: 'Caps', ranura: 'cap', raresa: 'Rar', preu: 250, color: 'verd' },
  { id: 'ales', nom: 'Ales d’àngel', categoria: 'Roba', ranura: 'esquena', raresa: 'Especial', preu: 300, color: 'blau' },
  { id: INSIGNIA_DONANT, nom: 'Insígnia de donant', categoria: 'Roba', ranura: 'pit', raresa: 'Llegenda', donacio: true, color: 'groc' },
]

export const CATEGORIES = ['Caps', 'Ulls', 'Roba', 'Fons']

export const PODI = [
  { id: 'lia', nom: 'Lia_G', vots: 1340, color: 'rosa', aspecte: { cap: 'gorra', ulls: 'ulleres' } },
  { id: 'joan', nom: 'Joan_88', vots: 1850, color: 'groc', aspecte: { cap: 'corona', esquena: 'ales' } },
  { id: 'marc', nom: 'Marc_BCN', vots: 1100, color: 'lila', aspecte: { cap: 'gorra' } },
]

export const JOCS = [
  { id: 'apren', nom: 'Camí del coneixement', descripcio: 'Avança lliçó a lliçó i posa a prova el que saps.', premi: '+' + PREMI_LLICO + ' per lliçó nova', icona: 'sang', color: 'rosa' },
  { id: 'cursa', nom: 'Sangui sobre rodes', descripcio: 'Condueix entre turons i recull monedes i rellotges.', premi: '+' + PREMIS_JOC.cursa + ' a la meta i les monedes recollides', icona: 'roda', color: 'verd' },
  { id: 'puzle', nom: 'Plasma Puzzle', descripcio: 'Gira les cartes i troba les parelles.', premi: '+' + PREMIS_JOC.puzle + ' monedes', icona: 'aigua', color: 'blau' },
]
