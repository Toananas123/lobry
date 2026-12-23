export const SITE_INFO = {
  brandName: 'Lobry Paul Couverture',
  shortBrand: 'Lobry Couverture',
  legalName: 'LOBRY PAUL',
  ownerName: 'Paul Lobry',
  legalForm: 'Entrepreneur individuel (micro-entreprise)',
  siren: '888 093 085',
  siret: '888 093 085 00015',
  apeCode: '43.91B',
  apeLabel: 'Travaux de couverture par éléments',
  rneStartDate: '13/08/2020',
  rcsNote: 'Inscription RCS Quimper en septembre 2020',
  googleRating: '4,8',
  googleReviewCount: 108,
  slogan:
    'Artisan couvreur à Quimperlé (29300) et dans le Pays de Quimperlé : couverture ardoise et chaume, zinguerie, charpente, recherche de fuites, démoussage et rénovation de toiture.',
  phoneDisplay: '07 80 46 60 17',
  phoneHref: 'tel:+33780466017',
  phoneSchema: '+33780466017',
  phoneSecondaryDisplay: '07 80 30 94 59',
  phoneSecondaryHref: 'tel:+33780309459',
  phoneSecondaryNote: 'Numéro affiché sur PagesJaunes et Cylex',
  email: '',
  emailHref: '',
  websiteUrl: 'https://www.lobry-couverture29.fr',
  websiteDisplay: 'lobry-couverture29.fr',
  streetAddress: '19 place Saint-Michel',
  postalCode: '29300',
  city: 'Quimperlé',
  department: 'Finistère (29)',
  region: 'Pays de Quimperlé · Finistère (29) & Morbihan (56)',
  siteAddress: '5 rue Isole, 29300 Quimperlé (adresse affichée sur le site lobry-couverture29.fr)',
  hoursShort: 'Lun–Ven 8h–20h · Sam 9h–19h',
  hoursDetail: 'Lundi – Vendredi : 08h00 – 20h00 · Samedi : 09h00 – 19h00',
  emergencyNote: 'Recherche de fuites et dépannage toiture sur appel téléphonique',
  addressNote:
    'Siège au registre & fiche Google : 19 place Saint-Michel, 29300 Quimperlé · Interventions dans tout le Pays de Quimperlé (29 & 56).',
  logoUrl: '/assets/lobry/logo-transparent.png',
};

