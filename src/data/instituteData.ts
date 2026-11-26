export interface SpotlightItem {
  id: string;
  tabLabel: string;
  variant: 'navy' | 'terracotta';
  headline: string;
  summary: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  articleId: string;
}

export interface DispatchArticle {
  id: string;
  sectionLabel: string;
  date: string;
  title: string;
  author: string;
  affiliation: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  figureCaption: string;
  paragraphs: string[];
  citation: string;
}

export interface UpcomingEvent {
  id: string;
  date: string;
  time: string;
  type: 'Screening' | 'Lecture' | 'Zoom Lecture' | null;
  title: string;
  speaker: string;
  speakerAffiliation: string;
  location: string;
  cityLabel: string;
  abstract: string;
}

export interface ArchiveRecord {
  id: string;
  publication: 'Archaeology Magazine' | 'American Journal of Archaeology';
  volume: string;
  year: number;
  region: 'Mediterranean' | 'Andes' | 'Iberia' | 'Anatolia' | 'North America';
  title: string;
  authors: string;
  openAccess: boolean;
  abstract: string;
  citation: string;
}

export const CONTACT_INFO = {
  phoneDisplay: '867-988-1524',
  phoneHref: 'tel:8679881524',
  email: 'northamerica@archaeologist.com',
  hours: 'Monday – Friday, 9:00 AM – 5:00 PM',
} as const;

export const IMAGES = {
  heroSanctuary: '/src/assets/images/hero_doric_sanctuary_1795701486731.jpg',
  fieldSurvey: '/src/assets/images/card_field_survey_1795701487219.jpg',
  excavationTeam: '/src/assets/images/card_excavation_team_1795701486831.jpg',
  artifactConservation: '/src/assets/images/card_artifact_conservation_1795701487911.jpg',
  andeanMasonry: '/src/assets/images/pub_andean_masonry_1795701487534.jpg',
  romanRelief: '/src/assets/images/pub_roman_relief_1795701488226.jpg',
} as const;

export const HERO_SPOTLIGHTS: SpotlightItem[] = [
  {
    id: 'fellowships',
    tabLabel: 'Institute Announces $500K Gift for New Fellowship',
    variant: 'navy',
    headline: 'Institute Announces New Fellowships',
    summary:
      'The Archaeological Institute of North America is pleased to announce a $500,000 gift from Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster to establish the Thomas H. Carpenter and Lynne C. Lancaster Fellowships.',
    ctaLabel: 'Read the Press Release',
    imageSrc: IMAGES.heroSanctuary,
    imageAlt: 'Sunlit Doric limestone sanctuary overlooking a mountain valley',
    articleId: 'carpenter-lancaster-fellowship',
  },
  {
    id: 'monographs',
    tabLabel: 'Uncovering Publication Special Offer',
    variant: 'navy',
    headline: '2026 Excavation Monograph Offer',
    summary:
      'Members and university libraries save 35% on newly published clothbound excavation reports from Corinth, Olynthos, and Central Anatolia through December 31.',
    ctaLabel: 'View Publication Offer',
    imageSrc: IMAGES.romanRelief,
    imageAlt: 'Carved classical Roman marble architectural reliefs in an outdoor courtyard',
    articleId: 'monograph-series-2026',
  },
  {
    id: 'magazine',
    tabLabel: 'Archaeology Magazine',
    variant: 'terracotta',
    headline: 'Artisans of Egypt’s Royal Tombs',
    summary:
      'In the November/December 2026 issue of Archaeology Magazine, newly studied limestone ostraca from Deir el-Medina illuminate the lives, wages, and workshops of royal tomb builders.',
    ctaLabel: 'Explore the Issue',
    imageSrc: IMAGES.andeanMasonry,
    imageAlt: 'Ancient stone terrace masonry nestled in misty mountain peaks',
    articleId: 'theban-artisans-issue',
  },
  {
    id: 'norton',
    tabLabel: 'Norton Society',
    variant: 'navy',
    headline: 'The Norton Memorial Lecture Series',
    summary:
      'Since 1907, our national lecture program has connected leading field archaeologists with universities, museums, and local public societies across North America.',
    ctaLabel: 'Read About the Series',
    imageSrc: IMAGES.fieldSurvey,
    imageAlt: 'Field archaeologists operating a surveying tripod overlooking a coastal bay',
    articleId: 'norton-lectures-2026',
  },
  {
    id: 'journal',
    tabLabel: 'AJA Museum and Book Reviews',
    variant: 'terracotta',
    headline: 'Open-Access Museum & Book Reviews',
    summary:
      'Read recent critiques from the American Journal of Archaeology covering Mediterranean gallery reinstallations, ceramic trade studies, and new excavation monographs.',
    ctaLabel: 'Read Reviews',
    imageSrc: IMAGES.artifactConservation,
    imageAlt: 'Archaeologist brushing soil off a decorated terracotta pottery sherd',
    articleId: 'aja-autumn-reviews',
  },
];

