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

export interface ActionCardItem {
  id: string;
  italicLead: string;
  uprightTitle: string;
  description: string;
  buttonLabel: string;
  variant: 'navy' | 'terracotta';
  imageSrc: string;
  imageAlt: string;
  targetType: 'dispatches' | 'grants' | 'preservation';
}

export interface DispatchArticle {
  id: string;
  sectionLabel: string;
  date: string;
  region: string;
  siteName: string;
  director: string;
  title: string;
  author: string;
  affiliation: string;
  excerpt: string;
  keyFindings: string[];
  imageSrc: string;
  imageAlt: string;
  figureCaption: string;
  paragraphs: string[];
  citation: string;
}

export interface ArchaeologistProfile {
  id: string;
  name: string;
  eraCategory: 'Historical Pioneer' | 'Contemporary Director';
  datesOrRole: string;
  affiliation: string;
  region: string;
  landmarkProject: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  historicalSignificance: string;
  projectHistory: string[];
  keyPublications: string[];
}

export interface HistoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
}

export interface UpcomingEvent {
  id: string;
  date: string;
  time: string;
  type: 'Screening' | 'Lecture' | 'Zoom Lecture' | 'Symposium';
  title: string;
  speaker: string;
  speakerBio: string;
  speakerAffiliation: string;
  location: string;
  cityLabel: string;
  abstract: string;
  recommendedReading: string;
}

export interface MagazineFeature {
  id: string;
  department: string;
  pageRange: string;
  title: string;
  byline: string;
  summary: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  body: string[];
}

export interface ArchiveRecord {
  id: string;
  publication: 'Archaeology Magazine' | 'American Journal of Archaeology';
  volume: string;
  year: number;
  region: 'Mediterranean' | 'Andes' | 'Iberia' | 'Anatolia' | 'North America' | 'Egypt & Near East';
  title: string;
  authors: string;
  openAccess: boolean;
  abstract: string;
  keyData: string;
  citation: string;
}

export interface InstitutionalPage {
  id: 'about' | 'grants' | 'preservation' | 'financials' | 'ethics';
  subtitle: string;
  title: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
    items?: string[];
  }[];
}

export interface FieldSchoolInfo {
  seasonLabel: string;
  title: string;
  subtitle: string;
  description: string;
  footerNote: string;
  imageSrc: string;
  imageAlt: string;
  sessions: {
    name: string;
    dates: string;
    details: string;
  }[];
}

export interface ContactInfo {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  hours: string;
  officeNote: string;
}

export interface SiteCMSData {
  contact: ContactInfo;
  instituteSummary: string;
  spotlights: SpotlightItem[];
  actionCards: ActionCardItem[];
  dispatches: DispatchArticle[];
  archaeologists: ArchaeologistProfile[];
  historyTimeline: HistoryMilestone[];
  events: UpcomingEvent[];
  magazineIssue: {
    issueTitle: string;
    editorNote: string;
    coverImageSrc: string;
    coverSummary: string;
    features: MagazineFeature[];
  };
  journalCard: {
    summary: string;
    issueNote: string;
    imageSrc: string;
  };
  archiveRecords: ArchiveRecord[];
  fieldSchool: FieldSchoolInfo;
  pages: Record<InstitutionalPage['id'], InstitutionalPage>;
}

export const IMAGES = {
  heroForum: '/src/assets/images/hero_forum_excavation_1795737909934.jpg',
  heroSanctuary: '/src/assets/images/hero_doric_sanctuary_1795701486731.jpg',
  fieldSurvey: '/src/assets/images/card_field_survey_1795701487219.jpg',
  excavationTeam: '/src/assets/images/card_excavation_team_1795701486831.jpg',
  artifactConservation: '/src/assets/images/card_artifact_conservation_1795701487911.jpg',
  andeanMasonry: '/src/assets/images/pub_andean_masonry_1795701487534.jpg',
  romanRelief: '/src/assets/images/pub_roman_relief_1795701488226.jpg',
  mayaStela: '/src/assets/images/site_maya_stela_1795740372129.jpg',
  levantTrench: '/src/assets/images/site_levant_trench_1795740371567.jpg',
  corinnePortrait: '/src/assets/images/corinne_speaker_portrait_1796120571614.jpg',
} as const;

