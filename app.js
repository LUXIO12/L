const areas = [
  { id: "health", name: "Medisin og helsefag" },
  { id: "business", name: "Økonomi og ledelse" },
  { id: "marketing", name: "Markedsføring og kommunikasjon" },
  { id: "law", name: "Rettsvitenskap og sikkerhet" },
  { id: "psychology", name: "Psykologi" },
  { id: "engineering", name: "Ingeniørfag og teknologi" },
  { id: "it", name: "IT og informatikk" },
  { id: "education", name: "Pedagogikk og utdanning" },
  { id: "social", name: "Samfunnsfag og sosialt arbeid" },
  { id: "science", name: "Naturvitenskap og miljø" },
  { id: "architecture", name: "Arkitektur og design" },
  { id: "arts", name: "Kunst og scenekunst" },
  { id: "media", name: "Medier og journalistikk" },
  { id: "sport", name: "Idrett og fysisk aktivitet" },
  { id: "culture", name: "Språk, historie og kultur" }
];

const areaDescriptions = {
  health: "Utforsker helse, sykdom, behandling og omsorg. Oppgavene ber deg vurdere behov og hvordan ulike fagpersoner kan bidra.",
  business: "Handler om hvordan virksomheter organiseres, drives og utvikles. Oppgavene tar opp økonomi, ledelse og valg i arbeidslivet.",
  marketing: "Utforsker hvordan ideer og produkter kan nå fram til mennesker. Oppgavene handler om kommunikasjon, målgrupper og kreative løsninger.",
  law: "Handler om regler, rettigheter, bevis og sikkerhet. Oppgavene ber deg undersøke informasjon og begrunne vurderingene dine.",
  psychology: "Utforsker hvordan mennesker tenker, føler og handler. Oppgavene handler blant annet om samspill, motivasjon og hvordan vi forstår andre.",
  engineering: "Handler om å undersøke tekniske utfordringer og utvikle løsninger. Oppgavene ber deg finne mulige årsaker og vurdere ulike tiltak.",
  it: "Utforsker digitale systemer og hvordan de kan bygges, forstås og forbedres. Oppgavene handler blant annet om feilsøking og problemløsing.",
  education: "Handler om læring og hvordan mennesker kan få støtte på ulike måter. Oppgavene tar opp tilrettelegging, undervisning og utvikling.",
  social: "Utforsker hvordan mennesker og samfunn påvirker hverandre. Oppgavene ber deg vurdere sosiale utfordringer og mulige tiltak.",
  science: "Handler om å undersøke naturen ved hjelp av spørsmål, observasjoner og forsøk. Oppgavene tar opp miljø, naturfenomener og årsakssammenhenger.",
  architecture: "Utforsker hvordan steder, rom og produkter kan formes etter menneskers behov. Oppgavene ber deg planlegge og begrunne designvalg.",
  arts: "Handler om å skape og formidle ideer gjennom kunstneriske uttrykk. Oppgavene gir rom for egne valg og kreative løsninger.",
  media: "Utforsker hvordan informasjon undersøkes og formidles. Oppgavene handler om kildekritikk, journalistikk og etiske valg.",
  sport: "Handler om fysisk aktivitet, trening og opplevelser i bevegelse. Oppgavene tar opp motivasjon, mestring og utvikling.",
  culture: "Utforsker språk, historie, tekster og ideer. Oppgavene ber deg tolke kilder og reflektere over hvordan mennesker har levd og tenkt."
};

const jobSearchExamples = {
  health: ["sykepleier", "helsefagarbeider"],
  business: ["økonom", "regnskapsfører"],
  marketing: ["markedsfører", "kommunikasjonsrådgiver"],
  law: ["jurist", "sikkerhetsrådgiver"],
  psychology: ["psykolog", "miljøterapeut"],
  engineering: ["ingeniør", "byggingeniør"],
  it: ["utvikler", "IT-konsulent"],
  education: ["lærer", "barnehagelærer"],
  social: ["sosionom", "barnevernspedagog"],
  science: ["biolog", "miljørådgiver"],
  architecture: ["arkitekt", "landskapsarkitekt"],
  arts: ["musiker", "skuespiller"],
  media: ["journalist", "innholdsprodusent"],
  sport: ["personlig trener", "idrettskonsulent"],
  culture: ["historiker", "oversetter"]
};