export const DISPATCH_ARTICLES: DispatchArticle[] = [
  {
    id: 'carpenter-lancaster-fellowship',
    sectionLabel: 'Press Release',
    date: 'November 18, 2026',
    title: 'Institute Announces $500,000 Gift for Carpenter-Lancaster Fellowships',
    author: 'Office of the President',
    affiliation: 'Archaeological Institute of North America',
    excerpt:
      'Two annual fellowships will support graduate and early-career fieldwork, architectural documentation, and ceramic analysis.',
    imageSrc: IMAGES.heroSanctuary,
    imageAlt: 'Ancient Doric limestone treasury on a mountain ridge',
    figureCaption: 'Ashlar limestone masonry at the Treasury sanctuary.',
    paragraphs: [
      'The Archaeological Institute of North America is pleased to announce a $500,000 gift from Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster to establish the Thomas H. Carpenter and Lynne C. Lancaster Fellowships.',
      'Beginning with the 2027 field season, the endowment will provide two annual stipends supporting doctoral candidates and postdoctoral researchers conducting primary architectural survey, mortar characterization, and stratigraphic ceramic analysis in Italy and Greece.',
      'Dr. Carpenter and Dr. Lancaster created the fellowship to ensure young scholars have reliable funding to spend full summer and autumn seasons working directly alongside local conservation teams and museum collections.',
      'Applications open January 15, 2027. Prospective applicants with questions may contact the fellowships desk at northamerica@archaeologist.com or 867-988-1524.'
    ],
    citation: 'Archaeological Institute of North America. "Institute Announces $500,000 Gift for Carpenter-Lancaster Fellowships." November 18, 2026.',
  },
  {
    id: 'outreach-grant-winners',
    sectionLabel: 'Latest News',
    date: 'November 12, 2026',
    title: '2026 Fall Society Outreach Grant Winners',
    author: 'Committee on Local Societies',
    affiliation: 'Archaeological Institute of North America',
    excerpt:
      'Fourteen local chapters receive funding for public school workshops, museum open-storage days, and community preservation guides.',
    imageSrc: IMAGES.excavationTeam,
    imageAlt: 'Archaeologists and students gathered beneath olive trees at a rural excavation site',
    figureCaption: 'Local society members and students discussing stratigraphic recording methods in the field.',
    paragraphs: [
      'Fourteen regional societies across North America have been selected for 2026 Fall Society Outreach Grants supporting free, community-led archaeology education.',
      'This cycle’s funded programs include classroom ceramic typology kits, coastal preservation walking tours, and tactile 3D-printed artifact workshops hosted in partnership with municipal public libraries.',
      'Local societies interested in applying for the spring grant cycle can request application packets directly at northamerica@archaeologist.com.'
    ],
    citation: 'Committee on Local Societies. "2026 Fall Society Outreach Grant Winners." Archaeological Institute of North America, November 12, 2026.',
  },
  {
    id: 'hidden-milk-iberia',
    sectionLabel: 'Research Dispatch',
    date: 'November 4, 2026',
    title: 'HIDDEN MILK: Uncovering Dairy Consumption in Prehistoric Southern Portugal',
    author: 'Dr. Tiago Ferreira & Prof. Helena Lindqvist',
    affiliation: 'University of Lisbon & Uppsala University',
    excerpt:
      'Lipid residue analysis on Copper Age ceramic strainers demonstrates organized dairy processing in western Iberia by 2800 BCE.',
    imageSrc: IMAGES.artifactConservation,
    imageAlt: 'Archaeologist carefully brushing soil from a prehistoric terracotta vessel sherd',
    figureCaption: 'Decorated ceramic vessel fragment sampled for organic lipid analysis.',
    paragraphs: [
      'For decades, perforated coarse-ware bowls found at Copper Age settlements in southern Portugal posed a recurring question: were they braziers, grain steamers, or early cheese strainers?',
      'By extracting preserved fatty acids from the unwashed clay pores of 74 excavated sherds, researchers identified clear isotopic signatures of ruminant milk fats rather than meat fats.',
      'The findings confirm that pastoral communities in the Alentejo interior were systematically producing storable dairy products centuries earlier than previously verified.'
    ],
    citation: 'Ferreira, Tiago, and Helena Lindqvist. "Hidden Milk: Uncovering Dairy Consumption in Prehistoric Southern Portugal." Field Research Dispatches, November 4, 2026.',
  },
  {
    id: 'coastal-heritage-preservation',
    sectionLabel: 'Preservation',
    date: 'October 27, 2026',
    title: 'The Fight for Preserving Our Cultural Resources Continues',
    author: 'Claire Bennett & Dr. Kenneth Okafor',
    affiliation: 'Site Preservation Program',
    excerpt:
      'Emergency shoreline mapping and salvage excavation safeguard eroding coastal sites and historic harbors.',
    imageSrc: IMAGES.fieldSurvey,
    imageAlt: 'Two archaeologists surveying an eroding coastal hillside above the sea',
    figureCaption: 'Total-station shoreline survey documenting exposed stone foundations prior to winter storms.',
    paragraphs: [
      'Coastal erosion and severe storm surges continue to threaten shoreline shell middens, historic wharves, and ancient maritime settlements.',
      'Through our Site Preservation Grants, field teams have completed high-resolution baseline surveys and emergency salvage excavations at 19 vulnerable coastal locations this year.',
      'Public advocacy remains essential to ensure cultural resource assessments are funded before shoreline stabilization projects break ground.'
    ],
    citation: 'Bennett, Claire, and Kenneth Okafor. "The Fight for Preserving Our Cultural Resources Continues." Site Preservation Program, October 27, 2026.',
  },
  {
    id: 'monograph-series-2026',
    sectionLabel: 'Publications',
    date: 'October 19, 2026',
    title: '2026 Monograph Archive & Field Report Volumes',
    author: 'Publications Committee',
    affiliation: 'Archaeological Institute of North America',
    excerpt:
      'Clothbound final excavation reports and architectural elevation plates available at a 35% member discount.',
    imageSrc: IMAGES.romanRelief,
    imageAlt: 'Carved Roman marble fragments and fluted stone columns',
    figureCaption: 'Architectural sculpture cataloged in Monograph Volume 38.',
    paragraphs: [
      'Our Monograph Series publishes complete stratigraphic records, pottery catalogs, and measured architectural drawings from long-running field excavations.',
      'Members and institutional libraries receive a 35% discount on print volumes ordered before December 31.'
    ],
    citation: 'Publications Committee. 2026 Monograph Catalog. Archaeological Institute of North America, 2026.',
  },
  {
    id: 'theban-artisans-issue',
    sectionLabel: 'Archaeology Magazine',
    date: 'November 1, 2026',
    title: 'November/December 2026 Issue: Artisans of Egypt’s Royal Tombs',
    author: 'Editors of Archaeology Magazine',
    affiliation: 'Archaeology Magazine',
    excerpt:
      'A behind-the-scenes look at the craftspeople of Deir el-Medina, plus medieval burials, Homeric humor, and Arabian silver.',
    imageSrc: IMAGES.andeanMasonry,
    imageAlt: 'Ancient stone terraces high in misty Andean peaks',
    figureCaption: 'Terraced stone architecture featured in our autumn field photography dispatch.',
    paragraphs: [
      'Published continuously for more than 75 years, Archaeology Magazine brings accurate, clearly written reporting on global excavations to general readers and scholars alike.',
      'The November/December 2026 issue takes a close look at the artisans who carved and painted royal tombs in Egypt’s Valley of the Kings, drawing on newly conserved limestone ostraca that record daily work rosters, supply shortages, and family disputes.',
      'Other features examine medieval burials in Central Europe, visual humor on Greek pottery, and a newly excavated cache of Arabian silver.'
    ],
    citation: 'Archaeology Magazine, Vol. 79, No. 6 (November/December 2026).',
  },
  {
    id: 'norton-lectures-2026',
    sectionLabel: 'Lecture Series',
    date: 'October 14, 2026',
    title: 'The 2026–2027 Charles Eliot Norton Lectures',
    author: 'Lecture Program Office',
    affiliation: 'Local Societies Network',
    excerpt:
      'Free public lectures by active excavation directors hosted at universities and museums across North America.',
    imageSrc: IMAGES.fieldSurvey,
    imageAlt: 'Surveyors recording coordinates on a coastal hillside',
    figureCaption: 'Field mapping data shared during the 2026–2027 lecture season.',
    paragraphs: [
      'Endowed in 1907 in memory of the Institute’s founding president, the Norton Lecture program sends distinguished archaeologists to share new fieldwork with local societies.',
      'All Norton Lectures are free and open to the public. Contact northamerica@archaeologist.com for host venue details.'
    ],
    citation: 'Lecture Program Office. 2026–2027 Norton Lecture Schedule. Archaeological Institute of North America.',
  },
  {
    id: 'aja-autumn-reviews',
    sectionLabel: 'American Journal of Archaeology',
    date: 'October 1, 2026',
    title: 'October 2026 Issue: Museum Reviews & Open-Access Field Reports',
    author: 'Prof. Madeleine Moreau, Editor-in-Chief',
    affiliation: 'American Journal of Archaeology',
    excerpt:
      'Articles on Cypriot architectural fragments, Northern Italian Terra Sigillata, Roman portraits, and Tuscany excavations.',
    imageSrc: IMAGES.artifactConservation,
    imageAlt: 'Field specialist examining decorated ceramic fragment',
    figureCaption: 'Stamped Terra Sigillata sherd examined in the October 2026 issue.',
    paragraphs: [
      'The AJA has set the standard for respected scholarship of Mediterranean archaeology since 1885.',
      'The October 2026 issue contains articles on architectural fragments from Cyprus, trade patterns of Northern Italian Terra Sigillata, the identification of Roman imperial portraits, and the Hadrianic tondi on the Arch of Constantine.',
      'Open-access content includes a field report on excavations at Castellaraccio di Monteverdi in Tuscany and a review of an exhibition of material from Pylos.'
    ],
    citation: 'Moreau, Madeleine, ed. American Journal of Archaeology (October 2026).',
  },
];

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'bunker-hill',
    date: 'December 3, 2026',
    time: '6:30 PM',
    type: null,
    title: 'Archaeology-Hour Screening: An Archaeology Of The Battle Of Bunker Hill',
    speaker: 'Dr. Joseph Bagley',
    speakerAffiliation: 'City Archaeologist of Boston',
    location: 'Whitman College, Walla Walla, WA',
    cityLabel: 'Walla Walla, WA',
    abstract:
      'A documentary film screening and Q&A examining musket-ball impact lines, earthwork trenches, and 18th-century household foundations uncovered beneath Charlestown.',
  },
  {
    id: 'atacama-coast',
    date: 'December 9, 2026',
    time: '7:00 PM',
    type: 'Lecture',
    title: 'The Art Of Marine Hunting And Fishing Among The Indigenous Peoples Of The Atacama Coast, Northern Chile.',
    speaker: 'Dr. Benjamín Ballester',
    speakerAffiliation: 'Universidad de Tarapacá',
    location: 'Harn Museum Auditorium, Gainesville, FL',
    cityLabel: 'Gainesville, FL',
    abstract:
      'Drawing on preserved bone harpoons, shell fishhooks, and coastal rock art, this lecture traces 7,000 years of specialized Pacific maritime hunting.',
  },
  {
    id: 'polar-expeditions',
    date: 'December 12, 2026',
    time: '1:00 PM EST',
    type: 'Zoom Lecture',
    title: 'ZOOM Lecture: “Evidence Of The Great Polar Expeditions”',
    speaker: 'Dr. Margaret Vance',
    speakerAffiliation: 'Polar Heritage Research Group',
    location: 'Online via Zoom (Registration Required)',
    cityLabel: 'Online (Zoom)',
    abstract:
      'How preserved tin provisions, wool clothing fragments, and stone cairn records across the high Arctic illuminate 19th-century expedition routes alongside Inuit oral history.',
  },
  {
    id: 'anatolia-iron-age',
    date: 'December 14, 2026',
    time: '5:30 PM EST',
    type: 'Lecture',
    title: 'Reconsidering The Rise Of A Newly Discovered Iron Age Kingdom In Anatolia: Great King Hartapu And The Türkmen-Karahöyük Archaeological Project',
    speaker: 'Prof. James Osborne',
    speakerAffiliation: 'Türkmen-Karahöyük Project Director',
    location: 'Cambridge, MA · University Lecture Hall',
    cityLabel: 'Cambridge, MA',
    abstract:
      'New Luwian hieroglyphic stele discoveries from the Konya Plain point to a major independent Iron Age kingdom flourishing during the 8th century BCE.',
  },
];

