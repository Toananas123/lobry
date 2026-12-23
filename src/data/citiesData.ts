import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
  showLabel?: boolean;
  labelOffset?: { x: number; y: number };
}

interface CitySeed {
  slug: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  geoContext: string;
  housingTypes: string;
  neighborhoods: string[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
  showLabel?: boolean;
  labelOffset?: { x: number; y: number };
  focusIndex: number;
  customIntro?: string;
}

const CITY_SEEDS: CitySeed[] = [
  {
    slug: 'quimperle',
    name: 'Quimperlé',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: 'Siège social',
    driveTime: 'Sur place',
    geoContext:
      'Au confluent de l’Isole et de l’Ellé qui forment la Laïta, Quimperlé réunit un centre ancien aux toitures en ardoises pentues et de nombreux quartiers résidentiels exposés à l’humidité de la vallée.',
    housingTypes: 'Maisons anciennes en pierre de la Haute-Ville et de la Basse-Ville, pavillons, longères et bâtis de ville.',
    neighborhoods: ['Place Saint-Michel', 'Haute-Ville', 'Basse-Ville', 'Kerfleury', 'La Madeleine', 'Kergariou'],
    nearbySlugs: ['tremeven', 'mellac', 'baye', 'redene'],
    mapPos: { x: 268, y: 205 },
    showLabel: true,
    labelOffset: { x: 0, y: -16 },
    focusIndex: 0,
    customIntro:
      'Basée au 19 place Saint-Michel à Quimperlé (29300), Lobry Paul Couverture (4,8/5 sur 108 avis Google) intervient sur l’ensemble de la ville pour la couverture ardoise, la zinguerie, la charpente, le démoussage et la recherche de fuites.',
  },
  {
    slug: 'tremeven',
    name: 'Tréméven',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: '3 km de Quimperlé',
    driveTime: '5 min',
    geoContext:
      'Commune immédiatement contiguë au nord de Quimperlé, Tréméven présente un relief boisé et des maisons exposées aux dépôts végétaux et aux vents d’ouest.',
    housingTypes: 'Maisons individuelles récentes, pavillons familiaux et maisons bretonnes traditionnelles en pierre.',
    neighborhoods: ['Bourg', 'Loc Yvi', 'Kerguélen', 'Route de Querrien', 'Bords de l’Ellé'],
    nearbySlugs: ['quimperle', 'mellac', 'locunole', 'querrien'],
    mapPos: { x: 262, y: 152 },
    showLabel: true,
    labelOffset: { x: 0, y: -14 },
    focusIndex: 1,
  },
  {
    slug: 'mellac',
    name: 'Mellac',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: '4 km de Quimperlé',
    driveTime: '6 min',
    geoContext:
      'Limitrophe au nord-ouest de Quimperlé, Mellac alterne lotissements pavillonnaires, hameaux ruraux et exploitations dont les couvertures en ardoises demandent un suivi régulier.',
    housingTypes: 'Pavillons de lotissement, longères rénovées, maisons de bourg et annexes agricoles.',
    neighborhoods: ['Bourg', 'Kerléon', 'Kergavalan', 'Pen Prat', 'Route de Bannalec'],
    nearbySlugs: ['quimperle', 'baye', 'tremeven', 'le-trevoux'],
    mapPos: { x: 210, y: 170 },
    labelOffset: { x: 0, y: -14 },
    focusIndex: 2,
  },
  {
    slug: 'baye',
    name: 'Baye',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: '5 km de Quimperlé',
    driveTime: '7 min',
    geoContext:
      'Située entre Quimperlé et Riec-sur-Bélon, Baye subit les vents d’ouest venant de l’Atlantique qui sollicitent particulièrement les crochets d’ardoises, les faîtages et les gouttières.',
    housingTypes: 'Longères bretonnes, maisons néo-bretonnes et constructions contemporaines.',
    neighborhoods: ['Bourg', 'Kermorvan', 'Trévalec', 'Kervichard', 'Route de Riec'],
    nearbySlugs: ['quimperle', 'mellac', 'riec-sur-belon', 'moelan-sur-mer'],
    mapPos: { x: 196, y: 218 },
    labelOffset: { x: 0, y: 18 },
    focusIndex: 3,
  },
  {
    slug: 'redene',
    name: 'Rédené',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: '5 km de Quimperlé',
    driveTime: '8 min',
    geoContext:
      'Aux portes du Morbihan et de la vallée du Scorff, Rédené regroupe des maisons exposées à l’humidité matinale et à la prolifération des lichens sur les versants nord en ardoises.',
    housingTypes: 'Maisons en pierre du bourg, pavillons récents et propriétés arborées.',
    neighborhoods: ['Bourg', 'Kerfleury', 'Rosgrand', 'Kermoël', 'Route d’Arzano'],
    nearbySlugs: ['quimperle', 'arzano', 'pont-scorff', 'guidel'],
    mapPos: { x: 325, y: 212 },
    showLabel: true,
    labelOffset: { x: 0, y: -14 },
    focusIndex: 0,
  },
  {
    slug: 'clohars-carnoet',
    name: 'Clohars-Carnoët',
    postalCode: '29360',
    department: 'Finistère (29)',
    distanceFromBase: '11 km de Quimperlé',
    driveTime: '14 min',
    geoContext:
      'Entre l’estuaire de la Laïta, la forêt de Carnoët, Doëlan et Le Pouldu, les toitures de Clohars-Carnoët affrontent les embruns salins, les vents côtiers et les chutes de feuilles.',
    housingTypes: 'Maisons côtières en pierre, villas du Pouldu, maisons de pêcheurs à Doëlan et résidences secondaires.',
    neighborhoods: ['Bourg', 'Le Pouldu', 'Doëlan', 'Saint-Maurice', 'Forêt de Carnoët'],
    nearbySlugs: ['quimperle', 'moelan-sur-mer', 'guidel', 'redene'],
    mapPos: { x: 256, y: 298 },
    showLabel: true,
    labelOffset: { x: 0, y: 20 },
    focusIndex: 3,
  },
  {
    slug: 'moelan-sur-mer',
    name: 'Moëlan-sur-Mer',
    postalCode: '29350',
    department: 'Finistère (29)',
    distanceFromBase: '11 km de Quimperlé',
    driveTime: '15 min',
    geoContext:
      'Commune littorale ouverte sur l’Atlantique entre Brigneau, Merrien et Kerfany, Moëlan-sur-Mer expose les ardoises, crochets inox et éléments de zinguerie aux vents marins et aux embruns.',
    housingTypes: 'Maisons de bourg, demeures côtières, longères et habitations autour des ports de Brigneau et Merrien.',
    neighborhoods: ['Bourg', 'Brigneau', 'Merrien', 'Kerfany-les-Pins', 'Kergroës'],
    nearbySlugs: ['clohars-carnoet', 'riec-sur-belon', 'baye', 'quimperle'],
    mapPos: { x: 185, y: 282 },
    showLabel: true,
    labelOffset: { x: -12, y: 20 },
    focusIndex: 2,
  },
  {
    slug: 'riec-sur-belon',
    name: 'Riec-sur-Bélon',
    postalCode: '29340',
    department: 'Finistère (29)',
    distanceFromBase: '12 km de Quimperlé',
    driveTime: '15 min',
    geoContext:
      'Bordée par les rias du Bélon et de l’Aven, Riec-sur-Bélon conjugue climat maritime doux et environnement arboré favorisant l’encrassement des ardoises et des gouttières.',
    housingTypes: 'Maisons de caractère en granit, longères rénovées et maisons néo-bretonnes.',
    neighborhoods: ['Bourg', 'Port de Bélon', 'Rosbras', 'Kercanic', 'Route de Pont-Aven'],
    nearbySlugs: ['moelan-sur-mer', 'baye', 'le-trevoux', 'bannalec'],
    mapPos: { x: 120, y: 242 },
    showLabel: true,
    labelOffset: { x: 4, y: 20 },
    focusIndex: 1,
  },
  {
    slug: 'le-trevoux',
    name: 'Le Trévoux',
    postalCode: '29380',
    department: 'Finistère (29)',
    distanceFromBase: '11 km de Quimperlé',
    driveTime: '14 min',
    geoContext:
      'Situé entre Mellac, Riec-sur-Bélon et Bannalec, Le Trévoux se caractérise par un habitat diffus et des toitures ardoise entourées de bocage et de grands arbres.',
    housingTypes: 'Longères, fermes rénovées, maisons de bourg et pavillons individuels.',
    neighborhoods: ['Bourg', 'Kerlaouen', 'Lanorgard', 'Route de Bannalec', 'Route de Riec'],
    nearbySlugs: ['mellac', 'bannalec', 'riec-sur-belon', 'baye'],
    mapPos: { x: 145, y: 176 },
    labelOffset: { x: 0, y: -14 },
    focusIndex: 0,
  },
  {
    slug: 'bannalec',
    name: 'Bannalec',
    postalCode: '29380',
    department: 'Finistère (29)',
    distanceFromBase: '15 km de Quimperlé',
    driveTime: '17 min',
    geoContext:
      'Au nord-ouest de Quimperlé, Bannalec s’étend sur un vaste territoire mêlant bourg commerçant et hameaux ruraux dont les couvertures anciennes nécessitent un entretien suivi.',
    housingTypes: 'Maisons de ville du bourg, longères rurales, maisons néo-bretonnes et pavillons.',
    neighborhoods: ['Centre-bourg', 'Gare', 'Loge Coucou', 'Kerguélen', 'Route de Scaër'],
    nearbySlugs: ['scaer', 'le-trevoux', 'mellac', 'saint-thurien'],
    mapPos: { x: 120, y: 118 },
    showLabel: true,
    labelOffset: { x: 0, y: -15 },
    focusIndex: 1,
  },
  {
    slug: 'scaer',
    name: 'Scaër',
    postalCode: '29390',
    department: 'Finistère (29)',
    distanceFromBase: '23 km de Quimperlé',
    driveTime: '25 min',
    geoContext:
      'À la limite nord-ouest du Pays de Quimperlé, Scaër connaît des épisodes pluvieux et venteux marqués qui mettent à l’épreuve les faîtages, solins et gouttières des habitations.',
    housingTypes: 'Maisons traditionnelles bretonnes, longères en granit et lotissements résidentiels.',
    neighborhoods: ['Centre-bourg', 'Coadry', 'Penker', 'Route de Bannalec', 'Route de Quimperlé'],
    nearbySlugs: ['bannalec', 'saint-thurien', 'querrien', 'le-trevoux'],
    mapPos: { x: 76, y: 66 },
    showLabel: true,
    labelOffset: { x: 10, y: -14 },
    focusIndex: 0,
  },
  {
    slug: 'saint-thurien',
    name: 'Saint-Thurien',
    postalCode: '29380',
    department: 'Finistère (29)',
    distanceFromBase: '17 km de Quimperlé',
    driveTime: '20 min',
    geoContext:
      'Commune rurale du nord de Quimperlé Communauté, Saint-Thurien abrite de nombreuses maisons en pierre entourées de bois et d’eaux vives propices aux mousses sur toiture.',
    housingTypes: 'Maisons de campagne, longères, corps de ferme rénovés et pavillons.',
    neighborhoods: ['Bourg', 'Kerven', 'Le Guernec', 'Vallée de l’Isole', 'Route de Querrien'],
    nearbySlugs: ['querrien', 'bannalec', 'scaer', 'mellac'],
    mapPos: { x: 196, y: 84 },
    labelOffset: { x: 0, y: -14 },
    focusIndex: 3,
  },
  {
    slug: 'querrien',
    name: 'Querrien',
    postalCode: '29310',
    department: 'Finistère (29)',
    distanceFromBase: '13 km de Quimperlé',
    driveTime: '15 min',
    geoContext:
      'Au nord de Tréméven et de Quimperlé, Querrien possède un riche patrimoine de maisons anciennes en pierre et d’habitations rurales aux toitures d’ardoises exigeantes.',
    housingTypes: 'Longères anciennes, maisons de bourg en granit, pavillons et granges rénovées.',
    neighborhoods: ['Bourg', 'La Clarté', 'Kervidal', 'Route de Locunolé', 'Route de Quimperlé'],
    nearbySlugs: ['tremeven', 'locunole', 'saint-thurien', 'guilligomarch'],
    mapPos: { x: 266, y: 78 },
    showLabel: true,
    labelOffset: { x: 0, y: -14 },
    focusIndex: 0,
  },
  {
    slug: 'locunole',
    name: 'Locunolé',
    postalCode: '29310',
    department: 'Finistère (29)',
    distanceFromBase: '10 km de Quimperlé',
    driveTime: '14 min',
    geoContext:
      'Située à proximité des Roches du Diable et de la vallée de l’Ellé, Locunolé combine relief encaissé et forte humidité naturelle, ce qui accélère le développement des mousses sur les ardoises.',
    housingTypes: 'Maisons en pierre de la vallée, longères, chalets et pavillons.',
    neighborhoods: ['Bourg', 'Roches du Diable', 'Kerlaouënan', 'Route de Guilligomarc’h', 'Bords de l’Ellé'],
    nearbySlugs: ['tremeven', 'querrien', 'guilligomarch', 'arzano'],
    mapPos: { x: 318, y: 120 },
    labelOffset: { x: 0, y: -14 },
    focusIndex: 3,
  },
  {
    slug: 'guilligomarch',
    name: 'Guilligomarc’h',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: '14 km de Quimperlé',
    driveTime: '18 min',
    geoContext:
      'Sur les hauteurs verdoyantes bordées par le Scorff et l’Ellé, Guilligomarc’h compte des habitations rurales exposées au vent, aux feuilles et aux intempéries hivernales.',
    housingTypes: 'Longères traditionnelles, fermes rénovées, maisons de bourg et résidences.',
    neighborhoods: ['Bourg', 'Saint-Éloi', 'Kerroc’h', 'Bords du Scorff', 'Route d’Arzano'],
    nearbySlugs: ['arzano', 'locunole', 'querrien', 'pont-scorff'],
    mapPos: { x: 382, y: 108 },
    labelOffset: { x: 0, y: -14 },
    focusIndex: 1,
  },
  {
    slug: 'arzano',
    name: 'Arzano',
    postalCode: '29300',
    department: 'Finistère (29)',
    distanceFromBase: '9 km de Quimperlé',
    driveTime: '12 min',
    geoContext:
      'Commune finistérienne frontalière du Morbihan le long du Scorff, Arzano associe propriétés arborées et maisons de bourg aux couvertures en ardoises naturelles.',
    housingTypes: 'Maisons en granit, longères, pavillons résidentiels et propriétés de campagne.',
    neighborhoods: ['Bourg', 'Kerguélen', 'Kerancur', 'Vallée du Scorff', 'Route de Rédené'],
    nearbySlugs: ['redene', 'guilligomarch', 'locunole', 'pont-scorff'],
    mapPos: { x: 378, y: 172 },
    showLabel: true,
    labelOffset: { x: 0, y: -14 },
    focusIndex: 2,
  },
  {
    slug: 'pont-scorff',
    name: 'Pont-Scorff',
    postalCode: '56620',
    department: 'Morbihan (56)',
    distanceFromBase: '12 km de Quimperlé',
    driveTime: '14 min',
    geoContext:
      'À quelques minutes de Quimperlé côté Morbihan, la cité d’art de Pont-Scorff regroupe un centre historique en granit et des quartiers pavillonnaires le long du Scorff.',
    housingTypes: 'Maisons anciennes du centre historique, maisons de caractère, pavillons et ateliers.',
    neighborhoods: ['Centre historique', 'Bas-Pont-Scorff', 'Kervégant', 'Saint-Urchaut', 'Route de Gestel'],
    nearbySlugs: ['redene', 'arzano', 'gestel', 'caudan'],
    mapPos: { x: 422, y: 205 },
    showLabel: true,
    labelOffset: { x: 0, y: -15 },
    focusIndex: 0,
  },
  {
    slug: 'gestel',
    name: 'Gestel',
    postalCode: '56530',
    department: 'Morbihan (56)',
    distanceFromBase: '14 km de Quimperlé',
    driveTime: '16 min',
    geoContext:
      'Située juste à l’est de Rédené et de Guidel, Gestel réunit de nombreux pavillons et maisons récentes autour d’un bourg tranquille proche de Lorient.',
    housingTypes: 'Pavillons familiaux, maisons contemporaines en ardoises et longères rénovées.',
    neighborhoods: ['Bourg', 'Kerven', 'Kerguélen', 'Route de Pont-Scorff', 'Route de Guidel'],
    nearbySlugs: ['pont-scorff', 'guidel', 'caudan', 'redene'],
    mapPos: { x: 416, y: 256 },
    labelOffset: { x: 0, y: -14 },
    focusIndex: 1,
  },
  {
    slug: 'guidel',
    name: 'Guidel',
    postalCode: '56520',
    department: 'Morbihan (56)',
    distanceFromBase: '13 km de Quimperlé',
    driveTime: '15 min',
    geoContext:
      'Face à Clohars-Carnoët sur la rive morbihannaise de la Laïta, Guidel expose directement ses toitures aux embruns océaniques, au vent de mer et aux pluies battantes.',
    housingTypes: 'Maisons côtières, villas de Guidel-Plages, pavillons de bourg et longères.',
    neighborhoods: ['Bourg', 'Guidel-Plages', 'Bas-Pouldu', 'Kerhuën', 'Locmiquélic'],
    nearbySlugs: ['clohars-carnoet', 'gestel', 'redene', 'pont-scorff'],
    mapPos: { x: 356, y: 292 },
    showLabel: true,
    labelOffset: { x: 0, y: 20 },
    focusIndex: 2,
  },
  {
    slug: 'caudan',
    name: 'Caudan',
    postalCode: '56850',
    department: 'Morbihan (56)',
    distanceFromBase: '18 km de Quimperlé',
    driveTime: '18 min',
    geoContext:
      'Aux portes de l’agglomération lorientaise et à moins de 20 minutes de Quimperlé, Caudan compte un parc varié de maisons individuelles, bâtiments anciens et extensions.',
    housingTypes: 'Pavillons de lotissement, maisons néo-bretonnes, longères et locaux artisanaux.',
    neighborhoods: ['Centre-bourg', 'Kério', 'Lanester limite', 'Kerpont', 'Route de Pont-Scorff'],
    nearbySlugs: ['pont-scorff', 'gestel', 'guidel', 'arzano'],
    mapPos: { x: 472, y: 236 },
    showLabel: true,
    labelOffset: { x: -4, y: 19 },
    focusIndex: 0,
  },
];

const PROJECT_TEMPLATES = [
  {
    title: 'Intervention nacelle & réfection de toiture',
    description:
      'Intervention avec le camion-nacelle Lobry Paul Couverture pour la reprise de rives, ardoises, recherche de fuites et zinguerie.',
    image: IMAGES.gbpNacelleFuites,
    imageAlt: 'Camion-nacelle Lobry Paul Couverture en intervention sur une toiture en ardoises',
  },
  {
    title: 'Pose de gouttières sur maison en granit',
    description:
      'Installation et remplacement de gouttières zinc le long d’une maison bretonne en pierre avec lucarnes en ardoises naturelles.',
    image: IMAGES.gbpLongereGouttiere,
    imageAlt: 'Pose de gouttières sur maison bretonne en pierre et toiture ardoise',
  },
  {
    title: 'Nettoyage & démoussage ardoise à la nacelle',
    description:
      'Démoussage complet d’un versant en ardoises et traitement anti-mousse réalisé avec nacelle élévatrice.',
    image: IMAGES.gbpDemoussageNacelle,
    imageAlt: 'Nettoyage et démoussage de toiture en ardoises à la nacelle',
  },
  {
    title: 'Reprise de faîtage et arêtiers terre cuite',
    description:
      'Remise en état de faîtages, arêtiers en terre cuite et contrôle des ardoises pour une étanchéité durable.',
    image: IMAGES.gbpFaitageArdoise,
    imageAlt: 'Réfection de faîtage et arêtiers terre cuite sur toiture ardoise',
  },
];

function buildCity(seed: CitySeed): CitySeoPage {
  const deptShort = seed.department.includes('29') ? '29' : '56';
  const proj = PROJECT_TEMPLATES[seed.focusIndex % PROJECT_TEMPLATES.length];

  return {
    slug: seed.slug,
    route: `/couvreur-${seed.slug}`,
    name: seed.name,
    postalCode: seed.postalCode,
    department: seed.department,
    distanceFromBase: seed.distanceFromBase,
    driveTime: seed.driveTime,
    seoTitle: `Couvreur à ${seed.name} (${seed.postalCode}) | Lobry Paul Couverture`,
    metaDescription: `Artisan couvreur à ${seed.name} (${seed.postalCode}, ${deptShort}) : couverture ardoise, zinguerie, gouttières, charpente, Velux, démoussage et fuites. 4,8/5 (108 avis Google). 07 80 46 60 17.`,
    h1:
      seed.slug === 'quimperle'
        ? `Artisan couvreur à Quimperlé (29300)`
        : `Couvreur à ${seed.name} (${seed.postalCode})`,
    targetKeywords: [
      `Couvreur ${seed.name}`,
      `toiture ardoise ${seed.name}`,
      `démoussage ${seed.postalCode}`,
      `zinguerie ${seed.name}`,
    ],
    heroIntro:
      seed.customIntro ||
      `Située à ${seed.distanceFromBase.toLowerCase()} (${seed.driveTime}), la commune de ${seed.name} fait partie de la zone d’intervention directe de Lobry Paul Couverture (4,8/5 sur 108 avis Google) pour tous travaux de couverture ardoise, zinguerie, charpente et entretien.`,
    localContextTitle: `Travaux de couverture et d’entretien adaptés à ${seed.name}`,
    localContextBody: `${seed.geoContext} Nous assurons le diagnostic sur place, le remplacement des ardoises abîmées, la reprise des gouttières et zingueries ainsi que le démoussage adapté aux toitures locales.`,
    housingTypes: seed.housingTypes,
    neighborhoods: seed.neighborhoods,
    priorityServices: [
      {
        title: 'Couverture ardoise (neuf & rénovation)',
        detail: `Pose neuve, réfection complète ou remplacement d’ardoises à ${seed.name} avec finitions de faîtage et rives.`,
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Recherche de fuites & réparations',
        detail: 'Localisation rapide des infiltrations, reprise des solins, crochets et mise hors d’eau de votre toit.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Zinguerie, gouttières & descentes',
        detail: 'Pose et réparation de gouttières zinc, alu ou PVC, chéneaux, noues et habillages de rives.',
        targetRoute: '/couverture-toiture',
      },
      {
        title: 'Nettoyage, démoussage & charpente',
        detail: 'Traitement anti-mousse des ardoises, reprise de liteaux/charpente et pose de fenêtres de toit Velux.',
        targetRoute: '/travaux-facade',
      },
    ],
    localProject: {
      title: `${proj.title} — secteur ${seed.name}`,
      description: proj.description,
      image: proj.image,
      imageAlt: `${proj.imageAlt} (${seed.name}, ${seed.postalCode})`,
    },
    faqs: [
      {
        question: `Intervenez-vous rapidement à ${seed.name} (${seed.postalCode}) ?`,
        answer:
          seed.slug === 'quimperle'
            ? 'Oui, le siège de Lobry Paul Couverture est situé au 19 place Saint-Michel à Quimperlé. Appelez le 07 80 46 60 17 du lundi au vendredi de 8h à 20h et le samedi de 9h à 19h.'
            : `Oui, ${seed.name} se trouve à ${seed.distanceFromBase.toLowerCase()} (${seed.driveTime}) de notre base à Quimperlé. Appelez le 07 80 46 60 17 pour convenir d’une visite de diagnostic.`,
      },
      {
        question: `Le devis est-il gratuit pour un chantier à ${seed.name} ?`,
        answer:
          'Oui, la visite de diagnostic et l’établissement du devis écrit détaillé sont gratuits et sans engagement.',
      },
      {
        question: `Réalisez-vous la réparation et le démoussage de toiture ardoise à ${seed.name} ?`,
        answer:
          'Oui, nous intervenons pour le remplacement d’ardoises cassées, la recherche de fuites, la zinguerie, la charpente ainsi que le nettoyage et le traitement anti-mousse des ardoises.',
      },
    ],
    nearbySlugs: seed.nearbySlugs,
    mapPos: seed.mapPos,
    showLabel: seed.showLabel,
    labelOffset: seed.labelOffset,
  };
}

export const CITIES: CitySeoPage[] = CITY_SEEDS.map(buildCity);

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