const premiumExtraAreas = [
  {
    name: "Veterinærmedisin og dyrepleie",
    about: "Lærer om dyrs helse, atferd, sykdommer og behov. Området kombinerer naturvitenskap med praktisk arbeid med dyr og dyrevelferd.",
    studies: "Veterinærmedisin, dyrepleie, husdyrvitenskap og dyrevelferd.",
    types: "Bachelor (3 år), master (2 år) og profesjonsstudium i veterinærmedisin (5,5 år).",
    careers: "Veterinær, dyrepleier, husdyrrådgiver, dyrevelferdsrådgiver eller forsker innen dyrehelse.",
    places: "Norges miljø- og biovitenskapelige universitet, Nord universitet og Universitetet i Innlandet."
  },
  {
    name: "Reiseliv og hotelledelse",
    about: "Handler om å skape gode kundeopplevelser, utvikle reisemål og drive hoteller og reiselivsbedrifter. Området omfatter service, markedsføring, ledelse og internasjonale opplevelser.",
    studies: "Reiselivsledelse, hotelledelse, reiseliv og markedsføring og opplevelsesutvikling.",
    types: "Fagskole (vanligvis 0,5–2 år), årsstudium (1 år), bachelor (3 år) og relevante masterstudier (2 år).",
    careers: "Hotellsjef, reisekonsulent, reiselivsrådgiver, arrangementsansvarlig eller destinasjonsutvikler.",
    places: "Universitetet i Stavanger, Høgskulen på Vestlandet og UiT Norges arktiske universitet."
  },
  {
    name: "Luftfart",
    about: "Lærer om flyging, navigasjon, værforhold, sikkerhet og teknologi. Området kombinerer teknisk kunnskap med praktisk opplæring.",
    studies: "Pilotutdanning, luftfartsfag, kommersiell flygerutdanning og luftfartsledelse.",
    types: "Flygerutdanning (ofte rundt 2 år), bachelor i luftfartsfag (3 år) og relevante videreutdanninger.",
    careers: "Pilot, flyoperativ medarbeider eller rådgiver innen luftfart.",
    places: "UiT Norges arktiske universitet og OSM Aviation Academy."
  },
  {
    name: "Maritime fag",
    about: "Lærer om navigasjon, skip, sjøtransport og sikkerhet på havet. Området gir muligheter for arbeid både til sjøs og på land.",
    studies: "Nautikk, skipsfart, maritim ledelse, marinteknisk drift og shipping.",
    types: "Fagskole (vanligvis 2 år), bachelor (3 år) og master (2 år).",
    careers: "Skipsfører, styrmann, maskinoffiser, skipsmegler eller maritim rådgiver.",
    places: "Universitetet i Sørøst-Norge, NTNU, Høgskulen på Vestlandet og UiT Norges arktiske universitet."
  },
  {
    name: "Logistikk og transport",
    about: "Handler om å planlegge hvordan varer og ressurser kan flyttes effektivt, lønnsomt og bærekraftig. Området omfatter problemløsing, organisering, innkjøp og transportsystemer.",
    studies: "Logistikkledelse, transportplanlegging, forsyningsledelse, innkjøpsledelse og marin logistikk.",
    types: "Fagskole (vanligvis 0,5–2 år), årsstudium (1 år), bachelor (3 år) og master (2 år).",
    careers: "Logistikkleder, transportplanlegger, innkjøper, distribusjonsleder eller logistikkrådgiver.",
    places: "Høgskolen i Molde, Universitetet i Sørøst-Norge, NTNU og Handelshøyskolen BI."
  },
  {
    name: "Mat og ernæring",
    about: "Utforsker sammenhengen mellom kosthold, helse og livsstil, hvordan mat produseres og hvordan matprodukter kan utvikles.",
    studies: "Ernæringsvitenskap, klinisk ernæring, matvitenskap og matteknologi.",
    types: "Årsstudium (1 år), bachelor (3 år) og master (2 eller 5 år).",
    careers: "Klinisk ernæringsfysiolog, ernæringsrådgiver, matteknolog, produktutvikler eller kvalitetsrådgiver.",
    places: "Universitetet i Oslo, Universitetet i Bergen, UiT Norges arktiske universitet, Norges miljø- og biovitenskapelige universitet, NTNU og OsloMet."
  },
  {
    name: "Landbruk og skogbruk",
    about: "Lærer om matproduksjon, planter, skog og forvaltning av naturressurser. Området utforsker hvordan teknologi, forskning og bærekraft kan bidra til framtidig matproduksjon og naturmiljø.",
    studies: "Agronomi, landbruksøkonomi, skogbruk, plantevitenskap og landbruksteknikk.",
    types: "Fagskole (vanligvis 0,5–2 år), årsstudium (1 år), bachelor (3 år) og master (2 år).",
    careers: "Agronom, skogbruksrådgiver, landbruksrådgiver, planteforsker eller rådgiver innen naturressurser.",
    places: "Norges miljø- og biovitenskapelige universitet, Universitetet i Innlandet og Nord universitet."
  }
];

const freeTasks = [
  {
    area: "health",
    scene: "En fotballspiller halter inn på klinikken med et hovent kne og tannverk han har ignorert i flere uker.",
    question: "Hvilket problem tar du tak i først, og hvilken fagperson (lege, sykepleier, fysioterapeut eller tannlege) bør se ham?"
  },
  {
    area: "business",
    scene: "En kafé har flere kunder enn i fjor, men går likevel med underskudd.",
    question: "Navngi tre mulige årsaker, og si hvilken du ville sjekket først."
  },
  {
    area: "marketing",
    scene: "En ny, sunn energidrikk selger nesten ikke, selv om folk som prøver den, liker den.",
    question: "Hva tror du er galt, og hvordan ville du funnet ut av det?"
  },
  {
    area: "law",
    scene: "En sykkel ble stjålet utenfor skolen. Tre vitner beskriver tyven ulikt, og et kamera viser bare en uskarp skikkelse.",
    question: "Hvordan ville du funnet ut hva som egentlig skjedde?"
  },
  {
    area: "psychology",
    scene: "I timen blir en elev som ellers er høylytt, helt stille når en bestemt gruppe er i nærheten.",
    question: "Hva tror du skjer, og hvordan ville du funnet ut av det?"
  },
  {
    area: "engineering",
    scene: "En gangbro rister merkbart når mange personer går på den.",
    question: "Foreslå hvordan du ville funnet årsaken og to mulige løsninger."
  },
  {
    area: "it",
    scene: "Skolens nettside fungerer på datamaskiner, men krasjer på mobiltelefoner – og problemet startet i går.",
    question: "Hvordan ville du sporet opp årsaken, steg for steg?"
  },
  {
    area: "education",
    scene: "Tre elever forstår ikke brøk: én kjeder seg, én er engstelig, og én har dysleksi.",
    question: "Hvordan ville du hjulpet hver enkelt av dem?"
  },
  {
    area: "social",
    scene: "Arbeidsledigheten blant unge i en by har doblet seg.",
    question: "Foreslå to løsninger, og forklar hva hver av dem kan koste eller medføre av risiko."
  },
  {
    area: "science",
    scene: "Antallet frosker i en lokal innsjø er halvert på fem år.",
    question: "Hva kan forklare det, og hvordan ville du undersøkt saken?"
  },
  {
    area: "architecture",
    scene: "En familie på fire med hund ønsker et lite hus på en smal tomt. Den ene forelderen jobber hjemmefra.",
    question: "Beskriv hvordan du ville plassert rommene."
  },
  {
    area: "arts",
    scene: "Du har to minutter på scenen for å få publikum til å føle håp.",
    question: "Ville du brukt dans, drama, musikk eller et bilde – og hva ville du gjort konkret?"
  },
  {
    area: "media",
    scene: "Et innlegg som går viralt, sier at den lokale skolen skal legges ned. Rektoren vil ikke kommentere, og en forelder sier det stemmer.",
    question: "Hvordan ville du sjekket dette før du publiserer?"
  },
  {
    area: "sport",
    scene: "Et ungdomslag i fotball taper gang på gang, og spillerne mister motivasjonen.",
    question: "Som trener, hva ville du gjort på neste trening?"
  },
  {
    area: "culture",
    scene: "Du finner et 100 år gammelt brev på loftet til besteforeldrene dine.",
    question: "Hvordan ville du funnet ut hvem som skrev det, og hva det forteller oss om livet den gangen?"
  }
];