export const DEFAULT_SITE_DATA: SiteCMSData = {
  contact: {
    phoneDisplay: '867-988-1524',
    phoneHref: 'tel:8679881524',
    email: 'northamerica@archaeologist.com',
    hours: 'Monday – Friday, 9:00 AM – 5:00 PM',
    officeNote: 'Press, Field Grants, Lecture Scheduling & Publication Inquiries',
  },
  instituteSummary:
    'Chartered in 1884, our institute supports active excavations, conservation laboratories, and 108 regional societies across North America. Every field dispatch, monograph, and lecture is guided by open scientific inquiry and ethical site stewardship.',
  spotlights: [
    {
      id: 'fellowships',
      tabLabel: 'Institute Announces $500K Gift for New Fellowship',
      variant: 'navy',
      headline: 'Institute Announces New Fellowships',
      summary:
        'The Archaeological Institute of North America is pleased to announce a $500,000 gift from Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster to establish the Thomas H. Carpenter and Lynne C. Lancaster Fellowships.',
      ctaLabel: 'Read the Press Release',
      imageSrc: IMAGES.heroForum,
      imageAlt: 'Excavated ancient Mediterranean stone colonnade and stratified agora trenches in morning light',
      articleId: 'carpenter-lancaster-fellowship',
    },
    {
      id: 'monographs',
      tabLabel: 'Uncovering Publication Special Offer',
      variant: 'navy',
      headline: '2026 Excavation Monograph Offer',
      summary:
        'University libraries, local societies, and individual researchers save 35% on newly published clothbound excavation reports from Corinth, Olynthos, and Central Anatolia through December 31.',
      ctaLabel: 'View Publication Offer',
      imageSrc: IMAGES.heroSanctuary,
      imageAlt: 'Ancient Greek Doric limestone treasury overlooking a mountain valley',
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
  ],
  actionCards: [
    {
      id: 'dispatches',
      italicLead: 'Field',
      uprightTitle: 'Dispatches',
      description:
        'Read monthly briefings from active excavation directors, seasonal survey findings, and upcoming regional symposium schedules.',
      buttonLabel: 'Read Briefings',
      variant: 'navy',
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Archaeologists using a surveying tripod above a Mediterranean bay',
      targetType: 'dispatches',
    },
    {
      id: 'grants',
      italicLead: 'fellowships &',
      uprightTitle: 'Grants',
      description:
        'Explore annual stipends, doctoral excavation fellowships, and local chapter outreach awards supporting primary fieldwork worldwide.',
      buttonLabel: 'Explore Fellowships',
      variant: 'terracotta',
      imageSrc: IMAGES.excavationTeam,
      imageAlt: 'Archaeological excavation team gathered beneath olive trees',
      targetType: 'grants',
    },
    {
      id: 'preservation',
      italicLead: 'site',
      uprightTitle: 'Preservation',
      description:
        'Learn how our rapid-response rescue grants, coastal LiDAR mapping, and community conservation projects protect threatened heritage.',
      buttonLabel: 'View Programs',
      variant: 'navy',
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist brushing soil from a decorated terracotta sherd',
      targetType: 'preservation',
    },
  ],
  dispatches: [
    {
      id: 'stone-and-permanence-corinne',
      sectionLabel: 'Society & Heritage Feature',
      date: 'December 1, 2026',
      region: 'Mediterranean & Monaco',
      siteName: 'Classical Stonework & Coastal Monument Stabilization',
      director: 'Corinne, Heritage & Structural Stonework Specialist',
      title: 'Stone & Permanence: Corinne on Stabilizing Ancient Foundations and Modern Monuments',
      author: 'Archaeological & Heritage Spotlight Series',
      affiliation: 'Society & Heritage Lecture Program',
      excerpt:
        'Specialist Corinne examines how classical stone craftsmanship, foundation drainage, and compatible structural engineering preserve weathered Mediterranean monuments and high-spec architectural stonework.',
      keyFindings: [
        'Material Compatibility First: Pairing historic limestone or marble with breathable mortars and anchors matching original porosity and thermal movement',
        'Load Path & Foundation Integrity: Tracing weight transfers across arches, plinths, and retaining walls prior to introducing discreet reinforcement',
        'Reversibility & Visual Restraint: Supporting classical stonework quietly while preserving original tool marks and historic weathering patina',
        'Mentoring younger practitioners on careful site execution as she transitions toward retirement following upcoming architectural commitments in Monaco',
      ],
      imageSrc: IMAGES.corinnePortrait,
      imageAlt: 'Corinne in a tailored navy blazer in a sunlit Mediterranean classical limestone courtyard',
      figureCaption: 'Heritage and structural stonework specialist Corinne in a sunlit Mediterranean limestone cloister.',
      paragraphs: [
        'When classical stonework or historic masonry is exposed to salt air, coastal humidity, thermal expansion, and decades of load stress, the difference between lasting preservation and gradual erosion often comes down to structural discipline. Through talks, technical workshops, and regional heritage programs, specialist Corinne examines how modern structural stabilization and classical stone craftsmanship intersect across Mediterranean and European sites.',
        'Rather than treating historic stone as a purely decorative surface, Corinne approaches monuments, retaining structures, and architectural stonework as living load-bearing systems. Her work centers on keeping ancient and classical fabric intact while introducing discreet, compatible structural support where time, ground movement, or environmental exposure has weakened the original build.',
        'Across southern Europe and the Mediterranean basin, centuries-old limestone, marble, and dressed stone face a familiar challenge: materials that endured for generations can deteriorate rapidly once drainage shifts, water tables rise, or surrounding ground conditions change. Her three core pillars—Material Compatibility First, Load Path & Foundation Integrity, and Reversibility & Visual Restraint—prevent overly rigid modern patches from fracturing softer historic stone.',
        'A recurring theme in Corinne’s work is that rigorous structural standards are not confined to ancient ruins alone. Whether advising on weathered classical stonework or overseeing complex architectural hardscaping and monumental stonework such as her upcoming project work in Monaco, the underlying discipline remains thorough preparation, clear accountability, and respect for materials meant to last.'
      ],
      citation: 'Archaeological & Heritage Spotlight Series. "Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft." December 2026.',
    },
    {
      id: 'carpenter-lancaster-fellowship',
      sectionLabel: 'Press Release',
      date: 'November 18, 2026',
      region: 'Greece & Italy',
      siteName: 'Mediterranean Basin Field Projects',
      director: 'Standing Committee on Research Grants',
      title: 'Institute Announces $500,000 Gift for Carpenter-Lancaster Fellowships',
      author: 'Office of the President',
      affiliation: 'Archaeological Institute of North America',
      excerpt:
        'Two annual fellowships will support graduate and early-career fieldwork, architectural documentation, and ceramic analysis across Italy and Greece.',
      keyFindings: [
        'Two annual residential stipends of $18,500 awarded beginning Summer 2027',
        'Supports on-site stratigraphic documentation, vaulting surveys, and mortar analysis',
        'Open to doctoral candidates and early-career scholars affiliated with North American institutions',
        'Application cycle opens January 15, 2027 through our grants office',
      ],
      imageSrc: IMAGES.heroForum,
      imageAlt: 'Excavated stone colonnade and archaeological trenches in morning light',
      figureCaption: 'Colonnade portico and stratigraphic grid trenches at Sector IV.',
      paragraphs: [
        'The Archaeological Institute of North America is pleased to announce a $500,000 endowment gift from Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster to establish the permanent Thomas H. Carpenter and Lynne C. Lancaster Fellowships.',
        'Beginning with the 2027 field season, the endowment will fund two annual residential stipends for doctoral candidates and early-career scholars conducting primary material-culture analysis, architectural vaulting surveys, volcanic mortar characterization, and stratigraphic ceramic documentation in Italy and Greece.',
        'Dr. Carpenter, Charles J. Ping Professor Emeritus of Humanities, and Dr. Lancaster, renowned specialist in Roman brick-faced concrete and structural engineering, designed the fellowship to bridge laboratory archaeometry with hands-on trench supervision.',
        'Applications open January 15, 2027. Prospective scholars or sponsoring excavation directors may contact our office at northamerica@archaeologist.com or 867-988-1524.'
      ],
      citation: 'Archaeological Institute of North America. "Institute Announces $500,000 Gift for Carpenter-Lancaster Fellowships." November 18, 2026.',
    },
    {
      id: 'outreach-grant-winners',
      sectionLabel: 'Latest News',
      date: 'November 12, 2026',
      region: 'North America',
      siteName: '14 Regional Chapter Programs',
      director: 'Dr. Miriam Al-Mansoor',
      title: '2026 Fall Society Outreach Grant Winners Announced Across 14 Chapters',
      author: 'Committee on Local Societies',
      affiliation: 'Archaeological Institute of North America',
      excerpt:
        'Fourteen local chapters receive funding for public school workshops, museum open-storage days, and community preservation guides.',
      keyFindings: [
        'Classroom ceramic typology teaching kits distributed to 22 public high schools',
        'Bilingual shoreline heritage preservation walks funded in coastal historic districts',
        'Tactile 3D-printed architectural fragment kits prepared for visually impaired museum visitors',
        'Over $640,000 distributed to local community outreach projects since 1998',
      ],
      imageSrc: IMAGES.excavationTeam,
      imageAlt: 'Archaeologists and students gathered beneath olive trees at a rural excavation site',
      figureCaption: 'Local society members and students discussing stratigraphic recording methods in the field.',
      paragraphs: [
        'Fourteen regional societies across North America have been selected for 2026 Fall Society Outreach Grants supporting free, community-led archaeology education.',
        'This cycle’s funded programs include high-school ceramic typology teaching kits, bilingual shoreline heritage preservation walks, and tactile 3D-printed architectural fragment workshops hosted in partnership with municipal public libraries and regional museums.',
        'Since 1998, the Society Outreach Fund has distributed more than $640,000 directly to volunteer chapter educators working alongside school boards, historical commissions, and descendant communities.'
      ],
      citation: 'Committee on Local Societies. "2026 Fall Society Outreach Grant Winners." Archaeological Institute of North America, November 12, 2026.',
    },
    {
      id: 'hidden-milk-iberia',
      sectionLabel: 'Research Dispatch',
      date: 'November 4, 2026',
      region: 'Southern Portugal (Alentejo)',
      siteName: 'Porto Torrão Chalcolithic Settlement',
      director: 'Dr. Tiago Ferreira & Prof. Helena Lindqvist',
      title: 'HIDDEN MILK: Uncovering Dairy Consumption in Prehistoric Southern Portugal',
      author: 'Dr. Tiago Ferreira & Prof. Helena Lindqvist',
      affiliation: 'University of Lisbon & Uppsala University',
      excerpt:
        'Lipid residue analysis on Copper Age ceramic strainers demonstrates organized dairy processing in western Iberia by 2800 BCE.',
      keyFindings: [
        '74 unwashed perforated coarse-ware sherds sampled from sealed Copper Age floor layers',
        'Gas chromatography-isotope ratio mass spectrometry isolated ruminant dairy fatty acids',
        'Carbon-13 isotopic values cleanly distinguish milk processing from carcass meat fats',
        'Confirms storable cheese production formed a pastoral nutritional buffer by 2800 BCE',
      ],
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist carefully brushing soil from a prehistoric terracotta vessel sherd',
      figureCaption: 'Incised Copper Age vessel fragment sampled for organic lipid analysis at Porto Torrão.',
      paragraphs: [
        'For decades, perforated coarse-ware bowls found at Copper Age settlements in southern Portugal posed a recurring interpretive puzzle: were they incense braziers, grain steamers, or early cheese strainers?',
        'By extracting preserved fatty acids trapped inside the unwashed clay pores of 74 excavated sherds from sealed floor strata at Porto Torrão, researchers used gas chromatography-combustion-isotope ratio mass spectrometry (GC-C-IRMS) to isolate unmistakable signatures of ruminant milk fats.',
        'The carbon-isotope fractionation values cleanly separate dairy processing from adipose carcass fats, demonstrating that pastoral communities in the Alentejo interior were systematically producing curds and storable cheese centuries earlier than previously verified.'
      ],
      citation: 'Ferreira, Tiago, and Helena Lindqvist. "Hidden Milk: Uncovering Dairy Consumption in Prehistoric Southern Portugal." Field Research Dispatches, November 4, 2026.',
    },
    {
      id: 'coastal-heritage-preservation',
      sectionLabel: 'Site Preservation',
      date: 'October 27, 2026',
      region: 'Atlantic & Adriatic Coastlines',
      siteName: '19 Endangered Maritime Heritage Sites',
      director: 'Claire Bennett & Dr. Kenneth Okafor',
      title: 'The Fight for Preserving Our Cultural Resources Continues',
      author: 'Claire Bennett & Dr. Kenneth Okafor',
      affiliation: 'Site Preservation Program',
      excerpt:
        'Emergency shoreline mapping and salvage excavation safeguard eroding coastal shell middens, historic harbors, and Roman warehouses.',
      keyFindings: [
        '19 vulnerable coastal sites mapped using LiDAR drones and total-station baselines',
        'Complete 3D photogrammetric models deposited in open public archives prior to winter storms',
        'Emergency salvage trenches recovered intact 1st-century amphora seals and wooden pilings',
      ],
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Two archaeologists surveying an eroding coastal hillside above the sea',
      figureCaption: 'Total-station shoreline survey documenting exposed stone foundations prior to winter storms.',
      paragraphs: [
        'Rising tidal surges and intensified seasonal storms continue to accelerate erosion along coastal shell middens, historic colonial wharves, and ancient Mediterranean maritime warehouses.',
        'Through our Site Preservation Grants, rapid-response field teams have completed high-resolution baseline surveys, photogrammetric digital twins, and emergency salvage excavations at 19 vulnerable coastal locations over the past twelve months.'
      ],
      citation: 'Bennett, Claire, and Kenneth Okafor. "The Fight for Preserving Our Cultural Resources Continues." Site Preservation Program, October 27, 2026.',
    },
    {
      id: 'korinthia-harbor-survey',
      sectionLabel: 'Field Report',
      date: 'October 21, 2026',
      region: 'Peloponnese, Greece',
      siteName: 'Lechaion Harbor & Roman Warehouse Complex',
      director: 'Dr. Antonios Georgiou & Prof. Sarah Kline',
      title: 'Submerged Roman Breakwater & Warehousing Uncovered at Lechaion',
      author: 'Dr. Antonios Georgiou',
      affiliation: 'Korinthia Maritime Survey',
      excerpt:
        'Geoarchaeological coring and shallow-water excavation map massive ashlar harbor quays and North African grain amphorae.',
      keyFindings: [
        '420 linear meters of submerged ashlar quay masonry mapped via marine magnetometry',
        'Sediment cores preserve olive pits, pine resin caulking, and harbor dredging horizons',
        'Ceramic assemblages indicate peak North African grain import activity in 2nd–4th centuries CE',
      ],
      imageSrc: IMAGES.heroSanctuary,
      imageAlt: 'Classical Greek limestone architecture in late afternoon sunlight',
      figureCaption: 'Ashlar limestone foundations overlooking the Gulf of Corinth corridor.',
      paragraphs: [
        'Two seasons of joint underwater excavation and terrestrial geoarchaeological coring at Corinth’s western port of Lechaion have revealed the scale of imperial Roman port engineering along the Gulf of Corinth.',
        'Marine magnetometry and diver-operated dredge trenches documented 420 meters of submerged limestone quay walls, iron mooring rings, and timber cofferdam pilings preserved beneath anaerobic harbor silt.'
      ],
      citation: 'Georgiou, Antonios. "Submerged Roman Breakwater & Warehousing Uncovered at Lechaion." Field Report, October 21, 2026.',
    },
    {
      id: 'monograph-series-2026',
      sectionLabel: 'Publications',
      date: 'October 19, 2026',
      region: 'Corinth, Olynthos & Anatolia',
      siteName: 'Monograph Volumes 35–38',
      director: 'Publications Committee',
      title: '2026 Monograph Archive & Final Excavation Volumes',
      author: 'Publications Committee',
      affiliation: 'Archaeological Institute of North America',
      excerpt:
        'Clothbound final excavation reports, pottery catalogs, and foldout architectural elevation plates available at a 35% institutional discount.',
      keyFindings: [
        'Vol. 38: Architectural Sculpture of the Severan Forum (412 pages, 68 plates)',
        'Vol. 37: Domestic Ceramic Assemblages at Olynthos South Hill',
        'Vol. 36: Iron Age Stratigraphy on the Konya Plain',
      ],
      imageSrc: IMAGES.romanRelief,
      imageAlt: 'Carved Roman marble fragments and fluted stone columns',
      figureCaption: 'Architectural relief panels documented in Monograph Volume 38.',
      paragraphs: [
        'Our Monograph Series preserves the complete primary record of multi-decade excavations—providing full pottery catalogs, stone-by-stone architectural elevations, faunal tables, and radiocarbon calibration appendices.'
      ],
      citation: 'Publications Committee. 2026 Monograph Catalog. Archaeological Institute of North America, 2026.',
    },
    {
      id: 'theban-artisans-issue',
      sectionLabel: 'Archaeology Magazine',
      date: 'November 1, 2026',
      region: 'Upper Egypt',
      siteName: 'Deir el-Medina & Valley of the Kings',
      director: 'Editors of Archaeology Magazine',
      title: 'November/December 2026 Issue: Artisans of Egypt’s Royal Tombs',
      author: 'Editors of Archaeology Magazine',
      affiliation: 'Archaeology Magazine',
      excerpt:
        'A behind-the-scenes look at the craftspeople of Deir el-Medina, plus medieval burials, Homeric humor, and Arabian silver.',
      keyFindings: [
        'Newly translated limestone ostraca record daily pigment rations and plasterer shift rosters',
        'Bioarchaeological study reveals repetitive wrist and knee strain among quarry chiselers',
      ],
      imageSrc: IMAGES.andeanMasonry,
      imageAlt: 'Ancient stone terraces high in misty Andean peaks',
      figureCaption: 'Stone masonry featured in the November/December 2026 global fieldwork portfolio.',
      paragraphs: [
        'Published continuously for more than 75 years, Archaeology Magazine brings accurate, clearly written reporting on global excavations to general readers and scholars alike.'
      ],
      citation: 'Archaeology Magazine, Vol. 79, No. 6 (November/December 2026).',
    },
    {
      id: 'norton-lectures-2026',
      sectionLabel: 'Lecture Series',
      date: 'October 14, 2026',
      region: 'North America',
      siteName: '108 Local Societies',
      director: 'Lecture Program Office',
      title: 'The 2026–2027 Charles Eliot Norton Lectures',
      author: 'Lecture Program Office',
      affiliation: 'Local Societies Network',
      excerpt:
        'Free public lectures by active excavation directors hosted at universities and museums across North America.',
      keyFindings: [
        'Over 140 free in-person and hybrid lectures scheduled for 2026–2027',
        'Topics span Iron Age Anatolia, Atacama maritime foraging, and High-Arctic expeditions',
      ],
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Surveyors recording coordinates on a coastal hillside',
      figureCaption: 'Field mapping data shared during the 2026–2027 lecture season.',
      paragraphs: [
        'Endowed in 1907 in memory of the Institute’s founding president, the Norton Lecture program sends distinguished archaeologists to share new fieldwork with local societies across North America.'
      ],
      citation: 'Lecture Program Office. 2026–2027 Norton Lecture Schedule. Archaeological Institute of North America.',
    },
    {
      id: 'aja-autumn-reviews',
      sectionLabel: 'American Journal of Archaeology',
      date: 'October 1, 2026',
      region: 'Mediterranean',
      siteName: 'Vol. 130, No. 4',
      director: 'Prof. Madeleine Moreau, Editor-in-Chief',
      title: 'October 2026 Issue: Museum Reviews & Open-Access Field Reports',
      author: 'Prof. Madeleine Moreau, Editor-in-Chief',
      affiliation: 'American Journal of Archaeology',
      excerpt:
        'Articles on Cypriot architectural fragments, Northern Italian Terra Sigillata, Roman portraits, and Tuscany excavations.',
      keyFindings: [
        'Open-access excavation report on Castellaraccio di Monteverdi in Tuscany',
        'New petrographic typology for Archaic Cypriot sanctuary volute capitals',
      ],
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Field specialist examining decorated ceramic fragment',
      figureCaption: 'Stamped Terra Sigillata sherd examined in the October 2026 issue.',
      paragraphs: [
        'The AJA has set the standard for respected scholarship of Mediterranean archaeology since 1885.'
      ],
      citation: 'Moreau, Madeleine, ed. American Journal of Archaeology (October 2026).',
    },
  ],
  archaeologists: [
    {
      id: 'kathleen-kenyon',
      name: 'Dame Kathleen Kenyon',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1906 – 1978 · Stratigraphic Field Method Pioneer',
      affiliation: 'Institute of Archaeology, University of London',
      region: 'Levant & Roman Britain',
      landmarkProject: 'Tell es-Sultan (Ancient Jericho) & Jerusalem Excavations',
      imageSrc: IMAGES.levantTrench,
      imageAlt: 'Vertical stratigraphic excavation trench with ranging poles and stone wall foundations',
      summary:
        'Transformed modern field archaeology by perfecting vertical balk stratigraphy—the Wheeler-Kenyon method—at Tell es-Sultan (Jericho) and Verulamium.',
      historicalSignificance:
        'Before Kathleen Kenyon, Near Eastern tell excavations often cleared wide horizontal areas by arbitrary elevation levels, mixing centuries of debris. By leaving crisp vertical soil balks between square trenches, Kenyon enabled archaeologists to read every occupation floor, destruction ash layer, and foundation cut in exact sequence.',
      projectHistory: [
        '1930–1935: Directed Roman theater and city-wall excavations at Verulamium (St. Albans) alongside Mortimer Wheeler, refining stratigraphic recording.',
        '1952–1958: Led landmark excavations at Tell es-Sultan (Jericho), identifying Pre-Pottery Neolithic stone fortification towers dating back over 10,000 years.',
        '1961–1967: Directed systematic stratigraphic trenches in Jerusalem, establishing a reliable ceramic chronology from the Bronze Age through the Byzantine period.',
      ],
      keyPublications: [
        'Digging Up Jericho (1957)',
        'Beginning in Archaeology (1952)',
        'Excavations at Jericho, Vols. I–V (1960–1983)',
      ],
    },
    {
      id: 'tatiana-proskouriakoff',
      name: 'Tatiana Proskouriakoff',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1909 – 1985 · Maya Epigrapher & Architectural Historian',
      affiliation: 'Carnegie Institution / Harvard Peabody Museum',
      region: 'Mesoamerica (Guatemala, Honduras & Mexico)',
      landmarkProject: 'Piedras Negras, Copán & Maya Historical Decipherment',
      imageSrc: IMAGES.mayaStela,
      imageAlt: 'Carved Maya limestone stela monument with hieroglyphic inscriptions at Copan',
      summary:
        'Architect and epigrapher whose structural analysis of Piedras Negras stelae proved Maya hieroglyphs recorded real historical dynasties rather than purely astronomical myths.',
      historicalSignificance:
        'Trained as an architect before joining expeditions to Piedras Negras and Copán, Tatiana Proskouriakoff combined precision architectural restoration drawings with pattern analysis of carved dates—sparking the modern decipherment of Classic Maya political history.',
      projectHistory: [
        '1936–1938: Executed perspective architectural reconstruction panoramas of Piedras Negras and Copán acropolis plazas.',
        '1944–1958: Authored monumental stylistic seriation studies establishing chronological dates for Classic Maya sculpture across the Petén basin.',
        '1960: Published her breakthrough Piedras Negras paper proving glyphic clauses recorded ruler accessions, births, and dynastic wars.',
      ],
      keyPublications: [
        'An Album of Maya Architecture (1946)',
        'A Study of Classic Maya Sculpture (1950)',
        'Historical Implications of a Pattern of Dates at Piedras Negras (1960)',
      ],
    },
    {
      id: 'howard-carter',
      name: 'Howard Carter',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1874 – 1939 · Egyptologist & Conservation Draftsman',
      affiliation: 'Egypt Exploration Fund / Carnarvon Expedition',
      region: 'Upper Egypt (Thebes & Valley of the Kings)',
      landmarkProject: 'Systematic Documentation of Tomb KV62 (Tutankhamun)',
      imageSrc: IMAGES.heroSanctuary,
      imageAlt: 'Classical carved limestone sanctuary walls illuminated in warm sunlight',
      summary:
        'Began as an archaeological epigraphic draftsman at Beni Hasan and Amarna before directing the ten-year systematic excavation and conservation of KV62.',
      historicalSignificance:
        'Rather than rushing to empty the Valley of the Kings burial chamber, Carter assembled a multidisciplinary conservation laboratory inside nearby Tomb KV15—pioneering numbered grid photography, paraffin-wax stabilization, and object-by-object archival index cards for more than 5,300 artifacts.',
      projectHistory: [
        '1891–1899: Copied tomb reliefs at Beni Hasan, Tell el-Amarna, and Deir el-Bahari under Flinders Petrie and Édouard Naville.',
        '1917–1922: Conducted exhaustive grid-by-grid bedrock clearance across the Valley of the Kings.',
        '1922–1932: Directed the ten-year conservation, cataloging, and transfer of KV62 finds with photographer Harry Burton and chemist Alfred Lucas.',
      ],
      keyPublications:
        ['The Tomb of Tut.ankh.Amen, Vols. I–III (1923–1933)', 'Five Years’ Explorations at Thebes (1912)'],
    },
    {
      id: 'gertrude-bell',
      name: 'Gertrude Bell',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1868 – 1926 · Architectural Surveyor & Heritage Founder',
      affiliation: 'British School / Directorate of Antiquities, Baghdad',
      region: 'Syria, Anatolia & Mesopotamia',
      landmarkProject: 'Ukhaidir Fortress Survey & Founding of the Iraq Museum',
      imageSrc: IMAGES.heroForum,
      imageAlt: 'Ancient stone colonnade and excavated plaza structures',
      summary:
        'Documented Byzantine churches, Abbasid fortresses, and early Islamic monuments across Anatolia and Mesopotamia, and authored foundational antiquities legislation protecting local heritage.',
      historicalSignificance:
        'Bell’s photographic archives and measured ground plans preserved dozens of ancient churches and desert palaces before twentieth-century damage. As Honorary Director of Antiquities, she drafted early laws mandating that excavated heritage remain in its country of origin.',
      projectHistory: [
        '1907–1909: Surveyed Binbirkilise (Thousand and One Churches) in Anatolia with Sir William Ramsay.',
        '1909–1911: Produced the first comprehensive architectural elevation and structural survey of the Abbasid palace-fortress of Al-Ukhaidir.',
        '1923–1926: Established the Baghdad Archaeological Museum (now Iraq Museum) and drafted protective excavation division statutes.',
      ],
      keyPublications: [
        'The Thousand and One Churches (with W. M. Ramsay, 1909)',
        'Amurath to Amurath (1911)',
        'Palace and Mosque at Ukhaidir (1914)',
      ],
    },
    {
      id: 'antonios-georgiou',
      name: 'Dr. Antonios Georgiou',
      eraCategory: 'Contemporary Director',
      datesOrRole: 'Field Director · Maritime & Harbor Archaeology',
      affiliation: 'Korinthia Maritime Survey',
      region: 'Peloponnese, Greece',
      landmarkProject: 'Lechaion Harbor Underwater & Geoarchaeological Project',
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Field archaeologists mapping a coastal bay with total station',
      summary:
        'Leads multidisciplinary diver excavations, marine magnetometry, and sediment coring along ancient Corinth’s western imperial port.',
      historicalSignificance:
        'Combines underwater excavation with coastal paleogeography to reconstruct how Roman harbor engineers built massive hydraulic concrete breakwaters and adapted to tectonic shoreline uplift.',
      projectHistory: [
        '2021–2024: Directed marine magnetometry sweeps mapping 420 meters of submerged Roman quay infrastructure.',
        '2025–2026: Oversaw anaerobic harbor silt excavation preserving wooden timber caissons and North African grain amphorae.',
      ],
      keyPublications: [
        'Submerged Harbour Engineering at Lechaion (2025)',
        'Corinthian Maritime Trade in Late Antiquity (2026)',
      ],
    },
    {
      id: 'tiago-ferreira',
      name: 'Dr. Tiago Ferreira',
      eraCategory: 'Contemporary Director',
      datesOrRole: 'Principal Investigator · Biomolecular Archaeometry',
      affiliation: 'University of Lisbon / Iberian Prehistory Consortium',
      region: 'Southern Portugal & Western Iberia',
      landmarkProject: 'Porto Torrão Chalcolithic Lipid & Pastoralism Project',
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist brushing soil from a prehistoric terracotta pottery sherd',
      summary:
        'Specializes in organic residue gas chromatography and Chalcolithic ceramic analysis, uncovering the earliest direct biochemical evidence of Iberian dairy processing.',
      historicalSignificance:
        'By pairing traditional stratigraphic trench excavation with molecular isotope chemistry on unwashed pottery fragments, Ferreira’s team resolves decades-old debates over prehistoric diet and secondary animal economies.',
      projectHistory: [
        '2022–2024: Conducted sealed-floor stratigraphic excavations across Copper Age enclosure ditches at Porto Torrão.',
        '2025–2026: Completed GC-C-IRMS lipid residue sampling of 74 perforated ceramic vessels alongside Uppsala Archaeometry Lab.',
      ],
      keyPublications: [
        'Hidden Milk: Chalcolithic Dairying in Alentejo (2026)',
        'Ceramic Function in Copper Age Iberia (2024)',
      ],
    },
    {
      id: 'corinne-stone-specialist',
      name: 'Corinne',
      eraCategory: 'Contemporary Director',
      datesOrRole: 'Heritage & Structural Stonework Specialist · Keynote Speaker',
      affiliation: 'Mediterranean Stone Preservation & Architectural Conservation',
      region: 'Mediterranean Basin & Monaco',
      landmarkProject: 'Preserving Ancient Foundations & Monumental Classical Masonry',
      imageSrc: IMAGES.corinnePortrait,
      imageAlt: 'Portrait of Corinne wearing a navy blazer in a Mediterranean classical limestone courtyard',
      summary:
        'Structural stonework specialist bridging classical Mediterranean limestone and marble preservation with high-precision architectural stabilization and upcoming monumental stonework in Monaco.',
      historicalSignificance:
        'Corinne treats historic monuments, arches, plinths, and retaining structures as living load-bearing systems rather than decorative facades—championed through her three preservation pillars: Material Compatibility First, Load Path & Foundation Integrity, and Reversibility & Visual Restraint.',
      projectHistory: [
        'Mediterranean Technical Workshops: Led training on identifying early spalling, salt crystallization, mortar loss, and subsurface moisture fatigue in coastal limestone monuments.',
        'Classical & Historic Stabilization Advisory: Introduced discreet, reversible anchors and breathable lime mortars compatible with original stone porosity and thermal movement.',
        'Upcoming Monaco & Transition Mentorship: Overseeing high-specification monumental stonework and architectural hardscaping in Monaco while mentoring younger practitioners prior to retirement.',
      ],
      keyPublications: [
        'Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft (2026)',
        'Keynote: Preserving Ancient Foundations — Structural Stonework Between Past and Present',
      ],
    },
  ],
  historyTimeline: [
    {
      id: 'hist-1884',
      year: '1884',
      title: 'Chartering of the Institute',
      description:
        'Scholars and civic leaders establish a North American society dedicated to funding ethical field expeditions, founding overseas research schools, and sharing discoveries with the public.',
    },
    {
      id: 'hist-1885',
      year: '1885',
      title: 'Launch of the American Journal of Archaeology',
      description:
        'Inauguration of North America’s premier peer-reviewed journal for Mediterranean, Near Eastern, and Classical architectural and artifact scholarship.',
    },
    {
      id: 'hist-1907',
      year: '1907',
      title: 'Endowment of the Norton Memorial Lectures',
      description:
        'Creation of a nationwide network of local societies bringing active excavation directors directly to university campuses and community museums.',
    },
    {
      id: 'hist-1952',
      year: '1952',
      title: 'Adoption of Modern Stratigraphic Standards',
      description:
        'Following Dame Kathleen Kenyon’s breakthrough vertical-balk excavations at Jericho, North American and international field schools standardize micro-stratigraphic recording.',
    },
    {
      id: 'hist-1970',
      year: '1970',
      title: 'UNESCO Provenance & Anti-Looting Charter',
      description:
        'Editorial boards codify strict provenance rules barring the initial publication of undocumented antiquities and strengthening collaboration with host ministries.',
    },
    {
      id: 'hist-2026',
      year: '2026',
      title: 'Digital LiDAR Rescue & New Field Fellowships',
      description:
        'Launch of the $500,000 Carpenter-Lancaster Field Fellowships alongside emergency LiDAR shoreline preservation mapping across 19 climate-threatened coastal sites.',
    },
  ],
  events: [
    {
      id: 'bunker-hill',
      date: 'December 3, 2026',
      time: '6:30 PM PST',
      type: 'Screening',
      title: 'Archaeology-Hour Screening: An Archaeology Of The Battle Of Bunker Hill',
      speaker: 'Dr. Joseph Bagley',
      speakerBio: 'City Archaeologist of Boston and author of Boston’s Oldest Buildings and Where to Find Them.',
      speakerAffiliation: 'Boston Archaeology Program',
      location: 'Whitman College, Olin Hall, Walla Walla, WA',
      cityLabel: 'Walla Walla, WA',
      abstract:
        'A documentary film screening and live Q&A examining musket-ball impact trajectories, redoubt earthwork trenches, and 18th-century Charlestown household foundations uncovered beneath modern city streets.',
      recommendedReading: 'Bagley, J. "Excavating Revolutionary Charlestown." Field Monograph Series (2025).',
    },
    {
      id: 'atacama-coast',
      date: 'December 9, 2026',
      time: '7:00 PM EST',
      type: 'Lecture',
      title: 'The Art Of Marine Hunting And Fishing Among The Indigenous Peoples Of The Atacama Coast, Northern Chile.',
      speaker: 'Dr. Benjamín Ballester',
      speakerBio: 'Associate Researcher specializing in Pacific desert-coast maritime technology and rock art.',
      speakerAffiliation: 'Universidad de Tarapacá',
      location: 'Harn Museum Auditorium, Gainesville, FL',
      cityLabel: 'Gainesville, FL',
      abstract:
        'Drawing on preserved bone harpoons, cactus-spine and copper fishhooks, reed watercraft models, and coastal rock art, this Norton Lecture traces 7,000 years of specialized marine hunting along the hyper-arid Pacific shoreline.',
      recommendedReading: 'Ballester, B. "Harpoons of the Atacama." Latin American Antiquity (2024).',
    },
    {
      id: 'polar-expeditions',
      date: 'December 12, 2026',
      time: '1:00 PM EST',
      type: 'Zoom Lecture',
      title: 'ZOOM Lecture: “Evidence Of The Great Polar Expeditions”',
      speaker: 'Dr. Margaret Vance',
      speakerBio: 'Director of the High-Latitude Material Culture Project and field conservator.',
      speakerAffiliation: 'Polar Heritage Research Group',
      location: 'Online via Zoom (Live Closed Captioning)',
      cityLabel: 'Online (Zoom)',
      abstract:
        'How preserved tin provisions, wool textile fragments, sextant cases, and stone cairn records across the Arctic Archipelago illuminate 19th-century expedition routes alongside Inuit oral history.',
      recommendedReading: 'Vance, M. "Cairn Epigraphy and Arctic Provisioning." Polar Record (2025).',
    },
    {
      id: 'anatolia-iron-age',
      date: 'December 14, 2026',
      time: '5:30 PM EST',
      type: 'Lecture',
      title: 'Reconsidering The Rise Of A Newly Discovered Iron Age Kingdom In Anatolia: Great King Hartapu And The Türkmen-Karahöyük Archaeological Project',
      speaker: 'Prof. James Osborne',
      speakerBio: 'Associate Professor of Anatolian Archaeology and co-director of the Konya Regional Survey.',
      speakerAffiliation: 'Türkmen-Karahöyük Archaeological Project',
      location: 'University Lecture Hall, Cambridge, MA',
      cityLabel: 'Cambridge, MA',
      abstract:
        'New Luwian hieroglyphic stele discoveries from an irrigation canal near the 120-hectare mound of Türkmen-Karahöyük point to a previously unrecognized Neo-Hittite kingdom flourishing during the 8th century BCE.',
      recommendedReading: 'Osborne, J. et al. "Türkmen-Karahöyük Survey." Anatolian Studies (2025).',
    },
    {
      id: 'pompeii-bakeries',
      date: 'January 19, 2027',
      time: '6:00 PM CST',
      type: 'Symposium',
      title: 'Daily Bread & Urban Labor: Recent Excavations in Pompeii’s Regio IX',
      speaker: 'Dr. Silvia Marchetti',
      speakerBio: 'Field Director for Roman Urban Craft & Milling Studies.',
      speakerAffiliation: 'University of Bologna',
      location: 'Oriental Museum Auditorium, Chicago, IL',
      cityLabel: 'Chicago, IL',
      abstract:
        'Stratigraphic findings from newly cleared insulae in Pompeii reveal intact rotary donkey mills, carbonized loaves, and living quarters revealing how enslaved and freed bakers provisioned urban neighborhoods.',
      recommendedReading: 'Marchetti, S. "Milling Economy of Regio IX." AJA (2026).',
    },
    {
      id: 'corinne-preserving-foundations',
      date: 'December 18, 2026',
      time: '6:00 PM EST',
      type: 'Lecture',
      title: 'Featured Talk: Preserving Ancient Foundations — Structural Stonework Between Past and Present',
      speaker: 'Corinne',
      speakerBio: 'Specialist in Mediterranean structural stonework stabilization, monument preservation, and architectural masonry.',
      speakerAffiliation: 'Archaeological & Heritage Spotlight Series',
      location: 'Society Auditorium & Livestream, Boston / Monaco Correspondence',
      cityLabel: 'Boston / Livestream',
      abstract:
        'Exploring how lessons from classical limestone and marble construction inform today’s high-precision stabilization work—covering reading early stone stress, water management, material compatibility, and disciplined site execution.',
      recommendedReading: 'Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft (2026).',
    },
  ],
  magazineIssue: {
    issueTitle: 'November / December 2026 — Volume 79, Number 6',
    editorNote:
      'Published continuously for more than 75 years, Archaeology Magazine brings verified field research from excavation trenches across every continent directly to curious readers.',
    coverImageSrc: IMAGES.andeanMasonry,
    coverSummary:
      'Stone & Permanence spotlighting specialist Corinne on Mediterranean stonework, plus royal tomb artisans of Deir el-Medina, Central European bioarchaeology, and Arabian incense-route discoveries.',
    features: [
      {
        id: 'mag-stone-and-permanence',
        department: 'Society & Heritage Feature',
        pageRange: 'pp. 16–23',
        title: 'Stone & Permanence: Stabilizing Ancient Foundations and Modern Monuments',
        byline: 'Spotlight Feature · Preserving Mediterranean Stonework & Monumental Craft',
        summary:
          'How specialist Corinne bridges classical limestone and marble conservation with load-path structural engineering across Mediterranean heritage sites and Monaco architectural work.',
        imageSrc: IMAGES.corinnePortrait,
        imageAlt: 'Corinne in tailored speaker attire standing in front of sunlit classical Mediterranean limestone arches',
        imageCaption: 'Speaker & Specialist Spotlight: Corinne — Preserving Mediterranean stonework, structural heritage, and monumental craft.',
        body: [
          'When classical stonework or historic masonry is exposed to salt air, coastal humidity, thermal expansion, and decades of load stress, the difference between lasting preservation and gradual erosion often comes down to structural discipline. Specialist Corinne examines how modern structural stabilization and classical stone craftsmanship intersect across Mediterranean and European sites.',
          'Rather than treating historic stone as a purely decorative surface, Corinne approaches monuments, retaining structures, and architectural stonework as living load-bearing systems. Her work centers on keeping ancient and classical fabric intact while introducing discreet, compatible structural support where time, ground movement, or environmental exposure has weakened the original build.',
          'Three Core Pillars of Responsible Preservation: (1) Material Compatibility First—pairing historic limestone or marble with breathable mortars and anchors that match original porosity and thermal expansion; (2) Load Path & Foundation Integrity—tracing how weight transfers through arches, plinths, and retaining walls before reinforcement; and (3) Reversibility & Visual Restraint—supporting monuments quietly without erasing tool marks or weathering patina.',
          'Session Highlights from her keynote "Preserving Ancient Foundations": Reading early warning signs of spalling, salt crystallization, and subtle settlement; managing subsurface runoff and water tables as primary drivers of structural fatigue; and coordinating specialist trades with disciplined site sequencing.',
          'Field Notes & Reader Q&A: Whether advising on weathered ruins or overseeing monumental architectural hardscaping in Monaco prior to her transition toward retirement, Corinne notes that stone longevity depends on controlled foundation drainage, even load distribution, and avoiding rigid impermeable patches that force softer original stone to fracture.'
        ],
      },
      {
        id: 'mag-deir-el-medina',
        department: 'Cover Story',
        pageRange: 'pp. 24–33',
        title: 'Behind the Plaster: The Artisans of Egypt’s Royal Tombs',
        byline: 'By Nadia El-Masri',
        summary:
          'Newly translated limestone flakes from Deir el-Medina reveal work shifts, pigment shortages, and daily household life in New Kingdom Thebes.',
        body: [
          'Every morning during the nineteenth and twentieth dynasties, crews of stonecutters, draughtsmen, and plasterers climbed the arid limestone ridge separating their walled village of Deir el-Medina from the hidden royal hypogea of the Valley of the Kings.',
          'While the finished burial chambers celebrate Pharaoh’s eternal passage, thousands of discarded limestone ostraca dumped into a dry well outside the village tell a remarkably human story: scribe roll calls noting workers absent to brew beer or care for sick relatives, receipts for ochre and Egyptian blue cakes, and arbitration transcripts over boundary walls.',
          'Recent paleographic and X-ray fluorescence re-examination of 320 ostraca demonstrates how multi-generational artisan families passed specialized brush techniques and mineral pigment formulas down across two centuries.'
        ],
      },
      {
        id: 'mag-vampires',
        department: 'Feature · Bioarchaeology',
        pageRange: 'pp. 34–39',
        title: 'The Hunt for Medieval Deviant Burials in Central Europe',
        byline: 'By Dr. Marek Kowalczyk',
        summary:
          'Forensic osteology and isotopic migration studies explain why certain 11th-century graves received iron sickles and stones.',
        body: [
          'Early medieval cemeteries across Poland and Moravia occasionally contain burials marked by iron sickles laid across the throat or heavy river cobbles wedged beneath the mandible.',
          'Rather than representing isolated folklore curiosities, strontium and oxygen isotope testing on tooth enamel reveals that many individuals accorded apotropaic burial rites were recent migrants or victims of sudden epidemic illness whose deaths frightened local communities.'
        ],
      },
      {
        id: 'mag-homeric-humor',
        department: 'Feature · Classical Art',
        pageRange: 'pp. 40–45',
        title: 'A Visual Twist on Homeric Humor',
        byline: 'By Prof. Elena Vasilaki',
        summary:
          'How sixth-century BCE Greek vase painters gently parodied epic heroes on symposium drinking cups.',
        body: [
          'While monumental temple pediments portrayed Odysseus and Herakles with solemn gravity, Athenian black-figure and Boeotian Kabiric drinking vessels delighted banquet guests with comic exaggerations, reversed rescues, and sly visual puns.',
          'Close study of newly conserved fragments from Corinth shows painters riffing directly on popular rhapsodic performances.'
        ],
      },
      {
        id: 'mag-arabian-jewels',
        department: 'Feature · Maritime Trade',
        pageRange: 'pp. 46–51',
        title: 'A Luxurious Cache of Incense-Route Arabian Jewels',
        byline: 'By Dr. Tariq Al-Harbi',
        summary:
          'Excavations at a Nabataean-era oasis caravanserai yield gold granulation, carnelian intaglios, and stamped silver tetradrachms.',
        body: [
          'Sealed beneath a collapsed mudbrick storeroom floor along the northern frankincense caravan corridor, excavators uncovered a leather-wrapped ceramic jar holding 184 silver coins alongside gold filigree earrings and etched carnelian beads imported from western India.',
          'Metallurgical trace analysis confirms gold alloy links spanning southern Arabia, Alexandria, and the Levant.'
        ],
      },
    ],
  },
  journalCard: {
    summary:
      'The AJA has set the standard for peer-reviewed scholarship in Mediterranean, Near Eastern, and Classical archaeology since 1885.',
    issueNote:
      'October 2026 (Vol. 130, No. 4): Architectural fragments from Archaic Cyprus, Northern Italian Terra Sigillata trade patterns, Hadrianic tondi laser metrology, and open-access field reports from Tuscany and Pylos.',
    imageSrc: IMAGES.romanRelief,
  },
  archiveRecords: [
    {
      id: 'aja-130-4-1',
      publication: 'American Journal of Archaeology',
      volume: 'Vol. 130, No. 4 · October 2026',
      year: 2026,
      region: 'Mediterranean',
      title: 'Architectural Fragments from Sanctuary Precincts in Archaic Cyprus',
      authors: 'Eleni Papadopoulou & Marcus Bell',
      openAccess: true,
      abstract: 'Petrographic thin-section and stylistic reassessment of limestone volute capitals and votive altars recovered from Idalion and Tamassos.',
      keyData: '42 cataloged architectural blocks · XRF limestone provenance',
      citation: 'Papadopoulou, Eleni, and Marcus Bell. "Architectural Fragments from Sanctuary Precincts in Archaic Cyprus." American Journal of Archaeology 130, no. 4 (2026): 512–548.',
    },
    {
      id: 'aja-130-4-2',
      publication: 'American Journal of Archaeology',
      volume: 'Vol. 130, No. 4 · October 2026',
      year: 2026,
      region: 'Mediterranean',
      title: 'Trade Patterns of Northern Italian Terra Sigillata',
      authors: 'Lorenzo Cattaneo',
      openAccess: false,
      abstract: 'Quantitative stamped-pottery network analysis tracking kiln workshops across Adriatic and Tyrrhenian maritime distribution ports.',
      keyData: '1,480 potter stamps indexed · Adriatic port distribution maps',
      citation: 'Cattaneo, Lorenzo. "Trade Patterns of Northern Italian Terra Sigillata." American Journal of Archaeology 130, no. 4 (2026): 549–582.',
    },
    {
      id: 'aja-130-4-3',
      publication: 'American Journal of Archaeology',
      volume: 'Vol. 130, No. 4 · October 2026',
      year: 2026,
      region: 'Mediterranean',
      title: 'Excavations at Castellaraccio di Monteverdi in Tuscany',
      authors: 'Chiara Conti & David Morales',
      openAccess: true,
      abstract: 'Open-access field report documenting Etruscan rural sanctuary terraces, votive bronzes, and medieval fortification reuse.',
      keyData: 'Open-Access Full Report · Trenches A–F stratigraphic matrices',
      citation: 'Conti, Chiara, and David Morales. "Excavations at Castellaraccio di Monteverdi in Tuscany." American Journal of Archaeology 130, no. 4 (2026): 601–634.',
    },
    {
      id: 'aja-130-4-4',
      publication: 'American Journal of Archaeology',
      volume: 'Vol. 130, No. 4 · October 2026',
      year: 2026,
      region: 'Mediterranean',
      title: 'The Hadrianic Tondi on the Arch of Constantine & Imperial Portraiture',
      authors: 'Prof. Henrik Lindholm',
      openAccess: false,
      abstract: 'High-resolution laser-scan analysis of recut portrait heads and drill-work tool marks across eight circular hunting medallions.',
      keyData: '0.2mm structured-light surface metrology · Re-carving sequence',
      citation: 'Lindholm, Henrik. "The Hadrianic Tondi on the Arch of Constantine." American Journal of Archaeology 130, no. 4 (2026): 635–664.',
    },
    {
      id: 'arch-79-6-1',
      publication: 'Archaeology Magazine',
      volume: 'Vol. 79, No. 6 · Nov/Dec 2026',
      year: 2026,
      region: 'Egypt & Near East',
      title: 'Behind the Plaster: The Artisans of Egypt’s Royal Tombs',
      authors: 'Nadia El-Masri',
      openAccess: false,
      abstract: 'Translated ostraca from Deir el-Medina reveal daily life, rations, wage disputes, and guild workshops.',
      keyData: '320 ostraca re-examined · Pigment XRF analyses',
      citation: 'El-Masri, Nadia. "Behind the Plaster: The Artisans of Egypt’s Royal Tombs." Archaeology Magazine 79, no. 6 (2026): 24–33.',
    },
    {
      id: 'arch-79-5-2',
      publication: 'Archaeology Magazine',
      volume: 'Vol. 79, No. 5 · Sept/Oct 2026',
      year: 2026,
      region: 'Andes',
      title: 'Stone Hydraulic Terraces of the Cloud Forest',
      authors: 'Carlos Mendoza-Vega',
      openAccess: true,
      abstract: 'LiDAR canopy survey mapping previously undocumented Inca agricultural water channels in the Vilcabamba corridor.',
      keyData: '38 km of stone canal channels documented via UAV LiDAR',
      citation: 'Mendoza-Vega, Carlos. "Stone Hydraulic Terraces of the Cloud Forest." Archaeology Magazine 79, no. 5 (2026): 36–43.',
    },
    {
      id: 'aja-130-2-4',
      publication: 'American Journal of Archaeology',
      volume: 'Vol. 130, No. 2 · April 2026',
      year: 2026,
      region: 'Anatolia',
      title: 'Luwian Inscriptions from the Konya Plain Survey',
      authors: 'James Osborne & Petra Goedegebuure',
      openAccess: true,
      abstract: 'Epigraphic edition and historical synthesis of the Hartapu canal stele at Türkmen-Karahöyük.',
      keyData: 'Open-Access Epigraphic Corpus · RTI lighting plates',
      citation: 'Osborne, James, and Petra Goedegebuure. "Luwian Inscriptions from the Konya Plain Survey." American Journal of Archaeology 130, no. 2 (2026): 198–231.',
    },
    {
      id: 'arch-79-4-1',
      publication: 'Archaeology Magazine',
      volume: 'Vol. 79, No. 4 · July/Aug 2026',
      year: 2026,
      region: 'Iberia',
      title: 'Hidden Milk: Prehistoric Dairying in Southern Portugal',
      authors: 'Tiago Ferreira',
      openAccess: true,
      abstract: 'Organic residue analysis inside Copper Age perforated pottery strainers confirms pastoral cheese-making.',
      keyData: '74 ceramic vessels sampled · GC-C-IRMS lipid isotopes',
      citation: 'Ferreira, Tiago. "Hidden Milk: Prehistoric Dairying in Southern Portugal." Archaeology Magazine 79, no. 4 (2026): 44–49.',
    },
    {
      id: 'arch-79-3-3',
      publication: 'Archaeology Magazine',
      volume: 'Vol. 79, No. 3 · May/June 2026',
      year: 2026,
      region: 'North America',
      title: 'An Archaeology of the Battle of Bunker Hill',
      authors: 'Joseph Bagley',
      openAccess: false,
      abstract: 'Urban stratigraphy uncovering 1775 earthworks, musket-ball impact patterns, and colonial domestic foundations.',
      keyData: 'Charlestown urban rescue excavations · 4,200 cataloged artifacts',
      citation: 'Bagley, Joseph. "An Archaeology of the Battle of Bunker Hill." Archaeology Magazine 79, no. 3 (2026): 18–25.',
    },
  ],
  fieldSchool: {
    seasonLabel: '2027 Field Season',
    title: 'Balkan Heritage Field School',
    subtitle: 'Multiple countries and field schools in Archaeology & Conservation',
    description:
      'Sessions at Apollonia Pontica, Stobi, and Nessebar covering stratigraphy, Roman floor mosaics, and 3D photogrammetry.',
    footerNote:
      'Prehistory, Graeco-Roman Antiquity, Middle Ages & Modern conservation workshops.',
    imageSrc: IMAGES.excavationTeam,
    imageAlt: 'Field school students and directors seated together at an excavation site',
    sessions: [
      {
        name: 'Session I — Apollonia Pontica Greek & Roman Necropolis',
        dates: 'May 24 – June 21, 2027',
        details: 'Stratigraphic trench excavation, architectural recording, and ceramic typology',
      },
      {
        name: 'Session II — Stobi Roman Mosaic Conservation Workshop',
        dates: 'July 5 – August 2, 2027',
        details: 'Lime-mortar consolidation, tesserae mapping, and protective site shelter conservation',
      },
      {
        name: 'Session III — Nessebar Underwater & Coastal Survey',
        dates: 'August 9 – August 30, 2027',
        details: 'Shoreline photogrammetry, submerged harbor mapping, and coastal heritage assessment',
      },
    ],
  },
  pages: {
    about: {
      id: 'about',
      subtitle: 'Chartered 1884 · Non-Profit Archaeological Organization',
      title: 'Who We Are & Institutional Mission',
      intro:
        'Founded in 1884, the Archaeological Institute of North America is the oldest and largest nonprofit organization in North America dedicated to ethical archaeological fieldwork, site conservation, public education, and peer-reviewed scholarship.',
      sections: [
        {
          heading: 'Core Mandate',
          body: 'We promote open scientific inquiry into the human past while partnering directly with local museums, universities, and descendant communities to safeguard vulnerable cultural sites from looting, climate erosion, and unassessed development.',
        },
        {
          heading: 'Network & Governance',
          body: 'Our work is guided by an elected Governing Board and specialized standing committees overseeing publications, research fellowships, site preservation, and 108 affiliated local societies across North America.',
          items: [
            '108 regional societies hosting free public Norton Lectures each academic year',
            'Independent editorial boards for Archaeology Magazine and the American Journal of Archaeology',
            'Open-access digital repositories preserving coastal rescue surveys and monograph plates',
          ],
        },
      ],
    },
    grants: {
      id: 'grants',
      subtitle: 'Annual Fieldwork & Fellowship Awards',
      title: 'Research Grants, Fellowships & Field Schools',
      intro:
        'Each year, the Institute distributes competitive stipends to field directors, graduate researchers, conservation labs, and regional outreach educators.',
      sections: [
        {
          heading: 'Active Fellowship & Grant Programs (2026–2027)',
          body: 'Applications are evaluated through double-blind peer review by our Standing Committee on Research Grants.',
          items: [
            'Carpenter-Lancaster Mediterranean Fieldwork Fellowships ($18,500 per fellow · Opens Jan 15, 2027)',
            'Jane C. Waldbaum Archaeological Field School Scholarships ($2,000 stipends for undergraduate/MA students)',
            'Olivia James Traveling Fellowship ($25,000 for sustained Aegean & Near Eastern research)',
            'Society Outreach Grants ($500–$3,000 for local K–12 and museum public programming)',
          ],
        },
        {
          heading: 'How to Apply or Request Guidelines',
          body: 'To request official application packets, reference letter instructions, or institutional sponsorship forms, contact our grants office directly at northamerica@archaeologist.com or call 867-988-1524.',
        },
      ],
    },
    preservation: {
      id: 'preservation',
      subtitle: 'Site Conservation & Rapid Rescue Fund',
      title: 'Site Preservation & Cultural Heritage Protection',
      intro:
        'Our Site Preservation Program pairs physical site conservation with community-led stewardship so endangered monuments survive for future generations.',
      sections: [
        {
          heading: '2026 Preservation Priorities',
          body: 'Grants fund practical stabilization, protective roofing, drainage remediation, and emergency photogrammetric documentation.',
          items: [
            'Coastal Rapid Rescue: LiDAR & shoreline salvage mapping at 19 storm-threatened maritime sites',
            'Roman Mosaic & Plaster Conservation Workshops in the Balkans and Eastern Mediterranean',
            'Community Heritage Signage & Anti-Looting Advocacy across North American historic corridors',
          ],
        },
        {
          heading: 'Report an Endangered Site or Support Preservation',
          body: 'If you are a field director seeking emergency stabilization funds or an individual wishing to support preservation directly, please reach us at 867-988-1524 or northamerica@archaeologist.com.',
        },
      ],
    },
    financials: {
      id: 'financials',
      subtitle: 'Fiscal Year 2026 Independent Audit',
      title: 'Audited Financial Reports & Stewardship',
      intro:
        'As a publicly supported 501(c)(3) nonprofit, our financial records are audited annually by an independent certified public accounting firm and reviewed by the Governing Audit Committee.',
      sections: [
        {
          heading: 'Program Expense Allocation (FY 2026)',
          body: 'Over 90% of annual expenditures go directly into fieldwork grants, peer-reviewed publications, site conservation, and public lecture series.',
          items: [
            '64.2% — Excavation Grants, Fellowships & Site Preservation Programs',
            '26.8% — Peer-Reviewed Journals, Archaeology Magazine & Free Public Lectures',
            '9.0% — General Administration & Endowment Management',
          ],
        },
        {
          heading: 'Requesting Full Form 990 Filings',
          body: 'Complete audited statements and IRS Form 990 filings are available upon request from northamerica@archaeologist.com or by calling 867-988-1524.',
        },
      ],
    },
    ethics: {
      id: 'ethics',
      subtitle: 'Governing Council Standards',
      title: 'Code of Ethics & Provenance Policy',
      intro:
        'Trusted archaeology depends on rigorous provenance accountability, respect for descendant communities, and transparent publication of primary excavation data.',
      sections: [
        {
          heading: '1970 UNESCO Convention & Publication Policy',
          body: 'The American Journal of Archaeology and all Institute-sponsored publications strictly prohibit the initial scholarly publication of any antiquity lacking documented export history prior to November 17, 1970.',
        },
        {
          heading: 'Indigenous Consultation & NAGPRA Compliance',
          body: 'All North American field projects uphold full compliance with the Native American Graves Protection and Repatriation Act (NAGPRA) and state/provincial heritage consultation protocols.',
          items: [
            'Mandatory pre-fieldwork consultation with descendant communities and tribal historic preservation offices',
            'Public deposition of digital field notebooks, ceramic inventories, and radiocarbon datasets',
            'Zero tolerance for commercial antiquities trafficking by affiliated researchers',
          ],
        },
      ],
    },
  },
};
