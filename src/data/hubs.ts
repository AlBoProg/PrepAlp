import type { Lang } from './ui';

type HubText = { h1: string; description: string; intro: string[] };

/** Text of the theme hubs. Only describe guides that are online. */
export const hubs: Record<string, Record<Lang, HubText>> = {
  winter: {
    de: {
      h1: 'Winter & Schnee: Ausrüstung für die Berge',
      description: 'Schneeschuhe für die Schweiz: Kaufberatung mit Richtpreisen in CHF, markierte Routen nach Kanton und die wichtigsten Sicherheitsregeln.',
      intro: [
        'Im Winter bietet die Schweiz Hunderte pink signalisierte Winterwanderwege und Schneeschuhtrails. Hier findest du die Ausrüstung, die du dafür wirklich brauchst, mit Richtpreisen in CHF und Händlern, die in die Schweiz liefern.',
        'Für alles abseits markierter Routen gilt: zuerst das Lawinenbulletin des SLF lesen und eine Lawinenausbildung machen. Wir stellen nur markierte Routen vor.',
      ],
    },
    fr: {
      h1: 'Hiver et neige : l’équipement pour la montagne',
      description: 'Raquettes à neige en Suisse : guide d’achat avec prix indicatifs en CHF, itinéraires balisés par canton et règles de sécurité essentielles.',
      intro: [
        'En hiver, la Suisse compte des centaines de sentiers de randonnée hivernale et d’itinéraires raquettes balisés en rose. Vous trouverez ici l’équipement vraiment utile, avec des prix indicatifs en CHF et des marchands qui livrent en Suisse.',
        'Hors des itinéraires balisés, une règle : consulter le bulletin d’avalanches du SLF et suivre une formation. Nous ne présentons que des itinéraires balisés.',
      ],
    },
    it: {
      h1: 'Inverno e neve: l’attrezzatura per la montagna',
      description: 'Ciaspole in Svizzera: guida all’acquisto con prezzi indicativi in CHF, percorsi segnalati per cantone e regole di sicurezza essenziali.',
      intro: [
        'D’inverno la Svizzera offre centinaia di sentieri invernali e percorsi con le ciaspole segnalati in rosa. Qui trovi l’attrezzatura davvero utile, con prezzi indicativi in CHF e rivenditori che consegnano in Svizzera.',
        'Fuori dai percorsi segnalati vale una regola: consultare il bollettino valanghe dell’SLF e seguire una formazione. Presentiamo solo percorsi segnalati.',
      ],
    },
  },
  hiking: {
    de: {
      h1: 'Wandern in der Schweiz: die Ausrüstung',
      description: 'Wanderschuhe, Rucksäcke und Wanderstöcke für die Schweizer Berge: worauf es ankommt, welche Modelle passen, Richtpreise in CHF.',
      intro: [
        'Rund 65 000 Kilometer markierte Wanderwege: Die Schweiz ist ein Wanderland. Hier findest du Kaufberatung zu Schuhen, Rucksäcken und Stöcken für Tages- und Bergwanderungen.',
      ],
    },
    fr: {
      h1: 'Randonnée en Suisse : bien choisir son équipement',
      description: 'Chaussures, sacs à dos et bâtons pour la montagne suisse : ce qui compte, quels modèles choisir, prix indicatifs en CHF.',
      intro: [
        'Environ 65 000 kilomètres de sentiers balisés : la Suisse est un pays de randonnée. Vous trouverez ici des guides d’achat sur les chaussures, les sacs et les bâtons, pour la journée comme pour la montagne.',
      ],
    },
    it: {
      h1: 'Escursionismo in Svizzera: scegliere l’attrezzatura',
      description: 'Scarponi, zaini e bastoncini per le montagne svizzere: cosa conta, quali modelli scegliere, prezzi indicativi in CHF.',
      intro: [
        'Circa 65 000 chilometri di sentieri segnalati: la Svizzera è un paese di escursionisti. Qui trovi guide all’acquisto su scarponi, zaini e bastoncini, per le gite di un giorno e per la montagna.',
      ],
    },
  },
  camping: {
    de: {
      h1: 'Camping & Biwak in der Schweiz',
      description: 'Regeln für Wildcampen und Biwakieren je Kanton, Zelte, Schlafsäcke und Kocher, mit Richtpreisen in CHF.',
      intro: [
        'Wildcampen ist in der Schweiz nicht grundsätzlich verboten, die Regeln unterscheiden sich aber je nach Kanton und Gemeinde. Hier findest du die Regeln und die passende Ausrüstung.',
      ],
    },
    fr: {
      h1: 'Camping et bivouac en Suisse',
      description: 'Règles du camping sauvage et du bivouac canton par canton, tentes, sacs de couchage et réchauds, avec prix indicatifs en CHF.',
      intro: [
        'Le camping sauvage n’est pas interdit par principe en Suisse, mais les règles changent selon le canton et la commune. Vous trouverez ici les règles et l’équipement adapté.',
      ],
    },
    it: {
      h1: 'Campeggio e bivacco in Svizzera',
      description: 'Regole per il campeggio libero e il bivacco cantone per cantone, tende, sacchi a pelo e fornelli, con prezzi indicativi in CHF.',
      intro: [
        'In Svizzera il campeggio libero non è vietato in linea di principio, ma le regole cambiano da un cantone e da un comune all’altro. Qui trovi le regole e l’attrezzatura adatta.',
      ],
    },
  },
  prep: {
    de: {
      h1: 'Vorsorge: Notvorrat, Notfallradio, Fluchtrucksack',
      description: 'Notvorrat nach den Empfehlungen des BWL, Notfallradio mit DAB+ und UKW, Fluchtrucksack, Stromausfall und Notfallset fürs Auto.',
      intro: [
        'Das Bundesamt für wirtschaftliche Landesversorgung (BWL) empfiehlt jedem Haushalt einen Notvorrat für rund eine Woche. Hier findest du, was dazugehört, und die Geräte, die bei einem Stromausfall wirklich helfen.',
      ],
    },
    fr: {
      h1: 'Préparation : provisions, radio, sac d’évacuation',
      description: 'Provisions d’urgence selon l’OFAE, radio d’urgence DAB+ et FM, sac d’évacuation, panne de courant et kit voiture pour l’hiver.',
      intro: [
        'L’Office fédéral pour l’approvisionnement économique du pays (OFAE) recommande à chaque ménage des provisions pour environ une semaine. Vous trouverez ici ce qu’elles doivent contenir et le matériel vraiment utile en cas de panne de courant.',
      ],
    },
    it: {
      h1: 'Preparazione: scorte, radio, zaino d’emergenza',
      description: 'Scorte d’emergenza secondo l’UFAE, radio d’emergenza DAB+ e FM, zaino d’emergenza, blackout e kit per l’auto in inverno.',
      intro: [
        'L’Ufficio federale per l’approvvigionamento economico del Paese (UFAE) raccomanda a ogni economia domestica scorte per circa una settimana. Qui trovi cosa devono contenere e il materiale davvero utile in caso di blackout.',
      ],
    },
  },
  destinations: {
    de: {
      h1: 'Wohin in der Schweiz: Touren nach Region',
      description: 'Markierte Schneeschuh- und Winterrouten in der Schweiz, Region für Region, mit Schwierigkeit, Länge und Zugang.',
      intro: [
        'Wo kann man in der Schweiz Schneeschuhwandern? Hier sammeln wir markierte Routen Kanton für Kanton, mit Schwierigkeit, Länge und Ausgangspunkt. Für die passende Ausrüstung siehe unsere Kaufberatung.',
      ],
    },
    fr: {
      h1: 'Où aller en Suisse : itinéraires par région',
      description: 'Itinéraires raquettes et randonnée hivernale balisés en Suisse, région par région, avec difficulté, distance et accès.',
      intro: [
        'Où faire des raquettes en Suisse ? Nous rassemblons ici des itinéraires balisés canton par canton, avec difficulté, distance et point de départ. Pour l’équipement, voyez nos guides d’achat.',
      ],
    },
    it: {
      h1: 'Dove andare in Svizzera: itinerari per regione',
      description: 'Percorsi con le ciaspole ed escursioni invernali segnalati in Svizzera, regione per regione, con difficoltà, distanza e accesso.',
      intro: [
        'Dove ciaspolare in Svizzera? Qui raccogliamo percorsi segnalati cantone per cantone, con difficoltà, distanza e punto di partenza. Per l’attrezzatura vedi le nostre guide all’acquisto.',
      ],
    },
  },
};