const premiumQuestions = {
  health: [
    "En 16-åring har hodepine, feber og stiv nakke. Hvilke spørsmål ville du stilt, og hvor hastende er det?",
    "Lag en enkel treningsplan som hjelper en eldre pasient med å gå igjen etter en hofteoperasjon.",
    "En pasient er livredd for tannlegen og avbestiller timen hver gang. Hvordan ville du fått vedkommende til å møte opp?",
    "Du ser en kollega gi feil dose medisin. Hva gjør du?",
    "Helsearbeidere jobber ofte om natten og i helgene. Hvordan tror du du ville mestret det, og hvorfor?"
  ],
  business: [
    "Les et budsjett: husleie 20 000, lønn 45 000, omsetning 60 000 i måneden. Hva er problemet, og hva ville du gjort?",
    "Du har 100 000 kroner å investere. Ville du valgt sparing, aksjer eller egen bedrift? Hvorfor?",
    "To ansatte er i konstant konflikt, og teamet lider. Som HR-sjef, hva gjør du?",
    "Eieren vil si opp to ansatte for å spare penger. Hva annet kunne vært prøvd først?",
    "Beskriv en bedrift du beundrer, og forklar hvordan du tror den tjener pengene sine."
  ],
  marketing: [
    "Skriv et slagord på høyst seks ord til energidrikken.",
    "Du har 10 000 kroner til reklame. Hvor ville du brukt dem, og hvorfor?",
    "Et innlegg fra en bedrift går viralt av helt gale grunner, og folk er sinte. Skriv den første setningen i svaret ditt som PR-sjef.",
    "En kunde er usikker på om hen skal kjøpe. Hva ville du sagt for å overtale uten å være påtrengende?",
    "Tenk på en reklame som fikk deg til å kjøpe noe. Hva gjorde at den virket på deg?"
  ],
  law: [
    "To naboer hevder begge at gjerdet står på deres tomt: den ene har et gammelt kart, den andre bilder fra for 20 år siden. Hvem har best sak?",
    "Bør en tenåring som butikkstjeler for første gang, få samme straff som en voksen? Begrunn svaret ditt.",
    "Hvorfor tror du noen unge vender seg til kriminalitet? Nevn to årsaker og én måte å forebygge det på.",
    "Du stopper en sjåfør som kjører for fort, og som skynder seg å kjøre barnet sitt til sykehuset. Hva gjør du, og hvorfor?",
    "Du må forsvare noen du tror er skyldig. Hvordan har du det med det, og hvordan ville du håndtert det?"
  ],
  psychology: [
    "Ti mennesker ser på at noen mister handleposene sine, og ingen hjelper til. Hvorfor kan den enkelte stå i ro?",
    "Motivasjonen på en arbeidsplass har sunket, og mange vil si opp. Hvordan ville du funnet ut hvorfor?",
    "Lag et lite eksperiment som tester om folk svarer ulikt når andre kan se svaret deres.",
    "En venn sier at hen føler seg stresset hele tiden. Hvordan ville du lyttet og svart?",
    "Tenk tilbake på en gang du fulgte en gruppe mot din egen mening. Hva fikk deg til å gjøre det?"
  ],
  engineering: [
    "Solcellepanelene på en skole produserer mindre strøm enn forventet. Hva kan være galt?",
    "Lag en løsning som holder drikke kaldt utendørs uten strøm.",
    "Lampene i et hus flimrer hver gang vaskemaskinen starter. Hva kan forårsake det?",
    "Du må velge mellom en billig løsning og en tryggere, men dyrere. Hvordan bestemmer du deg?",
    "Tenk på noe du har skrudd fra hverandre eller fikset. Hva var det gøy med det?"
  ],
  it: [
    "Skriv stegene (med enkle ord) for et program som finner det største tallet i en liste.",
    "En brukers konto ble hacket. Hva ville du sjekket først, og hva ville du endret?",
    "Et AI-verktøy gir urimelige svar om enkelte grupper av mennesker. Hvorfor kan det skje, og hvordan ville du fikset det?",
    "Forklar for en besteforelder, med enkle ord, hva en passordadministrator gjør.",
    "Hvilken teknologi skulle du gjerne bygget, og hvilket problem ville den løst?"
  ],
  education: [
    "Planlegg en aktivitet på 10 minutter som lærer bort vannets kretsløp uten lærebok.",
    "En 4-åring i barnehagen vil ikke være med på felles lek. Hva kan grunnen være, og hva gjør du?",
    "En elev med ADHD sliter med å sitte i ro i timen. Hvordan ville du tilpasset undervisningen din?",
    "Hvordan ville du visst om elevene dine faktisk hadde lært noe?",
    "Tenk på den beste læreren du har hatt. Hva gjorde vedkommende som andre ikke gjorde?"
  ],
  social: [
    "En lærer er redd for at et barn blir forsømt hjemme. Som barnevernsarbeider, hva er dine første skritt?",
    "Hvorfor tror du mange unge ikke stemmer, og hva kunne endret det?",
    "En ny gruppe innvandrere føler seg utenfor i lokalmiljøet. Hvordan kunne det endres på?",
    "Bør stemmerettsalderen settes ned til 16 år? Gi ett argument for og ett imot.",
    "En person du hjelper som sosialarbeider, fortsetter å gjøre de samme dårlige valgene. Hvordan holder du tålmodigheten?"
  ],
  science: [
    "Lag et enkelt eksperiment som viser hvordan lys påvirker plantevekst.",
    "Hvorfor flyter is på vann, og hvorfor betyr det noe for livet i innsjøer?",
    "Det gikk et skred etter kraftig regnvær. Hva ville en geolog sett på for å forhindre det neste?",
    "Bier forsvinner i et område. Hvorfor betyr det noe for mennesker?",
    "Beskriv et øyeblikk i naturen som vakte nysgjerrigheten din. Hva ville du vite?"
  ],
  architecture: [
    "Et nytt lokalt bakeri vil ha en logo som føles varm og moderne. Beskriv fargene, formene og skrifttypen du ville valgt.",
    "Innred et lite studentrom slik at det oppleves som større og koselig. Hva ville du gjort?",
    "Design et produkt som gjør et daglig gjøremål enklere for en som sitter i rullestol.",
    "Hvordan ville du gjort et hus mer miljøvennlig uten å gjøre det stygt?",
    "Kunden hater det første utkastet ditt. Hvordan svarer du, og hvordan går du videre?"
  ],
  arts: [
    "Beskriv en scene til et kort skuespill om to venner som blir uvenner. Hvordan slutter det?",
    "Velg en sang som betyr mye for deg. Hvilken følelse gir den deg, og hvorfor?",
    "Du fryser midt i en forestilling. Hva gjør du?",
    "Mal eller beskriv et bilde som viser hvordan uken din har vært.",
    "En kritiker sier at arbeidet ditt er kjedelig. Hvordan reagerer du, og hva lærer du av det?"
  ],
  media: [
    "Skriv en overskrift på høyst ti ord til skolesaken når den er bekreftet.",
    "Planlegg en film på ett minutt om byen din. Hva er de tre første klippene?",
    "Du tar et bilde som kan skade personen på bildet hvis det blir publisert. Publiserer du? Hvorfor?",
    "Hvordan skiller du mellom en pålitelig og en upålitelig kilde på nettet?",
    "Hvilken sak i nærmiljøet ditt fortjener mer oppmerksomhet, og hvem ville du intervjuet?"
  ],
  sport: [
    "Lag en enkel treningsplan på fire uker for noen som vil løpe 5 km.",
    "En talentfull spiller trener for hardt og pådrar seg stadig skader. Hva sier du til vedkommende?",
    "Hvordan ville du fått inaktive tenåringer til å like å bevege seg?",
    "Hva bør en utøver spise og gjøre dagen før et stort stevne?",
    "Tenk på en gang idretten lærte deg noe om deg selv. Hva var det?"
  ],
  culture: [
    "Er det noen gang riktig å lyve? Gi ett argument for og ett imot.",
    "Oversett betydningen av et ordtak fra språket ditt som ikke fungerer ord for ord på engelsk.",
    "Velg en historisk hendelse. Hvordan kunne verden sett ut i dag hvis den hadde gått annerledes?",
    "Velg en bok eller et dikt som har endret hvordan du tenker. Hva lærte det deg?",
    "Hvorfor skal unge lære historie og språk når de kan bruke internett?"
  ]
};