export const IMAGES = {
  // Photos réelles de chantiers (fiche Google Business Profile Lobry Paul Couverture)
  gbpLongereGouttiere: '/assets/aistudio/6D981DDB-075B-4929-8877-6A69C32E699B_0be7ae11.jpeg',
  gbpNacelleFuites: '/assets/aistudio/886204FD-AEC1-4BCA-945E-3E789ED20107_e9a17124.jpeg',
  gbpDemoussageNacelle: '/assets/aistudio/CA0EE344-276F-40B9-A4BE-915D69745B8E_2c391d2a.jpeg',
  gbpFaitageArdoise: '/assets/aistudio/E1AF23AF-CB80-4096-BCD4-8166148C12D8_9eb8a23d.jpeg',
  gbpTraitementResine: '/assets/aistudio/20F90D8E-BD63-43FB-8FFA-258C82C7AF16_aedb8509.jpeg',
  gbpLongereRenovation: '/assets/aistudio/C1EF8B10-3CB3-4C40-9467-1205556E088B_095cc3aa.jpeg',
  // Visuels complémentaires du site officiel lobry-couverture29.fr
  heroRoof: '/assets/aistudio/6D981DDB-075B-4929-8877-6A69C32E699B_0be7ae11.jpeg',
  heroReference: '/assets/aistudio/886204FD-AEC1-4BCA-945E-3E789ED20107_e9a17124.jpeg',
  ardoiseDetail: '/assets/lobry/pose-ardoise-detail.jpg',
  zinguerie: '/assets/lobry/zinguerie-gouttiere.jpg',
  charpenteVelux: '/assets/lobry/charpente-velux.jpg',
  nettoyageArdoise: '/assets/lobry/nettoyage-ardoise-avant-apres.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'couverture' | 'facade';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const ROOFING_SERVICES: ServiceItem[] = [
  {
    id: 'couverture-ardoise-neuf-renovation',
    index: '01',
    category: 'couverture',
    title: 'Couverture ardoise : neuf et rénovation complète',
    shortTitle: 'Couverture ardoise',
    tagline: 'Pose de toiture neuve, réfection complète et remplacement d’ardoises naturelles ou de chaume.',
    description:
      'Adaptée au climat breton et au bâti du Pays de Quimperlé, notre pose de couverture en ardoises au crochet assure une tenue durable face au vent et aux pluies. Nous intervenons en construction neuve comme en rénovation complète, avec contrôle des liteaux, écran sous-toiture et finitions soignées.',
    image: IMAGES.gbpLongereRenovation,
    imageAlt: 'Rénovation de couverture en ardoises sur longère en pierre par Lobry Paul Couverture',
    deliverables: [
      'Dépose de l’ancienne couverture et préparation du support',
      'Pose de liteaux, contrelattage et écran sous-toiture',
      'Pose d’ardoises naturelles ou réfection de couverture en chaume',
      'Finitions de faîtage, pignons, noues et arêtiers',
    ],
    idealFor: 'Maisons bretonnes, longères, rénovations complètes ou extensions neuves.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'reparation-toiture-fuites',
    index: '02',
    category: 'couverture',
    title: 'Réparation de toiture et recherche de fuites',
    shortTitle: 'Réparation & fuites',
    tagline: 'Diagnostic précis des infiltrations et remplacement rapide des ardoises cassées ou glissées.',
    description:
      'Une ardoise décrochée après un coup de vent, un faîtage fissuré ou un raccord de cheminée affaibli suffit à provoquer des infiltrations. Nous recherchons l’origine exacte de la fuite et assurons la remise en état durable et la maintenance de votre couverture.',
    image: IMAGES.gbpNacelleFuites,
    imageAlt: 'Camion-nacelle Lobry Paul Couverture en intervention de recherche de fuites et réparation toiture',
    deliverables: [
      'Inspection de la couverture et localisation précise de l’infiltration',
      'Remplacement d’ardoises cassées, fissurées ou envolées',
      'Reprise des crochets, faîtages, solins et abergements',
      'Mise hors d’eau et sécurisation de la toiture',
    ],
    idealFor: 'Fuites après intempéries, ardoises déplacées, traces d’humidité sous comble.',
    estimatedDelay: 'Intervention rapide sur appel',
  },
  {
    id: 'zinguerie-gouttieres',
    index: '03',
    category: 'couverture',
    title: 'Zinguerie, gouttières et eaux pluviales',
    shortTitle: 'Zinguerie & gouttières',
    tagline: 'Pose et réparation de gouttières, chéneaux, descentes et habillage de rives.',
    description:
      'Une évacuation des eaux pluviales efficace protège vos façades et vos soubassements contre l’humidité. Nous posons, remplaçons et réparons les gouttières, descentes, dauphins, solins et éléments de zinguerie sur mesure.',
    image: IMAGES.gbpLongereGouttiere,
    imageAlt: 'Pose de gouttières zinc sur maison bretonne en granit à toiture ardoise',
    deliverables: [
      'Pose et remplacement de gouttières zinc, alu ou PVC',
      'Installation de descentes pluviales, naissances et dauphins',
      'Réparation de fuites, joints, soudures et crochets',
      'Façonnage des rives, solins, noues et bandeaux',
    ],
    idealFor: 'Gouttières percées, débordements ou rénovation de zinguerie complète.',
    estimatedDelay: '1 à 2 jours en moyenne',
  },
  {
    id: 'charpente-elements-bois',
    index: '04',
    category: 'couverture',
    title: 'Charpente traditionnelle et reprises bois',
    shortTitle: 'Charpente',
    tagline: 'Consolidation, modification et remplacement des bois de structure avant couverture.',
    description:
      'Lors d’une réfection de toiture ou suite à une infiltration prolongée, nous contrôlons l’état des éléments de charpente (liteaux, chevrons, pannes, voliges) et procédons aux réparations ou renforcements nécessaires pour garantir la solidité du toit.',
    image: IMAGES.charpenteVelux,
    imageAlt: 'Charpente bois neuve avec chevêtres de fenêtres de toit Velux',
    deliverables: [
      'Diagnostic visuel des pièces de charpente accessibles',
      'Remplacement des liteaux, chevrons et bois abîmés',
      'Modification ou renforcement de charpente pour ouverture',
      'Contrôle de la planéité avant la repose des ardoises',
    ],
    idealFor: 'Rénovation de charpente ancienne, aménagement de combles ou reprise localisée.',
    estimatedDelay: 'Sur devis après visite',
  },
  {
    id: 'pose-fenetres-toit-velux',
    index: '05',
    category: 'couverture',
    title: 'Pose de fenêtres de toit / Velux',
    shortTitle: 'Fenêtres de toit',
    tagline: 'Installation ou remplacement de fenêtres de toit pour éclairer et ventiler vos combles.',
    description:
      'Nous créons le chevêtre sur votre charpente, intégrons la fenêtre de toit et assurons le raccord d’étanchéité complet avec l’ardoise environnante pour une luminosité naturelle et une parfaite isolation à l’eau.',
    image: IMAGES.charpenteVelux,
    imageAlt: 'Intégration de fenêtres de toit Velux sur charpente bois',
    deliverables: [
      'Conseil sur l’emplacement et les dimensions de la fenêtre',
      'Création du chevêtre dans la charpente existante',
      'Pose de la fenêtre de toit et du raccord d’étanchéité ardoise',
      'Réajustement des ardoises périphériques et contrôle final',
    ],
    idealFor: 'Combles aménagés, pièce mansardée ou remplacement d’une ancienne fenêtre de toit.',
    estimatedDelay: '1 à 2 jours par fenêtre',
  },
  {
    id: 'nettoyage-demoussage-toiture',
    index: '06',
    category: 'couverture',
    title: 'Nettoyage, démoussage et traitement de toiture',
    shortTitle: 'Nettoyage & démoussage',
    tagline: 'Élimination des mousses, lichens et traces vertes avec traitement protecteur.',
    description:
      'Exposées à l’humidité océanique du Finistère sud et du Morbihan, les toitures en ardoise accumulent mousses et lichens qui retiennent l’eau. Nous nettoyons votre couverture avec une méthode adaptée au matériau avant d’appliquer un traitement anti-mousse et hydrofuge.',
    image: IMAGES.gbpDemoussageNacelle,
    imageAlt: 'Nettoyage et démoussage de toiture ardoise à la nacelle par Lobry Paul Couverture',
    deliverables: [
      'Nettoyage respectueux des ardoises sans agresser le support',
      'Élimination complète des mousses, lichens et résidus',
      'Application d’un traitement anti-mousse curatif et préventif',
      'Nettoyage des gouttières et évacuation des résidus',
    ],
    idealFor: 'Toitures ardoise ternies, verdies ou situées près d’arbres et vallées humides.',
    estimatedDelay: '1 à 2 jours selon surface',
  },
];