export const ARCHIVE_RECORDS: ArchiveRecord[] = [
  {
    id: 'aja-130-4-1',
    publication: 'American Journal of Archaeology',
    volume: 'October 2026',
    year: 2026,
    region: 'Mediterranean',
    title: 'Architectural Fragments from Sanctuary Precincts in Cyprus',
    authors: 'Eleni Papadopoulou & Marcus Bell',
    openAccess: true,
    abstract: 'Petrographic and stylistic study of Archaic limestone capitals from Idalion and Tamassos.',
    citation: 'Papadopoulou, Eleni, and Marcus Bell. "Architectural Fragments from Sanctuary Precincts in Cyprus." American Journal of Archaeology (October 2026).',
  },
  {
    id: 'aja-130-4-2',
    publication: 'American Journal of Archaeology',
    volume: 'October 2026',
    year: 2026,
    region: 'Mediterranean',
    title: 'Trade Patterns of Northern Italian Terra Sigillata',
    authors: 'Lorenzo Cattaneo',
    openAccess: false,
    abstract: 'Stamped-pottery distribution analysis across Adriatic and Tyrrhenian ports.',
    citation: 'Cattaneo, Lorenzo. "Trade Patterns of Northern Italian Terra Sigillata." American Journal of Archaeology (October 2026).',
  },
  {
    id: 'aja-130-4-3',
    publication: 'American Journal of Archaeology',
    volume: 'October 2026',
    year: 2026,
    region: 'Mediterranean',
    title: 'Excavations at Castellaraccio di Monteverdi in Tuscany',
    authors: 'Chiara Conti & David Morales',
    openAccess: true,
    abstract: 'Open-access field report covering Etruscan rural sanctuaries and medieval reuse.',
    citation: 'Conti, Chiara, and David Morales. "Excavations at Castellaraccio di Monteverdi in Tuscany." American Journal of Archaeology (October 2026).',
  },
  {
    id: 'arch-79-6-1',
    publication: 'Archaeology Magazine',
    volume: 'Nov/Dec 2026',
    year: 2026,
    region: 'Mediterranean',
    title: 'The Artisans Behind Egypt’s Royal Tombs',
    authors: 'Nadia El-Masri',
    openAccess: false,
    abstract: 'Translated ostraca from Deir el-Medina reveal daily life, rations, and guild workshops.',
    citation: 'El-Masri, Nadia. "The Artisans Behind Egypt’s Royal Tombs." Archaeology Magazine (Nov/Dec 2026).',
  },
  {
    id: 'arch-79-5-2',
    publication: 'Archaeology Magazine',
    volume: 'Sept/Oct 2026',
    year: 2026,
    region: 'Andes',
    title: 'Stone Hydraulic Terraces of the Cloud Forest',
    authors: 'Carlos Mendoza-Vega',
    openAccess: true,
    abstract: 'Survey mapping of previously undocumented Inca agricultural water channels.',
    citation: 'Mendoza-Vega, Carlos. "Stone Hydraulic Terraces of the Cloud Forest." Archaeology Magazine (Sept/Oct 2026).',
  },
  {
    id: 'aja-130-2-4',
    publication: 'American Journal of Archaeology',
    volume: 'April 2026',
    year: 2026,
    region: 'Anatolia',
    title: 'Luwian Inscriptions from the Konya Plain Survey',
    authors: 'James Osborne & Petra Goedegebuure',
    openAccess: true,
    abstract: 'Edition and historical synthesis of the Hartapu canal stele at Türkmen-Karahöyük.',
    citation: 'Osborne, James, and Petra Goedegebuure. "Luwian Inscriptions from the Konya Plain Survey." American Journal of Archaeology (April 2026).',
  },
  {
    id: 'arch-79-4-1',
    publication: 'Archaeology Magazine',
    volume: 'July/Aug 2026',
    year: 2026,
    region: 'Iberia',
    title: 'Hidden Milk: Prehistoric Dairying in Southern Portugal',
    authors: 'Tiago Ferreira',
    openAccess: true,
    abstract: 'Organic residue analysis inside Copper Age perforated pottery strainers.',
    citation: 'Ferreira, Tiago. "Hidden Milk: Prehistoric Dairying in Southern Portugal." Archaeology Magazine (July/Aug 2026).',
  },
  {
    id: 'arch-79-3-3',
    publication: 'Archaeology Magazine',
    volume: 'May/June 2026',
    year: 2026,
    region: 'North America',
    title: 'An Archaeology of the Battle of Bunker Hill',
    authors: 'Joseph Bagley',
    openAccess: false,
    abstract: 'Urban stratigraphy uncovering 1775 earthworks and colonial domestic foundations.',
    citation: 'Bagley, Joseph. "An Archaeology of the Battle of Bunker Hill." Archaeology Magazine (May/June 2026).',
  },
];
