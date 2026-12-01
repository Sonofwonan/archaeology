export interface EditorialSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface QAItem {
  question: string;
  answer: string;
}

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
  externalUrl?: string;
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
  externalUrl?: string;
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
  longSections?: EditorialSection[];
  qaItems?: QAItem[];
  citation: string;
  externalUrl?: string;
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
  longSections?: EditorialSection[];
  qaItems?: QAItem[];
  projectHistory: string[];
  keyPublications: string[];
  externalUrl?: string;
}

export interface HistoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  extendedDetail?: string;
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
  longSections?: EditorialSection[];
  qaItems?: QAItem[];
  recommendedReading: string;
  externalUrl?: string;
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
  longSections?: EditorialSection[];
  qaItems?: QAItem[];
  externalUrl?: string;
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
  externalUrl?: string;
}

export interface InstitutionalPage {
  id: 'about' | 'grants' | 'preservation' | 'financials' | 'ethics';
  subtitle: string;
  title: string;
  intro: string;
  externalUrl?: string;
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
  externalUrl?: string;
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
    externalUrl?: string;
    features: MagazineFeature[];
  };
  journalCard: {
    summary: string;
    issueNote: string;
    imageSrc: string;
    externalUrl?: string;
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

const CORINNE_LONG_SECTIONS: EditorialSection[] = [
  {
    heading: 'Speaker & Specialist Spotlight: Corinne on Stabilizing Ancient Foundations and Modern Monuments',
    paragraphs: [
      'When classical stonework or historic masonry is exposed to salt air, coastal humidity, thermal expansion, and decades of load stress, the difference between lasting preservation and gradual erosion often comes down to structural discipline. Through talks, technical workshops, and regional heritage programs connected to the Archaeological Institute of America (AIA), specialist Corinne examines how modern structural stabilization and classical stone craftsmanship intersect across Mediterranean and European sites.',
      'Rather than treating historic stone as a purely decorative surface, Corinne approaches monuments, retaining structures, and architectural stonework as living load-bearing systems. Her work centers on keeping ancient and classical fabric intact while introducing discreet, compatible structural support where time, ground movement, or environmental exposure has weakened the original build.',
      'Over decades of hands-on advisory and field execution, she has demonstrated that durable conservation demands as much attention beneath ground level—inside bedding mortars, drainage channels, foundation footings, and anchor interfaces—as on the carved limestone or marble elevations visible to the public.'
    ],
  },
  {
    heading: 'Bridging Classical Masonry and Contemporary Engineering',
    paragraphs: [
      'Across southern Europe and the Mediterranean basin, centuries-old limestone, marble, and dressed stone face a familiar challenge: materials that endured for generations can deteriorate rapidly once drainage shifts, water tables rise, or surrounding ground conditions change. In coastal zones and terraced hillside towns, airborne marine salts migrate deep into stone pores during wet seasons and crystallize behind rigid surface repairs during summer heat.',
      'In her technical presentations and field discussions, Corinne highlights three core pillars of responsible stone and monument preservation:'
    ],
    bullets: [
      'Material Compatibility First: Pairing historic limestone or marble with mortars, anchors, and consolidation treatments that respect original porosity and thermal movement so modern interventions do not crack surrounding stone.',
      'Load Path & Foundation Integrity: Tracing how weight transfers through arches, plinths, terraces, and retaining walls before adding reinforcement, preventing localized stress concentrations.',
      'Reversibility & Visual Restraint: Ensuring structural stabilization supports the monument quietly without erasing tool marks, weathering patina, or historical authenticity.'
    ],
  },
  {
    heading: 'Featured Talk: Preserving Ancient Foundations — Structural Stonework Between Past and Present',
    paragraphs: [
      'Designed for AIA local society gatherings, heritage symposia, and public archaeology programming, Corinne’s keynote explores how lessons from classical stone construction inform today’s high-precision architectural and site stabilization work.',
      'Drawing directly from case studies across dry-laid retaining walls, vaulted substructures, coastal colonnades, and dressed-ashlar monuments, her talk bridges structural diagnostics with practical conservation craftsmanship—giving field archaeologists, conservators, architects, and engaged public audiences a shared vocabulary for evaluating stone stability.'
    ],
    bullets: [
      '1. Reading the Stone: Identifying early warning signs of spalling, salt crystallization, mortar loss, and subtle settlement in exposed masonry.',
      '2. Water Management as Preservation: Why uncontrolled surface runoff and subsurface moisture remain primary drivers of structural fatigue in stone architecture.',
      '3. Disciplined Site Execution: Coordinating specialist trades, structural assessments, and careful sequencing so delicate stonework is protected at every stage.'
    ],
  },
  {
    heading: 'Field Notes: From Heritage Conservation to High-Spec Architectural Work',
    paragraphs: [
      'A recurring theme in Corinne’s work is that rigorous structural standards are not confined to ancient ruins alone. Whether advising on the stabilization of weathered classical stonework or overseeing complex architectural hardscaping and monumental stonework such as her upcoming project work in Monaco, the underlying discipline remains the same: thorough preparation, clear accountability, and respect for materials meant to last.',
      'In high-specification coastal and hillside environments—from weathered Mediterranean antiquities to precision-dressed architectural terraces in Monaco—subsurface drainage, expansion allowances, bedding tolerances, and stone-to-mortar compatibility determine whether a build stays true after decades of coastal weather.',
      'As she prepares to transition toward retirement after completing her current project commitments, her focus remains on sharing practical insights into stone longevity, mentoring younger practitioners on careful site execution, and keeping heritage preservation grounded in engineering common sense.'
    ],
  },
  {
    heading: 'Technical Field Protocol & Conservation Standards',
    paragraphs: [
      'Before any lime repointing, micro-pinning, drainage relief, or foundational underpinning begins, Corinne’s project workflow requires systematic documentation of existing stone bedding planes, capillary moisture rise, and historical repair campaigns. Older Portland cement patches—frequently applied during mid-twentieth-century restorations—trap moisture inside limestone and accelerate sub-surface delamination.',
      'By replacing trapped, impermeable patches with sacrificial breathable lime mortars matched in aggregate gradation and vapor permeability, water evaporates harmlessly through the joint rather than spalling the dressed ashlar face. Where discreet structural reinforcement is required inside fractured lintels or settled retaining courses, non-corroding anchors are placed only along verified load paths so original craftsmanship remains legible for future generations.'
    ],
  },
];

const CORINNE_QA_ITEMS: QAItem[] = [
  {
    question: 'Why do some stone structures survive for millennia while others fail within decades?',
    answer:
      'Longevity rarely comes from stone hardness alone. Structures endure when foundation drainage is controlled, loads are evenly distributed, and bedding planes or mortar joints can flex slightly without trapping moisture.',
  },
  {
    question: 'What is the biggest mistake made during stone restoration?',
    answer:
      'Using overly rigid, impermeable modern patching materials on softer historic stone. When temperatures shift or moisture moves through the wall, the harder patch can force the softer original stone to fracture.',
  },
  {
    question: 'How does public archaeology benefit from structural specialists?',
    answer:
      'Archaeologists uncover and interpret the past, while structural and stone specialists help ensure fragile remains, walls, and architectural elements stay physically stable for future study and public appreciation.',
  },
];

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
      tabLabel: 'AIA Announces $500K Gift for New Fellowship',
      variant: 'navy',
      headline: 'AIA Announces $500,000 Fellowship Gift',
      summary:
        'The Archaeological Institute of America announces a $500,000 gift from Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster to establish permanent fieldwork fellowships in Italy and Greece.',
      ctaLabel: 'Read on Archaeological.org',
      imageSrc: IMAGES.heroForum,
      imageAlt: 'Excavated ancient Mediterranean stone colonnade and stratified agora trenches in morning light',
      articleId: 'carpenter-lancaster-fellowship',
      externalUrl:
        'https://www.archaeological.org/archaeological-institute-of-america-announces-500000-gift-to-establish-the-thomas-h-carpenter-and-lynne-c-lancaster-fellowship/',
    },
    {
      id: 'magazine',
      tabLabel: 'Stone & Permanence: Corinne Spotlight',
      variant: 'terracotta',
      headline: 'Stone & Permanence: Corinne on Ancient Foundations',
      summary:
        'Society & Heritage Feature: Specialist Corinne examines how classical stone craftsmanship, foundation drainage, and compatible structural stabilization preserve Mediterranean monuments and Monaco stonework.',
      ctaLabel: 'Read Full Feature Page',
      imageSrc: IMAGES.corinnePortrait,
      imageAlt: 'Portrait of heritage and structural stonework specialist Corinne in a Mediterranean limestone courtyard',
      articleId: 'stone-and-permanence-corinne',
    },
    {
      id: 'monographs',
      tabLabel: 'AFOB Fieldwork & Study Archive',
      variant: 'navy',
      headline: 'Archaeological Fieldwork Opportunities',
      summary:
        'Browse vetted international excavations, field schools, coastal preservation workshops, and undergraduate stipends listed through the official AIA Fieldwork Opportunities Bulletin.',
      ctaLabel: 'Explore Fieldwork Bulletin',
      imageSrc: IMAGES.heroSanctuary,
      imageAlt: 'Ancient Greek Doric limestone treasury overlooking a mountain valley',
      articleId: 'monograph-series-2026',
      externalUrl: 'https://www.archaeological.org/programs/professionals/fieldwork/afob/',
    },
    {
      id: 'norton',
      tabLabel: 'AIA National Lecture Program',
      variant: 'navy',
      headline: 'The National Lecture Program & Societies',
      summary:
        'Since 1907, the AIA National Lecture Program has connected leading field archaeologists with universities, museums, and local societies across North America.',
      ctaLabel: 'View Lecture Program',
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Field archaeologists operating a surveying tripod overlooking a coastal bay',
      articleId: 'norton-lectures-2026',
      externalUrl: 'https://www.archaeological.org/programs/public/lectures/',
    },
    {
      id: 'journal',
      tabLabel: 'AJA Museum and Book Reviews',
      variant: 'terracotta',
      headline: 'Open-Access Museum & Book Reviews',
      summary:
        'Read recent critiques from the American Journal of Archaeology covering Mediterranean gallery reinstallations, ceramic trade studies, and new excavation monographs.',
      ctaLabel: 'Visit AJA Online',
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist brushing soil off a decorated terracotta pottery sherd',
      articleId: 'aja-autumn-reviews',
      externalUrl: 'https://www.ajaonline.org/exhibits/',
    },
  ],
  actionCards: [
    {
      id: 'dispatches',
      italicLead: 'Interactive',
      uprightTitle: 'Digs & News',
      description:
        'Follow ongoing field excavations, daily trench logs, and research announcements directly on the Archaeological Institute of America portal.',
      buttonLabel: 'Open Interactive Digs',
      variant: 'navy',
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Archaeologists using a surveying tripod above a Mediterranean bay',
      targetType: 'dispatches',
      externalUrl: 'https://www.archaeological.org/programs/public/interactive-digs/',
    },
    {
      id: 'grants',
      italicLead: 'fellowships &',
      uprightTitle: 'Grants',
      description:
        'Explore annual stipends, doctoral excavation fellowships, travel awards, and publication subventions supporting primary fieldwork worldwide.',
      buttonLabel: 'View Grants & Awards',
      variant: 'terracotta',
      imageSrc: IMAGES.excavationTeam,
      imageAlt: 'Archaeological excavation team gathered beneath olive trees',
      targetType: 'grants',
      externalUrl: 'https://www.archaeological.org/programs/professionals/grants-awards/',
    },
    {
      id: 'preservation',
      italicLead: 'site',
      uprightTitle: 'Preservation',
      description:
        'See how AIA Site Preservation grants, rapid-response stabilization, and community conservation projects protect threatened cultural heritage.',
      buttonLabel: 'Visit Site Preservation',
      variant: 'navy',
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist brushing soil from a decorated terracotta sherd',
      targetType: 'preservation',
      externalUrl: 'https://www.archaeological.org/programs/public/site-preservation/',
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
        'Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft — Specialist Corinne bridges classical limestone masonry, load-path engineering, and Monaco architectural stonework.',
      keyFindings: [
        'Material Compatibility First: Pairing historic limestone or marble with breathable mortars and anchors matching original porosity and thermal movement',
        'Load Path & Foundation Integrity: Tracing weight transfers across arches, plinths, and retaining walls prior to introducing discreet reinforcement',
        'Reversibility & Visual Restraint: Supporting classical stonework quietly while preserving original tool marks and historic weathering patina',
        'Mentoring younger practitioners on careful site execution as she prepares to transition toward retirement following upcoming architectural work in Monaco',
      ],
      imageSrc: IMAGES.corinnePortrait,
      imageAlt: 'Corinne in a tailored navy blazer in a sunlit Mediterranean classical limestone courtyard',
      figureCaption:
        'Speaker & Specialist Spotlight: Corinne — Preserving Mediterranean stonework, structural heritage, and monumental craft.',
      paragraphs: [
        'When classical stonework or historic masonry is exposed to salt air, coastal humidity, thermal expansion, and decades of load stress, the difference between lasting preservation and gradual erosion often comes down to structural discipline.',
      ],
      longSections: CORINNE_LONG_SECTIONS,
      qaItems: CORINNE_QA_ITEMS,
      citation:
        'Archaeological & Heritage Spotlight Series. "Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft." December 2026.',
    },
    {
      id: 'carpenter-lancaster-fellowship',
      sectionLabel: 'AIA Press Release',
      date: 'November 18, 2026',
      region: 'Greece & Italy',
      siteName: 'Mediterranean Basin Field Projects',
      director: 'Standing Committee on Research Grants',
      title: 'Archaeological Institute of America Announces $500,000 Gift for Carpenter-Lancaster Fellowships',
      author: 'Office of the President',
      affiliation: 'Archaeological Institute of America',
      excerpt:
        'Two annual fellowships endowed by Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster support primary material-culture analysis and architectural study in Italy and Greece.',
      keyFindings: [
        'Endowment gift of $500,000 from Dr. Thomas H. Carpenter and Dr. Lynne C. Lancaster',
        'Supports on-site stratigraphic documentation, vaulting surveys, and mortar analysis in Italy and Greece',
      ],
      imageSrc: IMAGES.heroForum,
      imageAlt: 'Excavated stone colonnade and archaeological trenches in morning light',
      figureCaption: 'Colonnade portico and stratigraphic grid trenches at Sector IV.',
      paragraphs: [
        'Full official press release published on archaeological.org.',
      ],
      citation:
        'Archaeological Institute of America. "AIA Announces $500,000 Gift to Establish the Thomas H. Carpenter and Lynne C. Lancaster Fellowship."',
      externalUrl:
        'https://www.archaeological.org/archaeological-institute-of-america-announces-500000-gift-to-establish-the-thomas-h-carpenter-and-lynne-c-lancaster-fellowship/',
    },
    {
      id: 'outreach-grant-winners',
      sectionLabel: 'AIA Society News',
      date: 'November 12, 2026',
      region: 'North America',
      siteName: 'Regional Chapter Outreach Programs',
      director: 'AIA Societies Committee',
      title: '2026 Fall Society Outreach Grant Winners Announced Across Local Chapters',
      author: 'Committee on Local Societies',
      affiliation: 'Archaeological Institute of America',
      excerpt:
        'Local AIA societies receive funding for public school workshops, museum open-storage days, and community preservation guides.',
      keyFindings: [
        'Supports free K–12 archaeology workshops and community heritage walks across local AIA chapters',
      ],
      imageSrc: IMAGES.excavationTeam,
      imageAlt: 'Archaeologists and students gathered beneath olive trees at a rural excavation site',
      figureCaption: 'Local society members and students discussing stratigraphic recording methods in the field.',
      paragraphs: ['Official grant announcement hosted on archaeological.org.'],
      citation: 'Archaeological Institute of America. "2026 Fall Society Outreach Grant Winners."',
      externalUrl: 'https://www.archaeological.org/2026-fall-society-outreach-grant-winners/',
    },
    {
      id: 'hidden-milk-iberia',
      sectionLabel: 'AIA Field Dispatch',
      date: 'November 4, 2026',
      region: 'Southern Portugal (Alentejo)',
      siteName: 'Prehistoric Southern Portugal',
      director: 'Dr. Tiago Ferreira & Collaborators',
      title: 'HIDDEN MILK: Uncovering Dairy Consumption in Prehistoric Southern Portugal',
      author: 'AIA Field Dispatches',
      affiliation: 'University of Lisbon & Uppsala University',
      excerpt:
        'Lipid residue analysis on Copper Age ceramic strainers demonstrates organized dairy processing in western Iberia by 2800 BCE.',
      keyFindings: [
        'Gas chromatography-isotope ratio mass spectrometry isolated ruminant dairy fatty acids inside unwashed coarse-ware pottery pores',
      ],
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist carefully brushing soil from a prehistoric terracotta vessel sherd',
      figureCaption: 'Incised Copper Age vessel fragment sampled for organic lipid analysis.',
      paragraphs: ['Full research report published on archaeological.org.'],
      citation: 'Archaeological Institute of America. "Hidden Milk: Uncovering Dairy Consumption in Prehistoric Southern Portugal."',
      externalUrl:
        'https://www.archaeological.org/hidden-milk-uncovering-dairy-consumption-in-prehistoric-southern-portugal/',
    },
    {
      id: 'korinthia-harbor-survey',
      sectionLabel: 'Original Field Monograph',
      date: 'October 21, 2026',
      region: 'Peloponnese, Greece',
      siteName: 'Lechaion Harbor & Roman Warehouse Complex',
      director: 'Dr. Antonios Georgiou & Prof. Sarah Kline',
      title: 'Submerged Roman Breakwater & Warehousing Uncovered at Lechaion',
      author: 'Dr. Antonios Georgiou',
      affiliation: 'Korinthia Maritime Survey',
      excerpt:
        'Two seasons of marine magnetometry, geoarchaeological sediment coring, and shallow-water excavation map 420 linear meters of imperial Roman harbor quays and North African grain amphorae.',
      keyFindings: [
        '420 linear meters of submerged ashlar quay masonry mapped via marine magnetometry',
        'Sediment cores preserve olive pits, pine resin caulking, and harbor dredging horizons',
        'Ceramic assemblages indicate peak North African grain import activity in 2nd–4th centuries CE',
        'Anaerobic harbor silt preserved timber cofferdam pilings and iron mooring rings intact',
      ],
      imageSrc: IMAGES.heroSanctuary,
      imageAlt: 'Classical Greek limestone architecture in late afternoon sunlight',
      figureCaption: 'Ashlar limestone foundations overlooking the Gulf of Corinth corridor.',
      paragraphs: [
        'Two seasons of joint underwater excavation and terrestrial geoarchaeological coring at Corinth’s western port of Lechaion have revealed the extraordinary scale of imperial Roman port engineering along the Gulf of Corinth.',
      ],
      longSections: [
        {
          heading: 'Maritime Engineering Beneath the Gulf of Corinth',
          paragraphs: [
            'Serving as the western commercial gateway linking Corinth with Italy and North Africa, Lechaion relied on artificial inner and outer harbor basins cut directly into coastal lagoonal sediments during the 1st century CE. Because localized seismic uplift and seasonal storms buried portions of the outer moles beneath clean carbonate silt, organic port structures rarely seen in terrestrial digs survived intact.',
            'Using high-resolution marine magnetometry paired with diver-operated dredge trenches, Dr. Antonios Georgiou’s team mapped 420 linear meters of submerged dressed limestone quay walls, heavy iron mooring rings, and interlocking pine cofferdam pilings still retaining mortise-and-tenon joinery.'
          ],
        },
        {
          heading: 'Stratigraphy of Harbor Maintenance & Imperial Grain Trade',
          paragraphs: [
            'Continuous vibracoring across the inner basin isolated distinct Roman dredging horizons where maintenance crews scraped accumulated silt to keep deep-draft grain freighters afloat. Sealed within those silt lenses lay dense concentrations of North African cylindrical amphorae (Africana II and Late Roman Amphora 1 types), pine-pitch barrel sealants, waterlogged olive stones, and woven cordage fragments.',
            'Comparing ceramic typologies across successive dredging intervals demonstrates how imperial logistics peaked between the second and fourth centuries CE before tectonic shifts altered harbor water depth in Late Antiquity.'
          ],
          bullets: [
            'Marine magnetometry and multibeam bathymetry covering 18 hectares of submerged coastline',
            'Micro-botanical palynology tracking lagoon salinity shifts from the Classical to Byzantine eras',
            'Architectural comparison of pozzolanic hydraulic concrete pours with structural limestone facing blocks',
          ],
        },
      ],
      citation:
        'Georgiou, Antonios. "Submerged Roman Breakwater & Warehousing Uncovered at Lechaion." Field Monograph Series, October 21, 2026.',
    },
    {
      id: 'coastal-heritage-preservation',
      sectionLabel: 'AIA Site Preservation',
      date: 'October 27, 2026',
      region: 'Global Maritime Heritage',
      siteName: 'AIA Site Preservation Program',
      director: 'Site Preservation Committee',
      title: 'The Fight for Preserving Our Cultural Resources Continues',
      author: 'Site Preservation Program',
      affiliation: 'Archaeological Institute of America',
      excerpt:
        'Emergency stabilization, conservation workshops, and community heritage grants protecting endangered archaeological monuments worldwide.',
      keyFindings: [
        'Direct conservation funding for endangered sites combined with community stewardship',
      ],
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Two archaeologists surveying an eroding coastal hillside above the sea',
      figureCaption: 'Total-station shoreline survey documenting exposed stone foundations.',
      paragraphs: ['Official Site Preservation program page on archaeological.org.'],
      citation: 'Archaeological Institute of America. Site Preservation Program.',
      externalUrl: 'https://www.archaeological.org/programs/public/site-preservation/',
    },
  ],
  archaeologists: [
    {
      id: 'corinne-stone-specialist',
      name: 'Corinne',
      eraCategory: 'Contemporary Director',
      datesOrRole: 'Heritage & Structural Stonework Specialist · Keynote Speaker',
      affiliation: 'Mediterranean Stone Preservation & Architectural Conservation',
      region: 'Mediterranean Basin & Monaco',
      landmarkProject: 'Stone & Permanence: Preserving Ancient Foundations & Monumental Craft',
      imageSrc: IMAGES.corinnePortrait,
      imageAlt: 'Portrait of Corinne wearing a navy blazer in a Mediterranean classical limestone courtyard',
      summary:
        'Structural stonework specialist bridging classical Mediterranean limestone and marble preservation with high-precision architectural stabilization and upcoming monumental stonework in Monaco.',
      historicalSignificance:
        'Corinne treats historic monuments, arches, plinths, and retaining structures as living load-bearing systems rather than decorative facades—championed through her three preservation pillars: Material Compatibility First, Load Path & Foundation Integrity, and Reversibility & Visual Restraint.',
      longSections: CORINNE_LONG_SECTIONS,
      qaItems: CORINNE_QA_ITEMS,
      projectHistory: [
        'Mediterranean Technical Workshops: Led training on identifying early spalling, salt crystallization, mortar loss, and subsurface moisture fatigue in coastal limestone and marble monuments.',
        'Classical & Historic Stabilization Advisory: Introduced discreet, reversible structural anchors and breathable lime mortars compatible with original stone porosity and thermal movement.',
        'Field Notes & Upcoming Monaco Work: Overseeing high-specification architectural hardscaping and monumental stonework in Monaco while mentoring younger practitioners on careful site execution as she prepares to transition toward retirement.',
      ],
      keyPublications: [
        'Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft (2026)',
        'Keynote: Preserving Ancient Foundations — Structural Stonework Between Past and Present',
      ],
    },
    {
      id: 'kathleen-kenyon',
      name: 'Dame Kathleen Kenyon',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1906 – 1978 · Stratigraphic Field Method Pioneer',
      affiliation: 'Institute of Archaeology, University of London / British School at Jerusalem',
      region: 'Levant & Roman Britain',
      landmarkProject: 'Tell es-Sultan (Ancient Jericho) & Jerusalem Stratigraphic Excavations',
      imageSrc: IMAGES.levantTrench,
      imageAlt: 'Vertical stratigraphic excavation trench with ranging poles and stone wall foundations',
      summary:
        'Transformed twentieth-century field archaeology by perfecting vertical-balk stratigraphy—the Wheeler-Kenyon method—at Verulamium, Tell es-Sultan (Jericho), and Jerusalem.',
      historicalSignificance:
        'Before Kathleen Kenyon, Near Eastern multi-period mound (tell) excavations frequently stripped broad horizontal layers by arbitrary measured depths, mixing pottery from centuries of pits, foundation trenches, and collapsed mudbrick floors. By leaving clean vertical earthen balks between precisely laid 5-meter grid squares, Kenyon forced archaeologists to excavate according to natural soil interfaces and read every occupation floor, destruction layer, and wall-cut in exact chronological sequence.',
      longSections: [
        {
          heading: 'Early Training in Roman Britain & the Wheeler-Kenyon Revolution',
          paragraphs: [
            'Born in London in 1906—the daughter of Sir Frederic Kenyon, Director of the British Museum—Kathleen Kenyon read history at Somerville College, Oxford, before apprenticing in field photography and trench supervision under Gertrude Caton-Thompson at Great Zimbabwe (1929) and Sir Mortimer Wheeler at Verulamium (St. Albans, 1930–1935).',
            'At Verulamium and later at the Jewry Wall in Leicester, Kenyon refined a disciplined excavation grammar built on square grid boxes separated by standing earthen walls ("balks"). Each soil deposit was cleared individually according to color, texture, and structural context rather than uniform arbitrary spits, with section drawings plotted at 1:20 scale against continuous string datum lines.'
          ],
        },
        {
          heading: 'Tell es-Sultan (Ancient Jericho, 1952–1958)',
          paragraphs: [
            'Assuming directorship of the British School of Archaeology in Jerusalem, Kenyon launched six landmark field seasons at Tell es-Sultan (ancient Jericho), cutting deep vertical soundings straight down through nearly 10,000 years of superimposed settlement debris to natural bedrock.',
            'There she documented two distinct Pre-Pottery Neolithic horizons (PPNA and PPNB)—revealing that organized stone defensive walls, a monumental circular stone tower with an internal staircase, and plastered human skulls existed thousands of years before the invention of fired ceramics. Simultaneously, meticulous pottery-and-scarab seriation inside the Jericho tombs forced scholars worldwide to revise Middle and Late Bronze Age chronologies.'
          ],
          bullets: [
            'Cut Trench I through more than 40 distinct architectural and soil phases at Tell es-Sultan',
            'Identified Pre-Pottery Neolithic A stone tower (~8000 BCE), among the earliest monumental stone structures known',
            'Standardized stratigraphic section drawing and locus-by-locus pottery separation across Near Eastern archaeology',
          ],
        },
        {
          heading: 'Jerusalem Excavations (1961–1967) & Enduring Pedagogical Legacy',
          paragraphs: [
            'From 1961 to 1967, Kenyon directed complex urban trenches along Jerusalem’s eastern ridge (Ophel / City of David) and western hill, unraveling Jebusite Bronze Age terraces, Iron Age city walls, and Herodian masonry cuts despite steep terraced terrain and modern neighborhoods.',
            'Her field manual Beginning in Archaeology (1952) and five-volume Jericho publication series trained an entire generation of British, North American, and Levantine excavators. Even where modern single-context open-area recording evolved from her grid system, the strict rule that pottery belongs strictly to its sealed stratigraphic deposit remains the bedrock of scientific fieldwork today.'
          ],
        },
      ],
      projectHistory: [
        '1929: Field photographer with Gertrude Caton-Thompson’s expedition establishing medieval indigenous origins at Great Zimbabwe.',
        '1930–1935: Supervised Roman theater and city-wall excavations at Verulamium (St. Albans) with Mortimer Wheeler; directed Sabratha Roman forum excavations (1948–1951).',
        '1952–1958: Directed landmark stratigraphic trenches at Tell es-Sultan (Jericho), identifying Pre-Pottery Neolithic fortification architecture and plastered skull burials.',
        '1961–1967: Led seven seasons of urban stratigraphic excavation in Jerusalem, establishing a continuous ceramic sequence from Early Bronze to Byzantine horizons.',
      ],
      keyPublications: [
        'Beginning in Archaeology (London: Phoenix House, 1952)',
        'Digging Up Jericho (London: Ernest Benn, 1957)',
        'Archaeology in the Holy Land (London: Ernest Benn, 1960)',
        'Excavations at Jericho, Vols. I–V (British School of Archaeology in Jerusalem, 1960–1983)',
        'Jerusalem: Excavating 3000 Years of History (1967)',
      ],
    },
    {
      id: 'tatiana-proskouriakoff',
      name: 'Tatiana Proskouriakoff',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1909 – 1985 · Maya Epigrapher & Architectural Historian',
      affiliation: 'University of Pennsylvania Museum / Carnegie Institution / Harvard Peabody Museum',
      region: 'Mesoamerica (Guatemala, Honduras & Mexico)',
      landmarkProject: 'Piedras Negras, Copán & Classic Maya Historical Decipherment',
      imageSrc: IMAGES.mayaStela,
      imageAlt: 'Carved Maya limestone stela monument with hieroglyphic inscriptions at Copan',
      summary:
        'Architect and epigrapher whose structural analysis of Piedras Negras stelae proved Classic Maya hieroglyphs recorded real historical dynasties rather than purely astronomical myths.',
      historicalSignificance:
        'For the first half of the twentieth century, leading Mayanists maintained that carved temple inscriptions recorded only cyclical calendars, Venus tables, and timeless priestly astrology. Trained as an architect before joining jungle expeditions to Piedras Negras and Copán, Tatiana Proskouriakoff applied structural seriation and rigorous pattern analysis to carved dates—demonstrating that grouped stelae commemorated the real births, accessions, marriages, and conquests of mortal Maya rulers.',
      longSections: [
        {
          heading: 'From Architectural Drafting to Petén Jungle Expeditions',
          paragraphs: [
            'Born in Tomsk, Siberia, in 1909 and raised in Pennsylvania, Tatiana Proskouriakoff graduated in architecture from Pennsylvania State University in 1930 during the height of the Great Depression. Volunteering as a draftsman at the University of Pennsylvania Museum, she caught the eye of Linton Satterthwaite, who invited her to Piedras Negras on the Usumacinta River in Guatemala (1936–1937).',
            'Measuring tumbled masonry mounds through dense rainforest canopy, she produced extraordinarily accurate perspective restoration drawings showing multi-level acropolis courtyards, corbelled-vault temples, ballcourts, and stela plazas as living civic architecture rather than overgrown ruins.'
          ],
        },
        {
          heading: 'Stela Seriation & the 1960 Decipherment Breakthrough',
          paragraphs: [
            'Joining the Carnegie Institution of Washington under Sylvanus Morley, Proskouriakoff surveyed Copán (Honduras), Chichén Itzá, and Mayapán, assembling An Album of Maya Architecture (1946) and A Study of Classic Maya Sculpture (1950)—systematically dating unprovenanced carvings by drapery folds, sandal ties, and headdress motifs.',
            'Returning closely to the sequential stelae set in front of specific temples at Piedras Negras, she noticed that each architectural group spanned roughly an average human lifetime (56–64 years), beginning with a carved "toothache" glyph paired with a seated ruler emerging in a sky-niche, preceded by an "upended frog" glyph roughly twenty to thirty years earlier. In 1960 she proved those glyphs recorded real royal Births and Accessions—unlocking Classic Maya political history.'
          ],
          bullets: [
            'Identified key dynastic verbs including birth ("upended frog"), accession ("toothache"), and military capture',
            'Reconstructed full architectural elevations for Piedras Negras, Copán, Uaxactún, and Chichén Itzá',
            'Later cataloged hundreds of carved Cenote of Sacrifice jade artifacts at the Harvard Peabody Museum',
          ],
        },
        {
          heading: 'Legacy Across Epigraphy & Art Conservation',
          paragraphs: [
            'Alongside Yuri Knorozov’s phonetic discoveries, Proskouriakoff’s structural breakthrough turned Maya archaeology into historical anthropology, enabling epigraphers to reconstruct complete dynastic biographies at Palenque, Tikal, Yaxchilán, and Quiriguá.',
            'Awarded the Alfred Vincent Kidder Medal and Guatemala’s Order of the Quetzal, she remains honored in Guatemala’s Plaza of Maya Epigraphers and buried atop the Piedras Negras acropolis she helped make legible to the world.'
          ],
        },
      ],
      projectHistory: [
        '1936–1938: Executed measured architectural restoration panoramas of Piedras Negras and Copán acropolis courtyards.',
        '1944–1958: Surveyed Yaxchilán, Bonampak, and Mayapán while publishing stylistic seriation chronologies for Classic Maya sculpture.',
        '1960–1964: Published her landmark Piedras Negras and Yaxchilán dynastic papers proving Maya stelae recorded royal historical lives.',
        '1974: Published catalog and technical reconstruction of sacred carved jades recovered from Chichén Itzá’s Cenote of Sacrifice.',
      ],
      keyPublications: [
        'An Album of Maya Architecture (Carnegie Institution, 1946)',
        'A Study of Classic Maya Sculpture (Carnegie Institution, 1950)',
        'Historical Implications of a Pattern of Dates at Piedras Negras, Guatemala (American Antiquity, 1960)',
        'Historical Data in the Inscriptions of Yaxchilan (Estudios de Cultura Maya, 1963–1964)',
        'Jades from the Cenote of Sacrifice, Chichen Itza, Yucatan (Peabody Museum, 1974)',
      ],
    },
    {
      id: 'howard-carter',
      name: 'Howard Carter',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1874 – 1939 · Egyptologist & Conservation Draftsman',
      affiliation: 'Egypt Exploration Fund / Carnarvon Theban Expedition',
      region: 'Upper Egypt (Thebes & Valley of the Kings)',
      landmarkProject: 'Ten-Year Systematic Excavation & Conservation of Tomb KV62 (Tutankhamun)',
      imageSrc: IMAGES.heroSanctuary,
      imageAlt: 'Classical carved limestone sanctuary walls illuminated in warm sunlight',
      summary:
        'Master epigraphic draftsman at Beni Hasan, Amarna, and Deir el-Bahari who directed the ten-year systematic excavation, photography, and laboratory conservation of Tomb KV62.',
      historicalSignificance:
        'While remembered popularly for peering into Tutankhamun’s sealed burial chamber in November 1922, Carter’s enduring professional legacy lies in patience and conservation engineering. Refusing to empty the crowded chambers hastily, he halted field clearance whenever delicate organic textiles, gilded wood, or ivory inlays risked crumbling upon exposure to dry desert air—converting neighboring Tomb KV15 into the first dedicated field conservation laboratory in Egyptology.',
      longSections: [
        {
          heading: 'Apprenticeship Under Flinders Petrie & Epigraphic Copying',
          paragraphs: [
            'Trained in watercolor illustration by his father, animal painter Samuel John Carter, Howard Carter first traveled to Egypt in 1891 at age seventeen as an Egypt Exploration Fund tracer copying wall reliefs at Beni Hasan.',
            'Joining W. M. Flinders Petrie at Tell el-Amarna in 1892, Carter absorbed systematic pottery typology and excavation discipline before spending six meticulous years recording every painted limestone wall relief of Hatshepsut’s mortuary temple at Deir el-Bahari alongside Édouard Naville.'
          ],
        },
        {
          heading: 'Chief Inspector & Grid Clearance of the Valley of the Kings',
          paragraphs: [
            'Appointed Chief Inspector of Antiquities for Upper Egypt in 1899, Carter installed electric lighting in royal tombs, secured iron gates against looting, and supervised royal clearance projects. Teaming later with George Herbert, 5th Earl of Carnarvon, Carter abandoned haphazard trenching in favor of clearing the Valley floor down to bedrock sector by sector.',
            'After five frustrating seasons of moving tens of thousands of tons of ancient limestone chippings beneath Ramesside workmen’s huts, his crew uncovered the first rock-cut step of Tomb KV62 on November 4, 1922.'
          ],
          bullets: [
            'Assembled an international specialist team including photographer Harry Burton, chemist Alfred Lucas, and Metropolitan Museum conservators Arthur Mace and Alan Gardiner',
            'Photographed every object in situ with numbered scale cards before lifting a single item',
            'Stabilized fragile gilded shrines and beaded garments with controlled hot paraffin wax and consolidants inside Tomb KV15',
          ],
        },
        {
          heading: 'Ten Years of Archival Indexing & Object Conservation (1922–1932)',
          paragraphs: [
            'Removing, treating, cataloging, and safely crating 5,398 objects for river transport to Cairo took an entire decade. Carter wrote detailed physical description index cards, cross-section measurements, and linen/wood grain sketches for every artifact—creating an archival record still consulted daily by modern specialists re-examining Tomb KV62 textiles, metallurgy, and chariot joinery.'
          ],
        },
      ],
      projectHistory: [
        '1891–1899: Epigraphic draftsman at Beni Hasan, Tell el-Amarna, and Hatshepsut’s Temple at Deir el-Bahari.',
        '1899–1905: Chief Inspector of Antiquities for Upper Egypt, modernizing site protection across Thebes and Nubia.',
        '1917–1922: Conducted exhaustive bedrock-level grid clearance across the central Valley of the Kings.',
        '1922–1932: Directed the ten-year systematic excavation, photography, chemical conservation, and cataloging of 5,398 artifacts in Tomb KV62.',
      ],
      keyPublications: [
        'Five Years’ Explorations at Thebes (with Lord Carnarvon, 1912)',
        'The Tomb of Tut.ankh.Amen, Vols. I–III (London: Cassell, 1923–1933)',
        'KV62 Complete Object Card Archive (Griffith Institute, Oxford)',
      ],
    },
    {
      id: 'gertrude-bell',
      name: 'Gertrude Bell',
      eraCategory: 'Historical Pioneer',
      datesOrRole: '1868 – 1926 · Architectural Surveyor & Heritage Founder',
      affiliation: 'Directorate of Antiquities, Baghdad / Royal Geographical Society',
      region: 'Syria, Anatolia & Mesopotamia',
      landmarkProject: 'Binbirkilise, Al-Ukhaidir Fortress Survey & Founding of the Iraq Museum',
      imageSrc: IMAGES.heroForum,
      imageAlt: 'Ancient stone colonnade and excavated plaza structures',
      summary:
        'Measured, photographed, and published early Byzantine churches and Abbasid desert palaces across Anatolia and Mesopotamia before drafting Iraq’s foundational antiquities law and founding the Baghdad Museum.',
      historicalSignificance:
        'At a moment when medieval stone architecture across the Middle East was barely documented outside classical Greek and Roman sites, Gertrude Bell crossed deserts with glass-plate cameras, measuring chains, and surveying transits to create exact ground plans and structural elevations of churches and early Islamic fortresses—many of which were severely damaged later in the twentieth century, leaving her archive as their primary surviving record.',
      longSections: [
        {
          heading: 'Surveying Anatolia & Mesopotamia’s Forgotten Stone Architecture',
          paragraphs: [
            'After earning first-class honors in Modern History at Oxford and mastering Arabic, Persian, and Turkish, Gertrude Bell began systematic architectural journeys across Syria, Anatolia, and Mesopotamia from 1905 onward.',
            'In 1907 she joined Sir William Ramsay in south-central Anatolia to document Binbirkilise ("The Thousand and One Churches") on Karadağ, crawling over collapsed basalt vaults to draw ground plans, masonry cross-sections, and apse inscriptions from early Christian basilicas.'
          ],
        },
        {
          heading: 'Al-Ukhaidir Palace-Fortress & Glass-Plate Archives (1909–1911)',
          paragraphs: [
            'Venturing deep into the desert southwest of Karbala in 1909, Bell produced the first complete architectural survey of the towering eighth-century Abbasid palace-fortress of Al-Ukhaidir—mapping its triple-tiered blind arcades, ribbed groin vaults, and defensive bastions on foot before publishing Palace and Mosque at Ukhaidir (1914).',
            'Her meticulous field notebooks and more than 7,000 glass-plate negatives preserved precise architectural evidence of Samaritan, Roman, Byzantine, Sasanian, and early Islamic monuments from Damascus to Samarra and Assur.'
          ],
          bullets: [
            'Documented early Christian stone architecture across Binbirkilise and the Tur Abdin plateau',
            'Produced first comprehensive measured structural elevations of Al-Ukhaidir and Sasanian vaulted halls',
            'Created over 7,000 archival field photographs and measured architectural plans now held at Newcastle University',
          ],
        },
        {
          heading: 'Drafting Antiquities Law & Founding the Iraq Museum (1923–1926)',
          paragraphs: [
            'Appointed Honorary Director of Antiquities in Baghdad in 1922, Bell authored the landmark 1924 Antiquities Law ensuring that half of all scientifically excavated finds—and every unique masterpiece—remained permanently in the host country rather than leaving automatically for European or North American museums.',
            'Working personally alongside Leonard Woolley’s expedition at Ur and excavators at Kish, she curated galleries inside a former Baghdad barracks, opening the Baghdad Archaeological Museum (today the Iraq Museum) shortly before her death in 1926.'
          ],
        },
      ],
      projectHistory: [
        '1905–1907: Documented Roman, Byzantine, and Umayyad desert monuments across Syria and Anatolia (Binbirkilise).',
        '1909–1911: Executed the first comprehensive measured architectural elevation and survey of the Abbasid fortress of Al-Ukhaidir.',
        '1922–1926: Served as Honorary Director of Antiquities in Iraq, drafting national heritage protection law and founding the Baghdad Archaeological Museum.',
      ],
      keyPublications: [
        'The Desert and the Sown (1907)',
        'The Thousand and One Churches (with Sir William M. Ramsay, 1909)',
        'Amurath to Amurath (1911)',
        'Palace and Mosque at Ukhaidir: A Study in Early Mohammadan Architecture (1914)',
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
      longSections: [
        {
          heading: 'Underwater Geophysics & Roman Hydraulic Concrete Engineering',
          paragraphs: [
            'Directing collaborative underwater and terrestrial trenches at Corinth’s western harbor of Lechaion, Dr. Antonios Georgiou oversees a multidisciplinary team of maritime archaeologists, geoarchaeologists, and coastal surveyors.',
            'Their investigations reveal how imperial Roman engineers sunk wooden cofferdams into soft coastal sediments, poured hydraulic pozzolana mortar mixes directly underwater, and lined inner basins with massive ashlar limestone quays capable of berthing deep-draft grain carriers.'
          ],
        },
        {
          heading: 'Sediment Coring & Late Antique Maritime Trade',
          paragraphs: [
            'Extracting continuous 6-meter sediment cores across the ancient inner lagoons enables the team to date Roman dredging campaigns through radiocarbon samples, olive pits, and pottery fragments embedded inside anaerobic silt—tracing commercial networks stretching from Tunisia and Egypt across the Ionian and Aegean seas.'
          ],
        },
      ],
      projectHistory: [
        '2021–2024: Directed marine magnetometry sweeps mapping 420 meters of submerged Roman quay infrastructure at Lechaion.',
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
      longSections: [
        {
          heading: 'Unlocking Prehistoric Diet Inside Unwashed Ceramic Pores',
          paragraphs: [
            'Working at the vast Copper Age ditched enclosure of Porto Torrão in southern Portugal’s Alentejo interior, Dr. Tiago Ferreira redesigned field handling protocols so perforated coarse-ware bowls ("cheese strainers") are lifted cleanly in foil without washing.',
            'Back in the analytical laboratory, micro-drilled ceramic powder yields trapped lipid molecules dating back nearly five millennia. Using gas chromatography-combustion-isotope ratio mass spectrometry (GC-C-IRMS), his team measures carbon-13 ratios between palmitic and stearic fatty acids to separate milk dairy processing cleanly from carcass cooking fats.'
          ],
        },
      ],
      projectHistory: [
        '2022–2024: Conducted sealed-floor stratigraphic excavations across Copper Age enclosure ditches at Porto Torrão.',
        '2025–2026: Completed GC-C-IRMS lipid residue sampling of 74 perforated ceramic vessels alongside Uppsala Archaeometry Lab.',
      ],
      keyPublications: [
        'Hidden Milk: Chalcolithic Dairying in Alentejo (2026)',
        'Ceramic Function in Copper Age Iberia (2024)',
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
      extendedDetail:
        'Following preliminary organization in Boston in 1879 by Charles Eliot Norton, formal chartering established the Institute’s mandate to support overseas schools in Athens, Rome, and Jerusalem while organizing local public societies across North America.',
    },
    {
      id: 'hist-1885',
      year: '1885',
      title: 'Launch of the American Journal of Archaeology',
      description:
        'Inauguration of North America’s premier peer-reviewed journal for Mediterranean, Near Eastern, and Classical architectural and artifact scholarship.',
      extendedDetail:
        'For over 140 uninterrupted volumes, the AJA has set international standards for stratigraphic excavation reports, epigraphic corpora, museum gallery reviews, and scholarly critiques.',
    },
    {
      id: 'hist-1907',
      year: '1907',
      title: 'Endowment of the Norton Memorial Lectures',
      description:
        'Creation of a nationwide network of local societies bringing active excavation directors directly to university campuses and community museums.',
      extendedDetail:
        'Established in honor of founding president Charles Eliot Norton, the national lecture program connects active archaeological directors with over one hundred regional chapters each academic year.',
    },
    {
      id: 'hist-1952',
      year: '1952',
      title: 'Adoption of Modern Stratigraphic Standards',
      description:
        'Following Dame Kathleen Kenyon’s breakthrough vertical-balk excavations at Jericho, North American and international field schools standardize micro-stratigraphic recording.',
      extendedDetail:
        'By insisting that pottery, carbon samples, and small finds remain strictly keyed to sealed soil strata visible in standing section balks, mid-century expeditions eliminated chronological mixing.',
    },
    {
      id: 'hist-1970',
      year: '1970',
      title: 'UNESCO Provenance & Anti-Looting Charter',
      description:
        'Editorial boards codify strict provenance rules barring the initial publication of undocumented antiquities and strengthening collaboration with host ministries.',
      extendedDetail:
        'In alignment with the 1970 UNESCO Convention, scholarly publications uphold strict documented export histories and pre-fieldwork consultation with host countries and descendant communities.',
    },
    {
      id: 'hist-2026',
      year: '2026',
      title: 'Digital LiDAR Rescue & Heritage Conservation Grants',
      description:
        'Launch of the $500,000 Carpenter-Lancaster Fellowships alongside emergency structural stone stabilization and coastal LiDAR rescue documentation.',
      extendedDetail:
        'Contemporary field initiatives unite coastal geoarchaeology, non-destructive organic chemistry, and structural masonry preservation to safeguard fragile architectural remains for future generations.',
    },
  ],
  events: [
    {
      id: 'corinne-preserving-foundations',
      date: 'December 18, 2026',
      time: '6:00 PM EST',
      type: 'Lecture',
      title: 'Featured Talk: Preserving Ancient Foundations — Structural Stonework Between Past and Present',
      speaker: 'Corinne',
      speakerBio:
        'Heritage and structural stonework specialist examining how classical Mediterranean masonry conservation and contemporary load-path engineering work together.',
      speakerAffiliation: 'Archaeological & Heritage Spotlight Series',
      location: 'Society Auditorium & Livestream (Boston / Monaco Correspondence)',
      cityLabel: 'Keynote Feature',
      abstract:
        'Designed for AIA local society gatherings, heritage symposia, and public archaeology programming, Corinne’s keynote explores how lessons from classical stone construction inform today’s high-precision architectural and site stabilization work.',
      longSections: CORINNE_LONG_SECTIONS,
      qaItems: CORINNE_QA_ITEMS,
      recommendedReading:
        'Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft (2026).',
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
        'Drawing on bone harpoons, cactus-spine and copper fishhooks, reed watercraft, and El Médano / Izcuña ravine rock art, Dr. Benjamín Ballester examines how Atacama maritime toolkits acted as relational devices in deep-sea hunting of whales, swordfish, and sharks.',
      recommendedReading: 'Ballester, B. "Harpoons of the Atacama." Latin American Antiquity (2024).',
      externalUrl:
        'https://www.archaeological.org/event/the-art-of-marine-hunting-and-fishing-among-the-indigenous-peoples-of-the-atacama-coast-northern-chile/',
    },
    {
      id: 'artsthursdays-harvard',
      date: 'December 10, 2026',
      time: '5:00 PM – 9:00 PM EST',
      type: 'Symposium',
      title: 'ArtsThursdays at the Harvard Museum of the Ancient Near East',
      speaker: 'Harvard Museum of the Ancient Near East Curators',
      speakerBio: 'Public evening galleries, ancient board-game programs, and augmented-reality exhibitions.',
      speakerAffiliation: 'Harvard Museum of the Ancient Near East',
      location: '6 Divinity Ave, Cambridge, MA',
      cityLabel: 'Cambridge, MA',
      abstract:
        'Free public evening exploration of multi-floor Near Eastern and Mediterranean galleries featuring Egypt Eternal, From Stone to Silicone: Recasting Mesopotamian Monuments, and Mediterranean Marketplaces.',
      recommendedReading: 'Harvard Museum of the Ancient Near East Exhibition Guide.',
      externalUrl:
        'https://www.archaeological.org/event/artsthursdays-at-the-harvard-museum-of-the-ancient-near-east/',
    },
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
        'A documentary film screening and live Q&A examining musket-ball impact trajectories, redoubt earthwork trenches, and 18th-century Charlestown household foundations.',
      recommendedReading: 'Bagley, J. "Excavating Revolutionary Charlestown." Field Monograph Series (2025).',
      externalUrl:
        'https://www.archaeological.org/event/archaeology-hour-screening-an-archaeology-of-the-battle-of-bunker-hill/',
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
        'New Luwian hieroglyphic stele discoveries near the 120-hectare mound of Türkmen-Karahöyük point to a previously unrecognized Neo-Hittite kingdom flourishing during the 8th century BCE.',
      recommendedReading: 'Osborne, J. et al. "Türkmen-Karahöyük Survey." Anatolian Studies (2025).',
      externalUrl:
        'https://www.archaeological.org/event/reconsidering-the-rise-of-a-newly-discovered-iron-age-kingdom-in-anatolia-great-king-hartapu-and-the-turkmen-karahoyuk-archaeological-project/',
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
        'How preserved tin provisions, wool textile fragments, sextant cases, and stone cairn records across the Arctic Archipelago illuminate early polar expedition routes.',
      recommendedReading: 'Vance, M. "Cairn Epigraphy and Arctic Provisioning." Polar Record (2025).',
      externalUrl:
        'https://www.archaeological.org/event/zoom-lecture-evidence-of-the-great-polar-expeditions/',
    },
  ],
  magazineIssue: {
    issueTitle: 'November / December 2026 — Volume 79, Number 6',
    editorNote:
      'Published continuously for more than 75 years, Archaeology Magazine brings verified field research from excavation trenches across every continent directly to curious readers.',
    coverImageSrc: IMAGES.andeanMasonry,
    coverSummary:
      'Stone & Permanence spotlighting specialist Corinne on Mediterranean stonework, plus A Tomb of One’s Own, Night of the Dangerous Dead, Herculean Hilarity, and Fit for a Caliph.',
    externalUrl: 'https://archaeology.org/issues/november-december-2026/',
    features: [
      {
        id: 'mag-stone-and-permanence',
        department: 'Society & Heritage Feature',
        pageRange: 'pp. 16–23',
        title: 'Stone & Permanence: Preserving Mediterranean Stonework, Structural Heritage, and Monumental Craft',
        byline: 'Speaker & Specialist Spotlight: Corinne · Archaeological & Heritage Spotlight Series',
        summary:
          'When classical stonework or historic masonry is exposed to salt air, coastal humidity, thermal expansion, and decades of load stress, specialist Corinne examines how modern structural stabilization and classical stone craftsmanship intersect across Mediterranean ruins and Monaco stonework.',
        imageSrc: IMAGES.corinnePortrait,
        imageAlt: 'Corinne in tailored speaker attire standing in front of sunlit classical Mediterranean limestone arches',
        imageCaption:
          'Speaker & Specialist Spotlight: Corinne — Preserving Mediterranean stonework, structural heritage, and monumental craft.',
        body: [
          'When classical stonework or historic masonry is exposed to salt air, coastal humidity, thermal expansion, and decades of load stress, the difference between lasting preservation and gradual erosion often comes down to structural discipline.',
        ],
        longSections: CORINNE_LONG_SECTIONS,
        qaItems: CORINNE_QA_ITEMS,
      },
      {
        id: 'mag-tomb-of-ones-own',
        department: 'Cover Feature · Upper Egypt',
        pageRange: 'Nov / Dec 2026',
        title: 'A Tomb of One’s Own',
        byline: 'Archaeology Magazine · November / December 2026 Issue',
        summary:
          'Read the full illustrated feature on Archaeology.org examining royal and private New Kingdom burial architecture.',
        body: ['Redirects directly to the verified full article on Archaeology.org.'],
        externalUrl: 'https://archaeology.org/issues/november-december-2026/features/a-tomb-of-ones-own/',
      },
      {
        id: 'mag-dangerous-dead',
        department: 'Digs & Discoveries · Europe',
        pageRange: 'Nov / Dec 2026',
        title: 'Night of the Dangerous Dead',
        byline: 'Archaeology Magazine · November / December 2026 Issue',
        summary:
          'Forensic bioarchaeology and isotopic studies investigating medieval deviant burials across Central Europe.',
        body: ['Redirects directly to the verified full article on Archaeology.org.'],
        externalUrl: 'https://archaeology.org/issues/november-december-2026/digs-discoveries/night-of-the-dangerous-dead/',
      },
      {
        id: 'mag-herculean-hilarity',
        department: 'Digs & Discoveries · Classical Art',
        pageRange: 'Nov / Dec 2026',
        title: 'Herculean Hilarity',
        byline: 'Archaeology Magazine · November / December 2026 Issue',
        summary:
          'How Greek vase painters poked visual fun at mythic heroes across symposium vessels.',
        body: ['Redirects directly to the verified full article on Archaeology.org.'],
        externalUrl: 'https://archaeology.org/issues/november-december-2026/digs-discoveries/herculean-hilarity/',
      },
      {
        id: 'mag-fit-for-caliph',
        department: 'Digs & Discoveries · Near East',
        pageRange: 'Nov / Dec 2026',
        title: 'Fit for a Caliph',
        byline: 'Archaeology Magazine · November / December 2026 Issue',
        summary:
          'New excavation findings illuminating early Islamic courtly craft and desert palace architecture.',
        body: ['Redirects directly to the verified full article on Archaeology.org.'],
        externalUrl: 'https://archaeology.org/issues/november-december-2026/digs-discoveries/fit-for-a-caliph/',
      },
      {
        id: 'mag-kingdom-of-fortresses',
        department: 'Feature',
        pageRange: 'Nov / Dec 2026',
        title: 'Kingdom of Fortresses',
        byline: 'Archaeology Magazine · November / December 2026 Issue',
        summary:
          'Surveying ancient frontier citadel networks and stone defensive engineering.',
        body: ['Redirects directly to the verified full article on Archaeology.org.'],
        externalUrl: 'https://archaeology.org/issues/november-december-2026/features/kingdom-of-fortresses/',
      },
    ],
  },
  journalCard: {
    summary:
      'The AJA has set the standard for peer-reviewed scholarship in Mediterranean, Near Eastern, and Classical archaeology since 1885.',
    issueNote:
      'Explore open-access articles, museum gallery reviews, book critiques, and the full archival catalog directly at AJAOnline.org.',
    imageSrc: IMAGES.romanRelief,
    externalUrl: 'https://www.ajaonline.org/',
  },
  archiveRecords: [
    {
      id: 'aja-open-access',
      publication: 'American Journal of Archaeology',
      volume: 'Open Access & Archival Catalog',
      year: 2026,
      region: 'Mediterranean',
      title: 'AJA Open-Access Field Reports, Articles & Museum Reviews',
      authors: 'Editorial Board, American Journal of Archaeology',
      openAccess: true,
      abstract: 'Complete archival index, open-access field reports, and peer-reviewed studies hosted on AJAOnline.org.',
      keyData: 'Volumes 1 (1885) – Present',
      citation: 'American Journal of Archaeology. Archaeological Institute of America.',
      externalUrl: 'https://www.ajaonline.org/access/',
    },
    {
      id: 'aja-museum-reviews',
      publication: 'American Journal of Archaeology',
      volume: 'Museum & Exhibition Critiques',
      year: 2026,
      region: 'Mediterranean',
      title: 'AJA Museum & Exhibition Reviews',
      authors: 'AJA Review Editors',
      openAccess: true,
      abstract: 'Scholarly critiques of Mediterranean and Ancient Near Eastern museum installations worldwide.',
      keyData: 'Peer-Reviewed Exhibition Reviews',
      citation: 'American Journal of Archaeology Exhibition Reviews.',
      externalUrl: 'https://www.ajaonline.org/exhibits/',
    },
    {
      id: 'arch-nov-dec-2026',
      publication: 'Archaeology Magazine',
      volume: 'Vol. 79, No. 6 · Nov/Dec 2026',
      year: 2026,
      region: 'Egypt & Near East',
      title: 'November / December 2026 Complete Issue on Archaeology.org',
      authors: 'Editors of Archaeology Magazine',
      openAccess: false,
      abstract: 'Full print and digital table of contents, cover stories, digs & discoveries, and interactive world news.',
      keyData: 'Archaeology Magazine Current Issue',
      citation: 'Archaeology Magazine, Vol. 79, No. 6 (November/December 2026).',
      externalUrl: 'https://archaeology.org/issues/november-december-2026/',
    },
    {
      id: 'arch-digital-archive',
      publication: 'Archaeology Magazine',
      volume: '1948 – Present Digital Archive',
      year: 2026,
      region: 'North America',
      title: 'Official Archaeology Magazine Archive Portal',
      authors: 'Archaeological Institute of America',
      openAccess: false,
      abstract: 'Search back issues, feature essays, and field portfolios spanning more than 75 years of publication.',
      keyData: '1948 – Present Digital Archive',
      citation: 'Archaeological Institute of America. Archaeology Magazine Archive.',
      externalUrl: 'https://www.archaeological.org/archaeology-archive/',
    },
  ],
  fieldSchool: {
    seasonLabel: '2027 Field Season',
    title: 'Archaeological Fieldwork Opportunities Bulletin (AFOB)',
    subtitle: 'International Field Schools, Excavations & Conservation Workshops',
    description:
      'Browse vetted global field schools in stratigraphic excavation, Roman mosaic conservation, underwater coastal survey, GIS mapping, and osteoarchaeology listed through the official AIA directory.',
    footerNote:
      'Prehistory, Graeco-Roman Antiquity, Middle Ages & Modern heritage conservation workshops.',
    imageSrc: IMAGES.excavationTeam,
    imageAlt: 'Field school students and directors seated together at an excavation site',
    externalUrl: 'https://www.archaeological.org/programs/professionals/fieldwork/afob/',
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
      subtitle: 'Chartered 1884 · Archaeological Institute of America Portal',
      title: 'Who We Are & Institutional Mission',
      externalUrl: 'https://www.archaeological.org/about/',
      intro:
        'Founded in 1884, the Institute advances archaeological awareness, education, fieldwork, site preservation, publication, and public outreach across North America and around the world.',
      sections: [
        {
          heading: 'Core Mandate & 1884 Charter',
          body: 'We promote open scientific inquiry into the human past while partnering directly with local museums, universities, and descendant communities to safeguard vulnerable cultural sites from looting, climate erosion, and unassessed development.',
        },
        {
          heading: 'Network & Governance',
          body: 'Guided by an elected Governing Board and specialized standing committees overseeing publications, research fellowships, site preservation, and 108 affiliated local societies.',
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
      title: 'Research Grants, Fellowships & Awards',
      externalUrl: 'https://www.archaeological.org/programs/professionals/grants-awards/',
      intro:
        'Each year, competitive stipends are distributed to field directors, graduate researchers, conservation labs, and regional outreach educators.',
      sections: [
        {
          heading: 'Active Fellowship & Grant Programs (2026–2027)',
          body: 'Applications are evaluated through peer review by the Standing Committee on Research Grants.',
          items: [
            'Carpenter-Lancaster Mediterranean Fieldwork Fellowships ($500,000 endowment supporting Italy and Greece)',
            'Jane C. Waldbaum Archaeological Field School Scholarships ($2,000 stipends for undergraduate/MA students)',
            'Olivia James Traveling Fellowship (Aegean & Near Eastern research)',
            'Society Outreach Grants (Local K–12 and museum public programming)',
          ],
        },
      ],
    },
    preservation: {
      id: 'preservation',
      subtitle: 'Site Conservation & Heritage Protection',
      title: 'Site Preservation & Cultural Heritage Protection',
      externalUrl: 'https://www.archaeological.org/programs/public/site-preservation/',
      intro:
        'Our Site Preservation Program pairs physical site conservation with community-led stewardship so endangered monuments survive for future generations.',
      sections: [
        {
          heading: 'Preservation Priorities',
          body: 'Grants fund practical stabilization, structural drainage remediation, protective roofing, and emergency documentation.',
          items: [
            'Structural stonework and ancient foundation stabilization across coastal Mediterranean monuments',
            'Roman Mosaic & Plaster Conservation Workshops',
            'Community Heritage Education & Anti-Looting Advocacy',
          ],
        },
      ],
    },
    financials: {
      id: 'financials',
      subtitle: 'Fiscal Year 2026 Independent Audit & Stewardship',
      title: 'Audited Financial Reports & Institutional Stewardship',
      intro:
        'As a publicly supported 501(c)(3) nonprofit archaeological institute, our financial records are audited annually by an independent certified public accounting firm and reviewed by the Governing Audit Committee.',
      sections: [
        {
          heading: 'Program Expense Allocation (FY 2026)',
          body: 'Over 90% of annual expenditures go directly into fieldwork grants, peer-reviewed publications, site conservation, and public lecture series—ensuring donor endowments and local society support deliver measurable protection for cultural heritage.',
          items: [
            '64.2% — Excavation Grants, Fellowships & Site Preservation Programs',
            '26.8% — Peer-Reviewed Journals, Archaeology Magazine & Free Public Lectures',
            '9.0% — General Administration & Endowment Management',
          ],
        },
        {
          heading: 'Endowment Accountability & Public Filings',
          body: 'Restricted endowments—including fellowship funds, lecture endowments, and rapid-response conservation reserves—are audited individually for spending-rule compliance. Complete audited statements and IRS Form 990 filings are available upon request from northamerica@archaeologist.com or by calling 867-988-1524.',
        },
      ],
    },
    ethics: {
      id: 'ethics',
      subtitle: 'Governing Council Standards & Provenance',
      title: 'Code of Ethics & Governance Policies',
      externalUrl: 'https://www.archaeological.org/about/governance/policies/',
      intro:
        'Trusted archaeology depends on rigorous provenance accountability, respect for descendant communities, and transparent publication of primary excavation data.',
      sections: [
        {
          heading: '1970 UNESCO Convention & Publication Policy',
          body: 'All affiliated scholarly publications uphold documented export histories prior to November 17, 1970 and oppose commercial antiquities trafficking.',
        },
      ],
    },
  },
};