export const FACADE_SERVICES: ServiceItem[] = [
  {
    id: 'bardage-bois-aluminium',
    index: '01',
    category: 'facade',
    title: 'Bardage bois et aluminium',
    shortTitle: 'Bardage extérieur',
    tagline: 'Protection et habillage durable des pignons, façades et lucarnes.',
    description:
      'Le bardage bois ou aluminium protège efficacement les murs les plus exposés aux intempéries du Finistère tout en modernisant l’aspect extérieur de la maison. Nous réalisons la pose avec ventilation arrière et finitions de rives et d’angles.',
    image: IMAGES.gbpTraitementResine,
    imageAlt: 'Intervention sur toiture ardoise et façade bardée avec camion Lobry Couverture',
    deliverables: [
      'Étude du support et choix du matériau (bois ou aluminium)',
      'Pose de l’ossature de fixation ventilée',
      'Installation soignée des lames de bardage et grilles',
      'Finitions d’étanchéité autour des ouvertures et rives',
    ],
    idealFor: 'Pignons exposés au vent, rénovation esthétique ou protection d’extension.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'maintenance-entretien-toiture',
    index: '02',
    category: 'facade',
    title: 'Maintenance de couverture et gouttières',
    shortTitle: 'Maintenance',
    tagline: 'Visite préventive, nettoyage des gouttières et remplacement des ardoises fragilisées.',
    description:
      'Un contrôle régulier permet de prévenir les infiltrations et de prolonger la durée de vie de votre toiture. Nous vérifions l’état des ardoises, des crochets, des faîtages et assurons le curage des gouttières et descentes.',
    image: IMAGES.zinguerie,
    imageAlt: 'Entretien et maintenance de gouttières zinc et descentes pluviales',
    deliverables: [
      'Vérification visuelle des versants, faîtages et rives',
      'Remplacement préventif des ardoises cassées ou glissées',
      'Nettoyage des gouttières, chéneaux et regards',
      'Bilan clair de l’état général de la couverture',
    ],
    idealFor: 'Entretien annuel, préparation à l’hiver ou après tempête.',
    estimatedDelay: 'Demi-journée à 1 journée',
  },
  {
    id: 'nettoyage-demoussage-exterieur',
    index: '03',
    category: 'facade',
    title: 'Démoussage et traitement protecteur',
    shortTitle: 'Démoussage',
    tagline: 'Redonnez son éclat d’origine à une toiture en ardoise envahie par les lichens.',
    description:
      'La différence avant/après est immédiate : débarrassée de sa pellicule grise et des mousses, l’ardoise retrouve sa teinte naturelle et évacue mieux les eaux de pluie.',
    image: IMAGES.gbpDemoussageNacelle,
    imageAlt: 'Démoussage de toiture ardoise avec nacelle élévatrice en Bretagne',
    deliverables: [
      'Diagnostic du type d’ardoise et du niveau d’encrassement',
      'Nettoyage soigné respectant la surface minérale',
      'Application d’un traitement fongicide / anti-mousse',
      'Contrôle des gouttières en fin d’intervention',
    ],
    idealFor: 'Toitures ternies ou exposées aux embruns et à l’humidité de la Laïta et du Scorff.',
    estimatedDelay: '1 à 2 jours',
  },
  {
    id: 'reprise-etancheite-raccords',
    index: '04',
    category: 'facade',
    title: 'Reprise d’étanchéité et points singuliers',
    shortTitle: 'Étanchéité',
    tagline: 'Sécurisation des solins, noues, joues de lucarnes et souches de cheminée.',
    description:
      'La majorité des fuites apparaissent aux jonctions entre la couverture et les murs, cheminées ou fenêtres de toit. Nous reprenons chaque point singulier avec des matériaux adaptés pour rétablir une étanchéité fiable.',
    image: IMAGES.gbpFaitageArdoise,
    imageAlt: 'Reprise de faîtage et arêtiers terre cuite sur toiture en ardoises',
    deliverables: [
      'Contrôle des solins, noues, bandes de rive et abergements',
      'Remplacement des joints et raccords d’étanchéité usés',
      'Reprise de l’ardoise autour des lucarnes et cheminées',
      'Vérification de l’écoulement des eaux de ruissellement',
    ],
    idealFor: 'Suintements autour des cheminées, murs pignons ou fenêtres de toit.',
    estimatedDelay: 'Sur devis après diagnostic',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...ROOFING_SERVICES, ...FACADE_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'couverture' | 'zinguerie' | 'charpente' | 'nettoyage';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'intervention-nacelle-quimperle',
    title: 'Intervention nacelle & réfection de rives',
    city: 'Quimperlé (29)',
    citySlug: 'quimperle',
    category: 'couverture',
    categoryLabel: 'Couverture & fuites',
    summary:
      'Intervention avec le camion-nacelle Lobry Paul Couverture pour la reprise des rives, bandeaux, ardoises et la recherche d’infiltrations en hauteur.',
    beforeAfterNote: 'Accès sécurisé nacelle · intervention 29/56',
    details: ['Camion-nacelle dédié', 'Reprise rives & ardoises', 'Recherche de fuites'],
    image: IMAGES.gbpNacelleFuites,
    imageAlt: 'Camion-nacelle Lobry Paul Couverture en intervention à Quimperlé',
  },
  {
    id: 'gouttieres-maison-granit-moelan',
    title: 'Pose de gouttières sur maison en granit',
    city: 'Moëlan-sur-Mer (29)',
    citySlug: 'moelan-sur-mer',
    category: 'zinguerie',
    categoryLabel: 'Zinguerie',
    summary:
      'Installation complète de gouttières zinc le long d’une maison bretonne traditionnelle en pierre avec lucarnes en ardoises naturelles.',
    beforeAfterNote: 'Évacuation pluviale adaptée au bâti ancien',
    details: ['Gouttières zinc', 'Fixation sur façade pierre', 'Contrôle des lucarnes'],
    image: IMAGES.gbpLongereGouttiere,
    imageAlt: 'Pose de gouttières zinc sur maison bretonne en granit',
  },
  {
    id: 'demoussage-nacelle-clohars',
    title: 'Nettoyage & démoussage à la nacelle',
    city: 'Clohars-Carnoët (29)',
    citySlug: 'clohars-carnoet',
    category: 'nettoyage',
    categoryLabel: 'Nettoyage toiture',
    summary:
      'Nettoyage et démoussage d’une toiture en ardoises et reprise des zingueries en hauteur à l’aide d’une nacelle élévatrice.',
    beforeAfterNote: 'Versant assaini et traité contre les lichens',
    details: ['Travail sécurisé à la nacelle', 'Élimination des mousses', 'Entretien façade & rives'],
    image: IMAGES.gbpDemoussageNacelle,
    imageAlt: 'Artisan en nacelle nettoyant une toiture ardoise et sa façade',
  },
  {
    id: 'faitage-aretiers-tremeven',
    title: 'Faîtage & arêtiers terre cuite',
    city: 'Tréméven (29)',
    citySlug: 'tremeven',
    category: 'couverture',
    categoryLabel: 'Faîtage & ardoise',
    summary:
      'Reprise et contrôle de faîtages et arêtiers terre cuite sur croisement de pans en ardoises naturelles, avec accès par échelle de toit.',
    beforeAfterNote: 'Lignes de faîtage et arêtiers étanches',
    details: ['Faîtage terre cuite', 'Arêtiers alignés', 'Contrôle des ardoises'],
    image: IMAGES.gbpFaitageArdoise,
    imageAlt: 'Vue du toit : faîtage et arêtiers terre cuite sur ardoises naturelles',
  },
  {
    id: 'traitement-resine-hydrofuge-redene',
    title: 'Traitement anti-mousse & hydrofuge',
    city: 'Rédené (29)',
    citySlug: 'redene',
    category: 'nettoyage',
    categoryLabel: 'Traitement toiture',
    summary:
      'Installation des échelles de toit sur maison en ardoises pour démoussage, traitement anti-mousse et application résine/hydrofuge.',
    beforeAfterNote: 'Protection durable contre l’humidité bretonne',
    details: ['Traitement anti-mousse', 'Résine & hydrofuge', 'Véhicule d’intervention 29/56'],
    image: IMAGES.gbpTraitementResine,
    imageAlt: 'Intervention traitement toiture ardoise avec fourgon Lobry Paul Couverture',
  },
  {
    id: 'renovation-longere-pierre-riec',
    title: 'Rénovation de longère & pose de Velux',
    city: 'Riec-sur-Bélon (29)',
    citySlug: 'riec-sur-belon',
    category: 'charpente',
    categoryLabel: 'Rénovation & Velux',
    summary:
      'Travaux de réparation, remplacement d’ardoises et intervention autour des fenêtres de toit Velux sur une grande longère bretonne en pierre.',
    beforeAfterNote: 'Couverture ancienne sécurisée et ventilée',
    details: ['Toiture de longère pierre', 'Reprise autour des Velux', 'Remplacement d’ardoises'],
    image: IMAGES.gbpLongereRenovation,
    imageAlt: 'Chantier sur grande longère bretonne en pierre avec échelles de toit et Velux',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  category: 'couverture' | 'zinguerie' | 'charpente' | 'nettoyage';
  categoryLabel: string;
}

/**
 * Photos réelles issues de la fiche Google Business Profile Lobry Paul Couverture
 * + 3 détails techniques complémentaires issus de lobry-couverture29.fr
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gbp-nacelle-fuites',
    src: IMAGES.gbpNacelleFuites,
    alt: 'Camion-nacelle Lobry Paul Couverture en intervention sur toiture ardoise à Quimperlé',
    label: 'Camion-nacelle & rives',
    category: 'couverture',
    categoryLabel: 'Photo Google Business',
  },
  {
    id: 'gbp-longere-gouttiere',
    src: IMAGES.gbpLongereGouttiere,
    alt: 'Pose de gouttières zinc sur maison bretonne en granit à toiture ardoise',
    label: 'Gouttières sur granit',
    category: 'zinguerie',
    categoryLabel: 'Photo Google Business',
  },
  {
    id: 'gbp-demoussage-nacelle',
    src: IMAGES.gbpDemoussageNacelle,
    alt: 'Couvreur en nacelle pour démoussage et entretien de toiture en ardoises',
    label: 'Démoussage à la nacelle',
    category: 'nettoyage',
    categoryLabel: 'Photo Google Business',
  },
  {
    id: 'gbp-faitage-ardoise',
    src: IMAGES.gbpFaitageArdoise,
    alt: 'Faîtage et arêtiers terre cuite sur couverture en ardoises naturelles',
    label: 'Faîtage & arêtiers',
    category: 'couverture',
    categoryLabel: 'Photo Google Business',
  },
  {
    id: 'gbp-traitement-resine',
    src: IMAGES.gbpTraitementResine,
    alt: 'Intervention traitement hydrofuge et anti-mousse avec fourgon Lobry Couverture',
    label: 'Traitement & hydrofuge',
    category: 'nettoyage',
    categoryLabel: 'Photo Google Business',
  },
  {
    id: 'gbp-longere-renovation',
    src: IMAGES.gbpLongereRenovation,
    alt: 'Rénovation de couverture et Velux sur grande longère bretonne en pierre',
    label: 'Longère pierre & Velux',
    category: 'charpente',
    categoryLabel: 'Photo Google Business',
  },
  {
    id: 'gal-pose-ardoise-crochet',
    src: IMAGES.ardoiseDetail,
    alt: 'Couvreur posant des ardoises naturelles au crochet sur liteaux bois',
    label: 'Pose d’ardoises au crochet',
    category: 'couverture',
    categoryLabel: 'Détail de pose',
  },
  {
    id: 'gal-charpente-velux',
    src: IMAGES.charpenteVelux,
    alt: 'Charpente traditionnelle bois avec fenêtres de toit intégrées',
    label: 'Charpente & fenêtres de toit',
    category: 'charpente',
    categoryLabel: 'Charpente & Velux',
  },
  {
    id: 'gal-nettoyage-avant-apres',
    src: IMAGES.nettoyageArdoise,
    alt: 'Comparatif avant et après nettoyage et démoussage d’un toit en ardoises',
    label: 'Avant / Après nettoyage',
    category: 'nettoyage',
    categoryLabel: 'Démoussage',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Appel ou demande de devis',
    description:
      'Contactez Lobry Paul Couverture au 07 80 46 60 17 ou utilisez le formulaire en précisant votre commune et le type de travaux.',
  },
  {
    number: '02',
    title: 'Visite et diagnostic sur place',
    description:
      'Déplacement depuis Quimperlé pour examiner la couverture, la zinguerie, la charpente ou l’origine d’une fuite.',
  },
  {
    number: '03',
    title: 'Devis gratuit et détaillé',
    description:
      'Les prestations, matériaux (ardoise, zinc, chaume, bois) et délais sont précisés clairement par écrit avant travaux.',
  },
  {
    number: '04',
    title: 'Réalisation soignée et suivi',
    description:
      'Chantier planifié du lundi au samedi, finitions propres et contrôle final de l’écoulement et de l’étanchéité.',
  },
];

export const VERIFIED_COMMITMENTS = [
  {
    title: 'Note Google : 4,8 / 5 sur 108 avis',
    detail:
      'Fiche Google Business Profile « Lobry Paul Couverture » située au 19 place Saint-Michel à Quimperlé (29300).',
  },
  {
    title: 'Entreprise enregistrée (SIREN 888 093 085)',
    detail:
      'LOBRY PAUL — Entrepreneur individuel (micro-entreprise). SIRET du siège : 888 093 085 00015 · APE 43.91B (Couverture). Activité enregistrée depuis août 2020.',
  },
  {
    title: 'Horaires étendus du lundi au samedi',
    detail:
      'Joignable du lundi au vendredi de 08h00 à 20h00 et le samedi de 09h00 à 19h00 au 07 80 46 60 17.',
  },
  {
    title: 'Devis gratuit & attestations sur demande',
    detail:
      'Présentation écrite et détaillée avant tout engagement. Les attestations d’assurance en vigueur sont transmises sur demande avec le devis.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Quelles prestations propose Lobry Paul Couverture à Quimperlé ?',
    answer:
      'Nous réalisons les travaux de couverture (ardoise, neuf, rénovation complète, réparation, remplacement d’ardoises, chaume), de zinguerie (gouttières, descentes, solins, rives), de charpente, de pose de fenêtres de toit (Velux), de bardage bois/aluminium, ainsi que la recherche de fuites, le nettoyage et le démoussage de toiture.',
  },
  {
    question: 'Dans quelles villes autour de Quimperlé intervenez-vous ?',
    answer:
      'Basée à Quimperlé (29300), l’entreprise intervient dans les 16 communes de Quimperlé Communauté (Tréméven, Mellac, Baye, Rédené, Clohars-Carnoët, Moëlan-sur-Mer, Riec-sur-Bélon, Le Trévoux, Bannalec, Scaër, Saint-Thurien, Querrien, Locunolé, Guilligomarc’h, Arzano) ainsi que dans les communes limitrophes du Morbihan (Pont-Scorff, Guidel, Gestel, Caudan).',
  },
  {
    question: 'Quels sont les horaires d’ouverture et le numéro de contact ?',
    answer:
      'Lobry Paul Couverture est joignable du lundi au vendredi de 08h00 à 20h00 et le samedi de 09h00 à 19h00 au 07 80 46 60 17. Vous pouvez également déposer une demande de devis gratuit via le formulaire en ligne.',
  },
  {
    question: 'Quelle est l’adresse officielle de l’entreprise ?',
    answer:
      'Le siège enregistré au registre national des entreprises et sur la fiche Google (4,8/5 sur 108 avis) est situé au 19 place Saint-Michel, 29300 Quimperlé. Le site historique lobry-couverture29.fr mentionne également le 5 rue Isole, 29300 Quimperlé.',
  },
  {
    question: 'Proposez-vous un devis gratuit avant travaux ?',
    answer:
      'Oui, chaque intervention débute par un échange téléphonique et une visite sur place afin d’établir un devis écrit gratuit et sans engagement.',
  },
];