const FREE_FOLLOW_UP_AREA_COUNT = 3;
const FREE_FOLLOW_UP_TASKS_PER_AREA = 2;
const FREE_TOTAL_TASK_COUNT = freeTasks.length + FREE_FOLLOW_UP_AREA_COUNT * FREE_FOLLOW_UP_TASKS_PER_AREA;

const interestOptions = [
  "Ikke for meg",
  "Litt interessert",
  "Usikker / midt imellom",
  "Ganske interessert",
  "Svært interessert"
];

const curiosityOptions = [
  "Ikke nysgjerrig",
  "Litt nysgjerrig",
  "Usikker / midt imellom",
  "Ganske nysgjerrig",
  "Svært nysgjerrig"
];

const likedAspectOptions = [
  { id: "investigate", label: "Undersøke og finne ut av noe" },
  { id: "help", label: "Hjelpe eller samarbeide med mennesker" },
  { id: "create", label: "Lage noe eller tenke kreativt" },
  { id: "solve", label: "Løse et praktisk eller teknisk problem" },
  { id: "organize", label: "Planlegge eller organisere" },
  { id: "analyze", label: "Bruke fakta, tall eller detaljer" },
  { id: "learn", label: "Lære noe nytt" },
  { id: "unsure", label: "Ingen bestemt del / usikker" }
];

const likedAspectLabels = Object.fromEntries(likedAspectOptions.map((option) => [option.id, option.label]));

function likedAspectLabel(id) {
  return likedAspectOptions.find((option) => option.id === id)?.label || "";
}

const workStyleQuestions = [
  {
    id: "collaboration",
    question: "Hvordan ville du helst jobbet?",
    options: [
      { value: "team", label: "Samarbeide tett med andre" },
      { value: "both", label: "En blanding av team og alene" },
      { value: "alone", label: "Arbeide mest alene" }
    ]
  },
  {
    id: "workType",
    question: "Hva trekker du mest mot?",
    options: [
      { value: "practical", label: "Praktiske oppgaver og handling" },
      { value: "both", label: "Både praktisk og teoretisk" },
      { value: "theoretical", label: "Teori, ideer og analyser" }
    ]
  },
  {
    id: "pace",
    question: "Hva slags arbeidsdag passer deg best?",
    options: [
      { value: "steady", label: "Rolig tempo og faste rutiner" },
      { value: "varied", label: "Variert tempo og ulike oppgaver" },
      { value: "fast", label: "Høyt tempo og raske utfordringer" }
    ]
  }
];

const state = {
  view: "home",
  tier: "free",
  tasks: [],
  taskIndex: 0,
  responses: {},
  workStyle: {},
  showingWorkStyle: false,
  followupsAdded: false,
  currentResult: null,
  savedResultId: null,
  shareLinkId: null,
  shareUrl: "",
  savedResults: [],
  shareRecords: [],
  generatedLinks: {},
  supabase: null,
  user: null,
  authMode: "login",
  pendingAction: null
};

function showView(view) {
  state.view = view;
  document.querySelectorAll(".view").forEach((section) => section.classList.toggle("hidden", section.id !== `${view}-view`));
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === view));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function makePremiumTasks() {
  return areas.flatMap((area) => premiumQuestions[area.id].map((question, index) => ({
    id: `${area.id}-premium-${index + 1}`,
    area: area.id,
    title: `Oppgave ${index + 1} av 5 · ${area.name}`,
    scene: question,
    question: "Hvordan ville du tenkt rundt denne situasjonen?",
    followUp: false
  })));
}

function makeFreeFollowUpTasks() {
  return scoreAreas().slice(0, FREE_FOLLOW_UP_AREA_COUNT).flatMap((area) =>
    premiumQuestions[area.id].slice(0, FREE_FOLLOW_UP_TASKS_PER_AREA).map((question, index) => ({
      id: `${area.id}-free-followup-${index + 1}`,
      area: area.id,
      title: `Oppfølging · ${area.name}`,
      scene: question,
      question: "Hva ved denne situasjonen ville du vært mest interessert i å utforske videre?",
      followUp: true
    }))
  );
}

function startTest(tier) {
  state.tier = tier;
  state.tasks = tier === "premium"
    ? makePremiumTasks()
    : freeTasks.map((task, index) => ({
      ...task,
      id: `${task.area}-basic-${index + 1}`,
      title: "Situasjon",
      question: task.question,
      followUp: false
    }));
  state.taskIndex = 0;
  state.responses = {};
  state.workStyle = {};
  state.showingWorkStyle = false;
  state.followupsAdded = false;
  state.currentResult = null;
  state.savedResultId = null;
  state.shareLinkId = null;
  state.shareUrl = "";
  renderTest();
  showView("test");
}