/** Home page copy */
export const homeText: Record<Lang, { title: string; description: string; h1: string; lead: string; safety: string }> = {
  de: {
    title: 'PrepAlp – Outdoor-Ratgeber für die Schweiz',
    description: 'Unabhängige Ratgeber für Wandern, Camping, Winter und Vorsorge in der Schweiz: Ausrüstung, Richtpreise in CHF, offizielle Quellen.',
    h1: 'Wohin in der Schweiz, und womit',
    lead: 'Schneeschuhtrails, Biwakregeln, Ausrüstung und Notvorrat. Die Angaben stammen von Kantonen, Tourismusbüros und vom Bund, mit dem Datum der Erhebung.',
    safety: 'Für Lawinen, Hochtouren und Notfälle verweisen wir immer auf die offiziellen Stellen: SLF, SAC, BFU und Rega.',
  },
  fr: {
    title: 'PrepAlp – Guides outdoor pour la Suisse',
    description: 'Guides indépendants pour la randonnée, le camping, l’hiver et la préparation en Suisse : équipement, prix indicatifs en CHF, sources officielles.',
    h1: 'Où aller, et avec quoi, en Suisse',
    lead: 'Sentiers raquettes, règles de bivouac, matériel et réserves d’urgence. Les infos viennent des cantons, des offices du tourisme et de la Confédération, avec la date du relevé.',
    safety: 'Pour les avalanches, la haute montagne et les urgences, nous renvoyons toujours aux sources officielles : SLF, CAS, BPA et Rega.',
  },
  it: {
    title: 'PrepAlp – Guide outdoor per la Svizzera',
    description: 'Guide indipendenti per escursionismo, campeggio, inverno e preparazione in Svizzera: attrezzatura, prezzi indicativi in CHF, fonti ufficiali.',
    h1: 'Dove andare in Svizzera, e con cosa',
    lead: 'Percorsi per ciaspole, regole del bivacco, attrezzatura e scorte d’emergenza. Le informazioni vengono dai cantoni, dagli uffici turistici e dalla Confederazione, con la data del rilevamento.',
    safety: 'Per valanghe, alta montagna ed emergenze rimandiamo sempre alle fonti ufficiali: SLF, CAS, UPI e Rega.',
  },
};
