import type { Lang } from './ui';

type HubText = { h1: string; description: string; intro: string[]; planned: string[] };

/** Text of the 4 theme hubs. `planned` lists upcoming guides (shown without links). */
export const hubs: Record<string, Record<Lang, HubText>> = {
  winter: {
    de: {
      h1: 'Winter & Schnee: Ausrüstung für die Schweizer Berge',
      description: 'Schneeschuhe, Winterwandern und Skitouren in der Schweiz: Ratgeber, Richtpreise in CHF und die wichtigsten Sicherheitsregeln.',
      intro: [
        'Im Winter bietet die Schweiz Hunderte pink signalisierte Winterwanderwege und Schneeschuhtrails. Hier findest du die Ausrüstung, die du dafür wirklich brauchst, mit Richtpreisen in CHF und Händlern, die in die Schweiz liefern.',
        'Für alles abseits markierter Routen gilt: zuerst das Lawinenbulletin des SLF lesen und eine Lawinenausbildung machen. Wir empfehlen Material, keine Touren.',
      ],
      planned: ['Winterwandern in der Schweiz: die richtige Ausrüstung', 'Skitouren: Ausrüstung für Einsteiger'],
    },
    fr: {
      h1: 'Hiver et neige : l’équipement pour la montagne suisse',
      description: 'Raquettes, randonnée hivernale et ski de randonnée en Suisse : guides d’achat, prix indicatifs en CHF et règles de sécurité essentielles.',
      intro: [
        'En hiver, la Suisse compte des centaines de sentiers de randonnée hivernale et d’itinéraires raquettes balisés en rose. Vous trouverez ici l’équipement vraiment utile, avec des prix indicatifs en CHF et des marchands qui livrent en Suisse.',
        'Hors des itinéraires balisés, une règle : consulter le bulletin d’avalanches du SLF et suivre une formation. Nous conseillons du matériel, jamais un itinéraire.',
      ],
      planned: ['Randonnée hivernale en Suisse : l’équipement indispensable', 'Ski de randonnée : le matériel pour débuter'],
    },
    it: {
      h1: 'Inverno e neve: l’attrezzatura per le montagne svizzere',
      description: 'Ciaspole, escursioni invernali e sci alpinismo in Svizzera: guide all’acquisto, prezzi indicativi in CHF e regole di sicurezza essenziali.',
      intro: [
        'D’inverno la Svizzera offre centinaia di sentieri invernali e percorsi con le ciaspole segnalati in rosa. Qui trovi l’attrezzatura davvero utile, con prezzi indicativi in CHF e rivenditori che consegnano in Svizzera.',
        'Fuori dai percorsi segnalati vale una regola: consultare il bollettino valanghe dell’SLF e seguire una formazione. Consigliamo materiale, mai itinerari.',
      ],
      planned: ['Escursioni invernali in Svizzera: l’attrezzatura indispensabile', 'Sci alpinismo: il materiale per iniziare'],
    },
  },
  hiking: {
    de: {
      h1: 'Wandern in der Schweiz: Ausrüstung und Packlisten',
      description: 'Wanderschuhe, Rucksäcke, Stöcke und Packlisten für Bergwanderungen in der Schweiz, mit Richtpreisen in CHF.',
      intro: [
        'Rund 65 000 Kilometer markierte Wanderwege: Die Schweiz ist ein Wanderland. In diesem Bereich findest du Packlisten und Kaufberatung für Tages- und Bergwanderungen.',
      ],
      planned: ['Packliste Bergwanderung Schweiz', 'Beste Wanderschuhe für die Alpen', 'Stirnlampe für Berg und Stromausfall'],
    },
    fr: {
      h1: 'Randonnée en Suisse : équipement et listes de sac',
      description: 'Chaussures, sacs à dos, bâtons et listes de sac pour la randonnée en montagne en Suisse, avec prix indicatifs en CHF.',
      intro: [
        'Environ 65 000 kilomètres de sentiers balisés : la Suisse est un pays de randonnée. Vous trouverez ici des listes de sac et des guides d’achat pour la randonnée à la journée et en montagne.',
      ],
      planned: ['Que mettre dans son sac pour une rando en montagne', 'Meilleures chaussures de randonnée pour les Alpes', 'Lampe frontale pour la montagne et les pannes'],
    },
    it: {
      h1: 'Escursionismo in Svizzera: attrezzatura e liste per lo zaino',
      description: 'Scarponi, zaini, bastoncini e liste per lo zaino per le escursioni in montagna in Svizzera, con prezzi indicativi in CHF.',
      intro: [
        'Circa 65 000 chilometri di sentieri segnalati: la Svizzera è un paese di escursionisti. Qui trovi liste per lo zaino e guide all’acquisto per escursioni di un giorno e in montagna.',
      ],
      planned: ['Cosa mettere nello zaino per un’escursione in montagna', 'I migliori scarponi per le Alpi', 'Lampada frontale per la montagna e i blackout'],
    },
  },
  camping: {
    de: {
      h1: 'Camping & Biwak in der Schweiz',
      description: 'Regeln für Wildcampen und Biwakieren je Kanton, Zelte, Schlafsäcke und Kocher, mit Richtpreisen in CHF.',
      intro: [
        'Wildcampen ist in der Schweiz nicht grundsätzlich verboten, die Regeln unterscheiden sich aber je nach Kanton und Gemeinde. Hier findest du die Regeln und die passende Ausrüstung.',
      ],
      planned: ['Wildcampen und Biwakieren in der Schweiz: Regeln nach Kanton', 'Bestes leichtes Zelt fürs Biwak', 'Campingkocher: welche Gaskartusche in der Schweiz'],
    },
    fr: {
      h1: 'Camping et bivouac en Suisse',
      description: 'Règles du camping sauvage et du bivouac canton par canton, tentes, sacs de couchage et réchauds, avec prix indicatifs en CHF.',
      intro: [
        'Le camping sauvage n’est pas interdit par principe en Suisse, mais les règles changent selon le canton et la commune. Vous trouverez ici les règles et l’équipement adapté.',
      ],
      planned: ['Bivouac et camping sauvage en Suisse : les règles canton par canton', 'Meilleure tente légère pour le bivouac', 'Réchaud de camping : quelle cartouche trouver en Suisse'],
    },
    it: {
      h1: 'Campeggio e bivacco in Svizzera',
      description: 'Regole per il campeggio libero e il bivacco cantone per cantone, tende, sacchi a pelo e fornelli, con prezzi indicativi in CHF.',
      intro: [
        'In Svizzera il campeggio libero non è vietato in linea di principio, ma le regole cambiano da un cantone e da un comune all’altro. Qui trovi le regole e l’attrezzatura adatta.',
      ],
      planned: ['Bivacco e campeggio libero in Svizzera: le regole cantone per cantone', 'La migliore tenda leggera per il bivacco', 'Fornello da campeggio: quale cartuccia trovare in Svizzera'],
    },
  },
  prep: {
    de: {
      h1: 'Vorsorge & Sicherheit: Notvorrat, Notfallradio, Stromausfall',
      description: 'Notvorrat nach den Empfehlungen des BWL, Notfallradio mit DAB+ und UKW, Powerstations und Notfallset fürs Auto.',
      intro: [
        'Das Bundesamt für wirtschaftliche Landesversorgung (BWL) empfiehlt jedem Haushalt einen Notvorrat für rund eine Woche. Hier findest du, was dazugehört, und die Geräte, die bei einem Stromausfall wirklich helfen.',
      ],
      planned: ['Notvorrat Schweiz: die komplette Liste', 'Bestes Notfallradio für die Schweiz (DAB+ und UKW)', 'Notfallset fürs Auto im Winter'],
    },
    fr: {
      h1: 'Préparation et sécurité : provisions, radio d’urgence, panne de courant',
      description: 'Provisions d’urgence selon l’OFAE, radio d’urgence DAB+ et FM, stations électriques et kit voiture pour l’hiver.',
      intro: [
        'L’Office fédéral pour l’approvisionnement économique du pays (OFAE) recommande à chaque ménage des provisions pour environ une semaine. Vous trouverez ici ce qu’elles doivent contenir et le matériel vraiment utile en cas de panne de courant.',
      ],
      planned: ['Provisions d’urgence en Suisse : la liste complète', 'Meilleure radio d’urgence pour la Suisse (DAB+ et FM)', 'Kit d’urgence voiture pour l’hiver'],
    },
    it: {
      h1: 'Preparazione e sicurezza: scorte, radio d’emergenza, blackout',
      description: 'Scorte d’emergenza secondo l’UFAE, radio d’emergenza DAB+ e FM, power station e kit per l’auto in inverno.',
      intro: [
        'L’Ufficio federale per l’approvvigionamento economico del Paese (UFAE) raccomanda a ogni economia domestica scorte per circa una settimana. Qui trovi cosa devono contenere e il materiale davvero utile in caso di blackout.',
      ],
      planned: ['Scorte d’emergenza in Svizzera: la lista completa', 'La migliore radio d’emergenza per la Svizzera (DAB+ e FM)', 'Kit d’emergenza per l’auto in inverno'],
    },
  },
  destinations: {
    de: {
      h1: 'Wohin in der Schweiz: Touren nach Region',
      description: 'Markierte Schneeschuh- und Winterrouten in der Schweiz, Region für Region, mit Schwierigkeit, Länge und Zugang.',
      intro: [
        'Wo kann man in der Schweiz Schneeschuhwandern? Hier sammeln wir markierte Routen Kanton für Kanton, mit Schwierigkeit, Länge und Ausgangspunkt. Für die passende Ausrüstung siehe unsere Kaufberatung.',
      ],
      planned: ['Schneeschuhwandern im Kanton Waadt', 'Schneeschuhwandern im Wallis', 'Winterwandern in der Westschweiz'],
    },
    fr: {
      h1: 'Où aller en Suisse : itinéraires par région',
      description: 'Itinéraires raquettes et randonnée hivernale balisés en Suisse, région par région, avec difficulté, distance et accès.',
      intro: [
        'Où faire des raquettes en Suisse ? Nous rassemblons ici des itinéraires balisés canton par canton, avec difficulté, distance et point de départ. Pour l’équipement, voyez nos guides d’achat.',
      ],
      planned: ['Raquettes à neige dans le canton de Vaud', 'Raquettes à neige en Valais', 'Randonnée hivernale en Suisse romande'],
    },
    it: {
      h1: 'Dove andare in Svizzera: itinerari per regione',
      description: 'Percorsi con le ciaspole ed escursioni invernali segnalati in Svizzera, regione per regione, con difficoltà, distanza e accesso.',
      intro: [
        'Dove ciaspolare in Svizzera? Qui raccogliamo percorsi segnalati cantone per cantone, con difficoltà, distanza e punto di partenza. Per l’attrezzatura vedi le nostre guide all’acquisto.',
      ],
      planned: ['Ciaspole nel Canton Vaud', 'Ciaspole in Vallese', 'Escursioni invernali nella Svizzera romanda'],
    },
  },
};