function renderTest() {
  const task = state.tasks[state.taskIndex];
  if (!task) return;

  const content = document.getElementById("task-content");
  const title = document.getElementById("test-heading");
  const count = document.getElementById("step-count");
  const tierLabel = document.getElementById("tier-label");
  const taskType = document.getElementById("task-type");
  const progress = document.querySelector(".progress-track");
  const progressFill = document.getElementById("progress-fill");
  const previous = document.getElementById("previous-step");
  const next = document.getElementById("next-step");
  const response = state.responses[task.id] || {};
  const total = state.tier === "free" ? FREE_TOTAL_TASK_COUNT : state.tasks.length;
  const number = state.taskIndex + 1;

  title.textContent = "Utforsk en oppgave";
  count.textContent = `Oppgave ${number} av ${total}`;
  tierLabel.textContent = state.tier === "premium" ? "NesteValg Premium · Demo" : "NesteValg Basic";
  taskType.textContent = state.tier === "premium"
    ? "Premium · 75 oppgaver"
    : task.followUp
      ? "Oppfølging på interesseområdene dine"
      : "Første runde · 15 fagområder";
  progress.setAttribute("aria-valuemax", String(total));
  progress.setAttribute("aria-valuenow", String(number));
  progressFill.style.width = `${(number / total) * 100}%`;
  previous.hidden = state.taskIndex === 0;
  const initialRoundFinished = state.tier === "free" && !state.followupsAdded && number === freeTasks.length;
  const finalTask = number === total && (state.tier === "premium" || state.followupsAdded);
  next.innerHTML = initialRoundFinished
    ? 'Se oppfølgingsoppgavene <span aria-hidden="true">→</span>'
    : finalTask
      ? 'Se resultatet <span aria-hidden="true">→</span>'
      : 'Neste oppgave <span aria-hidden="true">→</span>';

  content.innerHTML = `
    <article class="assignment-card">
      <div class="assignment-heading">
        <span class="assignment-icon" aria-hidden="true">✳</span>
        <div><span class="eyebrow">${task.followUp ? "Oppfølgingsoppgave" : "Situasjonsoppgave"}</span><h2>Oppdrag ${number}</h2></div>
      </div>
      <div class="task-situation"><span class="situation-label">Situasjon</span><p>${task.scene}</p></div>
      <h3 class="task-question">${task.question}</h3>
      <details class="info-accordion">
        <summary>Tips til å komme i gang</summary>
        <div class="accordion-copy"><p>Du kan dele svaret opp i tre deler:</p><ol><li>Hva vet du allerede fra situasjonen?</li><li>Hva ville du undersøkt eller gjort først?</li><li>Hvorfor ville du valgt den framgangsmåten?</li></ol></div>
      </details>
      <details class="info-accordion">
        <summary>Hva blir vurdert?</summary>
        <div class="accordion-copy"><p>Det finnes ikke ett fasitsvar. Oppsummeringen bruker vurderingene dine av interesse og nysgjerrighet, og hva du valgte at du likte ved oppgaven. Fritekstsvarene blir ikke analysert.</p></div>
      </details>
      <div class="answer-panel">
        <label class="answer-label" for="task-answer">Hva tenker du?</label>
        <textarea id="task-answer" rows="4" placeholder="Skriv ned tankene dine – det finnes ikke ett fasitsvar."></textarea>
        <fieldset class="interest-question">
          <legend>Hvor interessant var denne oppgaven for deg?</legend>
          <div class="interest-options">${interestOptions.map((option, index) => `
            <label class="interest-option ${response.interest === index + 1 ? "selected" : ""}">
              <input type="radio" name="interest" value="${index + 1}" ${response.interest === index + 1 ? "checked" : ""}>
              <span class="radio-mark" aria-hidden="true"></span><span>${option}</span>
            </label>`).join("")}</div>
        </fieldset>
        <fieldset class="interest-question">
          <legend>Hvor nysgjerrig ble du på å utforske mer om dette fagområdet?</legend>
          <div class="interest-options">${curiosityOptions.map((option, index) => `
            <label class="interest-option ${response.curiosity === index + 1 ? "selected" : ""}">
              <input type="radio" name="curiosity" value="${index + 1}" ${response.curiosity === index + 1 ? "checked" : ""}>
              <span class="radio-mark" aria-hidden="true"></span><span>${option}</span>
            </label>`).join("")}</div>
        </fieldset>
        <div class="interest-question">
          <label class="answer-label" for="liked-aspect">Hva likte du best ved oppgaven?</label>
          <select id="liked-aspect" class="task-aspect-select">
            <option value="">Velg det som passer best</option>
            ${likedAspectOptions.map((option) => `<option value="${option.id}" ${response.likedAspect === option.id ? "selected" : ""}>${option.label}</option>`).join("")}
          </select>
        </div>
      </div>
    </article>`;

  const textarea = content.querySelector("#task-answer");
  textarea.value = response.text || "";
  textarea.addEventListener("input", () => {
    state.responses[task.id] = { ...state.responses[task.id], text: textarea.value };
  });
  content.querySelector("#liked-aspect").addEventListener("change", (event) => {
    state.responses[task.id] = { ...state.responses[task.id], likedAspect: event.target.value };
  });
  ["interest", "curiosity"].forEach((name) => {
    const inputs = content.querySelectorAll(`input[name="${name}"]`);
    inputs.forEach((input) => input.addEventListener("change", () => {
      state.responses[task.id] = { ...state.responses[task.id], [name]: Number(input.value) };
      inputs.forEach((rating) => rating.closest(".interest-option").classList.toggle("selected", rating.checked));
    }));
  });
  document.getElementById("test-error").textContent = "";
}

function renderWorkStyle() {
  state.showingWorkStyle = true;
  document.getElementById("test-heading").textContent = "Ett siste spørsmål";
  document.getElementById("step-count").textContent = "Arbeidsstil";
  document.getElementById("tier-label").textContent = state.tier === "premium" ? "NesteValg Premium · Demo" : "NesteValg Basic";
  document.getElementById("task-type").textContent = "3 korte spørsmål";
  document.querySelector(".progress-track").setAttribute("aria-valuemax", "100");
  document.querySelector(".progress-track").setAttribute("aria-valuenow", "100");
  document.getElementById("progress-fill").style.width = "100%";
  document.getElementById("previous-step").hidden = false;
  document.getElementById("next-step").innerHTML = 'Se resultatet <span aria-hidden="true">→</span>';

  document.getElementById("task-content").innerHTML = `
    <article class="assignment-card work-style-card">
      <div class="assignment-heading">
        <span class="assignment-icon" aria-hidden="true">◎</span>
        <div><span class="eyebrow">Arbeidsstil</span><h2>Hvordan liker du å jobbe?</h2></div>
      </div>
      <p class="work-style-intro">Svarene gjør resultatet mer nyansert. De brukes ikke som fasit for hva du bør velge.</p>
      ${workStyleQuestions.map((item) => `
        <fieldset class="work-style-question">
          <legend>${item.question}</legend>
          <div class="work-style-options">
            ${item.options.map((option) => `
              <label class="work-style-option ${state.workStyle[item.id] === option.value ? "selected" : ""}">
                <input type="radio" name="${item.id}" value="${option.value}" ${state.workStyle[item.id] === option.value ? "checked" : ""}>
                <span>${option.label}</span>
              </label>`).join("")}
          </div>
        </fieldset>`).join("")}
    </article>`;

  workStyleQuestions.forEach((item) => {
    document.querySelectorAll(`input[name="${item.id}"]`).forEach((input) => {
      input.addEventListener("change", () => {
        state.workStyle[item.id] = input.value;
        document.querySelectorAll(`input[name="${item.id}"]`).forEach((radio) => {
          radio.closest(".work-style-option").classList.toggle("selected", radio.checked);
        });
      });
    });
  });
  document.getElementById("test-error").textContent = "";
}