/** Home page copy */
export const homeText: Record<Lang, { title: string; description: string; h1: string; lead: string; safety: string }> = {
  de: {
    title: 'PrepAlp – Outdoor-Ratgeber für die Schweiz',
    description: 'Unabhängige Ratgeber für Wandern, Camping, Winter und Vorsorge in der Schweiz: Ausrüstung, Richtpreise in CHF, offizielle Quellen.',
    h1: 'Gut ausgerüstet in den Schweizer Bergen',
    lead: 'Ratgeber für Wandern, Camping, Winter und Vorsorge: klare Antworten, Richtpreise in CHF und nur Händler, die in die Schweiz liefern.',
    safety: 'Für Lawinen, Hochtouren und Notfälle verweisen wir immer auf die offiziellen Stellen: SLF, SAC, BFU und Rega.',
  },
  fr: {
    title: 'PrepAlp – Guides outdoor pour la Suisse',
    description: 'Guides indépendants pour la randonnée, le camping, l’hiver et la préparation en Suisse : équipement, prix indicatifs en CHF, sources officielles.',
    h1: 'Bien équipé dans les montagnes suisses',
    lead: 'Des guides pour la randonnée, le camping, l’hiver et la préparation : des réponses claires, des prix indicatifs en CHF et uniquement des marchands qui livrent en Suisse.',
    safety: 'Pour les avalanches, la haute montagne et les urgences, nous renvoyons toujours aux sources officielles : SLF, CAS, BPA et Rega.',
  },
  it: {
    title: 'PrepAlp – Guide outdoor per la Svizzera',
    description: 'Guide indipendenti per escursionismo, campeggio, inverno e preparazione in Svizzera: attrezzatura, prezzi indicativi in CHF, fonti ufficiali.',
    h1: 'Ben attrezzati sulle montagne svizzere',
    lead: 'Guide per escursionismo, campeggio, inverno e preparazione: risposte chiare, prezzi indicativi in CHF e solo rivenditori che consegnano in Svizzera.',
    safety: 'Per valanghe, alta montagna ed emergenze rimandiamo sempre alle fonti ufficiali: SLF, CAS, UPI e Rega.',
  },
};