function areaName(id) {
  return areas.find((area) => area.id === id)?.name || "Ukjent fagområde";
}

function currentTask() {
  return state.tasks[state.taskIndex];
}

function nextTask() {
  if (state.showingWorkStyle) {
    const missing = workStyleQuestions.some((item) => !state.workStyle[item.id]);
    if (missing) {
      document.getElementById("test-error").textContent = "Svar på alle tre arbeidsstilsspørsmålene før du ser resultatet.";
      return;
    }
    renderResults();
    showView("results");
    return;
  }

  const task = currentTask();
  const response = state.responses[task.id] || {};
  if (!Number.isInteger(response.interest) || !Number.isInteger(response.curiosity) || !likedAspectLabels[response.likedAspect]) {
    document.getElementById("test-error").textContent = "Svar på interesse, nysgjerrighet og hva du likte best før du går videre.";
    return;
  }
  if (state.tier === "free" && !state.followupsAdded && state.taskIndex === freeTasks.length - 1) {
    const followUpTasks = makeFreeFollowUpTasks();
    state.followupsAdded = true;
    state.tasks.push(...followUpTasks);
    if (followUpTasks.length) {
      state.taskIndex += 1;
      renderTest();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
  }
  if (state.taskIndex < state.tasks.length - 1) {
    state.taskIndex += 1;
    renderTest();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  renderWorkStyle();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function previousTask() {
  if (state.showingWorkStyle) {
    state.showingWorkStyle = false;
    state.taskIndex = state.tasks.length - 1;
    renderTest();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (state.taskIndex > 0) {
    state.taskIndex -= 1;
    renderTest();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function scoreAreas() {
  return areas.map((area) => {
    const areaTasks = state.tasks.filter((task) => task.area === area.id);
    const ratings = areaTasks
      .map((task) => state.responses[task.id]?.interest)
      .filter((rating) => Number.isInteger(rating));
    const curiosityRatings = areaTasks
      .map((task) => state.responses[task.id]?.curiosity)
      .filter((rating) => Number.isInteger(rating));
    const likedAspectCounts = new Map();
    areaTasks.forEach((task) => {
      const likedAspect = state.responses[task.id]?.likedAspect;
      if (likedAspectOptions.some((option) => option.id === likedAspect)) {
        likedAspectCounts.set(likedAspect, (likedAspectCounts.get(likedAspect) || 0) + 1);
      }
    });
    const average = ratings.length
      ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
      : 0;
    const curiosityAverage = curiosityRatings.length
      ? curiosityRatings.reduce((sum, rating) => sum + rating, 0) / curiosityRatings.length
      : 0;
    const likedAspects = Array.from(likedAspectCounts, ([id, count]) => ({ id, count }))
      .sort((a, b) => b.count - a.count || likedAspectOptions.findIndex((option) => option.id === a.id) - likedAspectOptions.findIndex((option) => option.id === b.id));
    return {
      ...area,
      average,
      ratings,
      ratingCount: ratings.length,
      curiosityAverage,
      curiosityRatings,
      curiosityRatingCount: curiosityRatings.length,
      likedAspects
    };
  }).sort((a, b) => b.average - a.average || b.curiosityAverage - a.curiosityAverage || areas.findIndex((area) => area.id === a.id) - areas.findIndex((area) => area.id === b.id));
}

function workStyleLabel(id, value) {
  const question = workStyleQuestions.find((item) => item.id === id);
  return question?.options.find((option) => option.value === value)?.label || "";
}

function ratingDescription(average, ratingCount) {
  const taskLabel = ratingCount === 1 ? "Denne oppgaven" : "Oppgavene";
  if (average >= 4.5) return `Du vurderte ${taskLabel.toLowerCase()} i dette området som svært interessant${ratingCount === 1 ? "" : "e"}.`;
  if (average >= 3.5) return `${taskLabel} i dette området vekket tydelig interesse hos deg.`;
  if (average >= 2.5) return `Interessen din var blandet${ratingCount === 1 ? " for denne oppgaven" : " på tvers av oppgavene"} – det kan være verdt å utforske videre.`;
  return `${taskLabel} i dette området var mindre interessant${ratingCount === 1 ? "" : "e"} for deg akkurat nå.`;
}

function areaFitExplanation(area) {
  const topAspect = area.likedAspects?.[0]?.id;
  const activityText = topAspect ? likedAspectLabels[topAspect].toLowerCase() : "";
  const showedStrongCuriosity = area.curiosityAverage >= 4;
  return activityText
    ? showedStrongCuriosity
      ? `Dette kan være relevant å utforske hvis du liker å ${activityText}. Du uttrykte tydelig nysgjerrighet på å utforske området videre.`
      : `Dette kan være relevant å utforske hvis du liker å ${activityText}. Du kan teste området videre for å se om interessen vokser.`
    : showedStrongCuriosity
      ? "Dette kan være relevant å utforske videre. Du uttrykte tydelig nysgjerrighet på å utforske området."
      : "Dette kan være relevant å utforske videre. Prøv en konkret aktivitet før du trekker en konklusjon.";
}

function areaResultSummary(area) {
  const level = area.average >= 4
    ? "høy oppgaveinteresse"
    : area.average >= 3
      ? "blandet oppgaveinteresse"
      : "lavere oppgaveinteresse";
  return `Ditt resultat viser ${level} for <strong>${area.name}</strong>. ${areaDescriptions[area.id]}`;
}

function renderJobMarket(resultAreas, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const areaNames = resultAreas.map((area) => area.name).join(", ");
  container.innerHTML = `
    <article class="job-market-card source-card">
      <span class="source-label">Valg av utdanning</span>
      <h3>Sammenlign utdanninger</h3>
      <p>Se over 500 utdanninger opp mot jobb, lønn, videre studier og arbeidsmarked. Ikke alle tall finnes for alle utdanninger.</p>
      <div class="job-market-links">
        <a class="button button-outline job-search-link" href="https://sammenlign.utdanning.no" target="_blank" rel="noopener noreferrer">Åpne Sammenlign utdanninger <span aria-hidden="true">↗</span></a>
      </div>
    </article>
    <article class="job-market-card source-card">
      <span class="source-label">Historiske data · SSB</span>
      <h3>Hva skjer etter fullføring?</h3>
      <p>Undersøk studenttall, gjennomføring og senere sysselsetting. Historiske tall sier noe om utfallet – ikke hva som skjer med deg.</p>
      <div class="job-market-links">
        <a class="button button-outline job-search-link" href="https://www.ssb.no/utdanning/hoyere-utdanning/statistikk/studenter-i-universitets-og-hogskoleutdanning" target="_blank" rel="noopener noreferrer">Se utdanningsstatistikk <span aria-hidden="true">↗</span></a>
        <a class="button button-outline job-search-link" href="https://www.ssb.no/statbank/" target="_blank" rel="noopener noreferrer">Søk i SSB Statistikkbanken <span aria-hidden="true">↗</span></a>
      </div>
    </article>
    <article class="job-market-card source-card">
      <span class="source-label">Utforsk utdanninger · Utdanning.no</span>
      <h3>Finn konkrete veier videre</h3>
      <p>${areaNames ? `Se utdanninger og yrker som kan knyttes til ${areaNames}.` : "Se utdanninger, yrker og læresteder som kan passe interessene dine."}</p>
      <div class="job-market-links">
        <a class="button button-outline job-search-link" href="https://utdanning.no/interessevelgeren/#/utdanninger/" target="_blank" rel="noopener noreferrer">Utforsk utdanninger <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
}

function buildResultSummary() {
  const premium = state.tier === "premium";
  const rankedAreas = scoreAreas().slice(0, premium ? 5 : 3);
  return {
    tier: state.tier,
    createdAt: new Date().toISOString(),
    workStyle: { ...state.workStyle },
    areas: rankedAreas.map((area) => ({
      id: area.id,
      name: area.name,
      average: Number(area.average.toFixed(1)),
      ratings: area.ratings,
      ratingCount: area.ratingCount,
      curiosityAverage: Number(area.curiosityAverage.toFixed(1)),
      curiosityRatings: area.curiosityRatings,
      curiosityRatingCount: area.curiosityRatingCount,
      likedAspects: area.likedAspects
    }))
  };
}

function normalizeResultSummary(value) {
  if (!value || !Array.isArray(value.areas)) return null;
  const tier = value.tier === "premium" ? "premium" : value.tier === "free" ? "free" : null;
  if (!tier) return null;
  const areasById = new Map(areas.map((area) => [area.id, area]));
  const normalizedAreas = value.areas.slice(0, tier === "premium" ? 5 : 3).map((item) => {
    const area = areasById.get(item?.id);
    const average = Number(item?.average ?? item?.score);
    if (!area || !Number.isFinite(average) || average < 1 || average > 5) return null;
    const ratings = Array.isArray(item.ratings)
      ? item.ratings.filter((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5).slice(0, 5)
      : [];
    const rawCuriosityAverage = Number(item.curiosityAverage ?? item.curiosityScore);
    const curiosityAverage = Number.isFinite(rawCuriosityAverage) && rawCuriosityAverage >= 1 && rawCuriosityAverage <= 5
      ? Math.round(rawCuriosityAverage * 10) / 10
      : null;
    const curiosityRatings = Array.isArray(item.curiosityRatings)
      ? item.curiosityRatings.filter((rating) => Number.isInteger(rating) && rating >= 1 && rating <= 5).slice(0, 5)
      : [];
    const likedAspects = Array.isArray(item.likedAspects)
      ? item.likedAspects
        .filter((likedAspect) => likedAspectOptions.some((option) => option.id === likedAspect?.id) && Number.isInteger(likedAspect.count) && likedAspect.count > 0)
        .map((likedAspect) => ({ id: likedAspect.id, count: Math.min(5, likedAspect.count) }))
        .slice(0, likedAspectOptions.length)
      : [];
    return {
      ...area,
      average: Math.round(average * 10) / 10,
      ratings,
      ratingCount: Number.isInteger(item.ratingCount) ? Math.min(5, Math.max(0, item.ratingCount)) : ratings.length,
      curiosityAverage,
      curiosityRatings,
      curiosityRatingCount: Number.isInteger(item.curiosityRatingCount)
        ? Math.min(5, Math.max(0, item.curiosityRatingCount))
        : curiosityRatings.length,
      likedAspects
    };
  }).filter(Boolean);
  if (!normalizedAreas.length) return null;
  const storedWorkStyle = value.workStyle || value.areas?.find((item) => item?.workStyle)?.workStyle;
  const workStyle = storedWorkStyle && typeof storedWorkStyle === "object" ? {
    collaboration: ["team", "both", "alone"].includes(storedWorkStyle.collaboration) ? storedWorkStyle.collaboration : null,
    workType: ["practical", "both", "theoretical"].includes(storedWorkStyle.workType) ? storedWorkStyle.workType : null,
    pace: ["steady", "varied", "fast"].includes(storedWorkStyle.pace) ? storedWorkStyle.pace : null
  } : null;
  return { tier, areas: normalizedAreas, workStyle, createdAt: value.createdAt || value.created_at || new Date().toISOString() };
}

function renderResults(resultSummary) {
  const result = normalizeResultSummary(resultSummary || buildResultSummary());
  if (!result) {
    document.getElementById("result-auth-note").textContent = "Resultatet kunne ikke vises. Ta testen på nytt.";
    return;
  }
  state.currentResult = result;
  state.tier = result.tier;
  if (result.workStyle) state.workStyle = { ...result.workStyle };
  const premium = result.tier === "premium";
  const rankedAreas = result.areas;
  const heading = document.getElementById("result-heading");
  const subtitle = document.getElementById("result-subtitle");
  const results = document.getElementById("area-results");

  document.getElementById("result-tier").textContent = premium ? "NesteValg Premium · demo" : "NesteValg Basic · gratis";
  heading.innerHTML = premium ? 'Fem områder som<br><span>fanget interessen din.</span>' : 'Tre områder som<br><span>fanget interessen din.</span>';
  subtitle.textContent = premium
    ? "Her vises både interessen din for oppgavene og nysgjerrigheten på å utforske områdene videre."
    : "Dette er en første pekepinn på hva som fanget interessen og nysgjerrigheten din.";
  document.getElementById("areas-heading").textContent = premium ? "Dine topp 5 interesseområder" : "Dine topp 3 interesseområder";
  document.getElementById("areas-subtitle").textContent = premium
    ? "Sortert etter gjennomsnittlig interesse på fem oppgaver per område. Nysgjerrighet vises separat."
    : "De tre områdene som skåret høyest først, fikk to ekstra oppgaver. Antall svar vises for hvert område.";
  renderJobMarket(rankedAreas, "job-market-areas");
  document.getElementById("result-explanation").innerHTML = `
    <span class="result-info-icon" aria-hidden="true">i</span>
    <p><strong>Slik er resultatet laget:</strong> Områdene sorteres først etter hvor interessant du vurderte oppgavene. Ved lik interesse kommer nysgjerrighet først. I gratisversjonen starter alle områder med én oppgave; de tre som skårer høyest da, får to ekstra oppgaver hver. Derfor bygger områdene på ulikt antall svar. Valgene dine om hva du likte viser hvilke aktiviteter du valgte, ikke faste personlighetstrekk eller evner. Fritekstsvar analyseres ikke. Se resultatet som en start på utforskingen – ikke en fasit.</p>`;
  const workStyle = result.workStyle || state.workStyle;
  const workStyleSummary = document.getElementById("work-style-summary");
  const hasWorkStyle = workStyle && workStyleQuestions.some((item) => workStyle[item.id]);
  workStyleSummary.classList.toggle("hidden", !hasWorkStyle);
  if (hasWorkStyle) {
    workStyleSummary.innerHTML = `
      <span class="eyebrow">Din arbeidsstil</span>
      <h2>Slik liker du å jobbe</h2>
      <div class="work-style-summary-grid">
        ${workStyleQuestions.map((item) => workStyle[item.id] ? `
          <article>
            <span>${item.question}</span>
            <strong>${workStyleLabel(item.id, workStyle[item.id])}</strong>
          </article>` : "").join("")}
      </div>
      <p>Arbeidsstil er bare en ekstra pekepinn. Den beskriver preferanser, ikke evner eller om du «passer» i en utdanning.</p>`;
  }
  results.innerHTML = rankedAreas.map((area, index) => `
    <article class="area-result-card">
      <span class="area-rank">${String(index + 1).padStart(2, "0")}</span>
      <div class="area-result-copy">
        <span class="area-result-label">${area.ratingCount} ${area.ratingCount === 1 ? "oppgave" : "oppgaver"} vurdert</span>
        <h3>${area.name}</h3>
        <p>${ratingDescription(area.average, area.ratingCount)}</p>
        <p class="area-result-summary">${areaResultSummary(area)}</p>
        <p class="area-fit-explanation">${areaFitExplanation(area)}</p>
        <p class="area-rating-detail">${area.curiosityAverage === null
          ? "Nysgjerrighet: ikke registrert i dette eldre resultatet."
          : `Nysgjerrighet på å utforske mer: ${area.curiosityAverage.toFixed(1).replace(".", ",")} av 5`}
        </p>
        <p class="area-rating-detail">${area.likedAspects.length
          ? `Aktiviteter du valgte: ${area.likedAspects.slice(0, 2).map((likedAspect) => `${likedAspectLabels[likedAspect.id]} (${likedAspect.count})`).join(" · ")}`
          : "Hva du likte best: ikke registrert i dette eldre resultatet."}
        </p>
        ${premium ? `<p class="area-rating-detail">Dine interesseskårer: ${area.ratings.join(" · ")}</p>` : ""}
      </div>
      <div class="area-score"><strong>${area.average.toFixed(1).replace(".", ",")}</strong><span>oppgaveinteresse av 5</span></div>
      <details class="area-details">
        <summary>Les mer om fagområdet</summary>
        <p>${areaDescriptions[area.id]}</p>
        <a class="area-source-link" href="https://utdanning.no/interessevelgeren/#/utdanninger/" target="_blank" rel="noopener noreferrer">Utforsk utdanninger på Utdanning.no <span aria-hidden="true">↗</span></a>
      </details>
    </article>`).join("");

  document.getElementById("premium-extra-areas").classList.toggle("hidden", !premium);
  document.getElementById("extra-area-list").innerHTML = premiumExtraAreas.map((area) => `
    <article class="extra-area-card">
      <span class="unverified-tag">Opplysninger ikke faktasjekket</span>
      <h3>${area.name}</h3>
      <p class="extra-area-about">${area.about}</p>
      <details class="extra-area-details">
        <summary>Studier, yrker og studiesteder</summary>
        <dl>
          <div><dt>Studier du kan utforske</dt><dd>${area.studies}</dd></div>
          <div><dt>Studietyper</dt><dd>${area.types}</dd></div>
          <div><dt>Mulige yrker</dt><dd>${area.careers}</dd></div>
          <div><dt>Oppgitte studiesteder</dt><dd>${area.places}</dd></div>
        </dl>
      </details>
    </article>`).join("");

  document.getElementById("premium-next-steps").classList.toggle("hidden", !premium);
  document.getElementById("free-upgrade").classList.toggle("hidden", premium);
  document.getElementById("save-result").textContent = state.savedResultId ? "✓ Resultat lagret" : "Lagre resultat";
  document.getElementById("share-result-panel").classList.toggle("hidden", !state.shareUrl);
  if (state.shareUrl) document.getElementById("share-link").value = state.shareUrl;
  window.NVAuth.renderResultAuthState();
}

document.addEventListener("click", (event) => {
  const viewLink = event.target.closest("[data-view]");
  if (viewLink) {
    event.preventDefault();
    showView(viewLink.dataset.view);
    return;
  }

  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "start-free") startTest("free");
  if (action === "start-premium") startTest("premium");
  if (action === "next") nextTask();
  if (action === "previous") previousTask();
  if (action === "exit-test") showView("home");
  if (action === "retake") startTest(state.tier);
  if (action === "save-result") window.NVAuth.saveResult();
  if (action === "share-result") window.NVAuth.shareCurrentResult();
});

window.NVApp = { state, showView, startPreviewTest: () => startTest("free"), renderResults, renderJobMarket, normalizeResultSummary, areaDescriptions, likedAspectLabel };
