import type {
  CommunityPost,
  Dispatch,
  MassOrganization,
  MemberProfile,
  MobilizationEvent,
  NewsletterIssue,
} from '../types';

export const ASSET_IMAGES = {
  memberAvatar: '/src/assets/images/member_avatar_vishwas_1796812228694.jpg',
  workersRally: '/src/assets/images/dispatch_workers_rally_1796812230860.jpg',
  liberationCover: '/src/assets/images/liberation_issue_cover_1796812230550.jpg',
  mlUpdateCover: '/src/assets/images/ml_update_cover_1796812233448.jpg',
  campusStudy: '/src/assets/images/community_ground_report_1796812230971.jpg',
} as const;

export const STATE_UNITS: Record<string, { code: string; districts: string[] }> = {
  Karnataka: {
    code: 'KA',
    districts: [
      'Bengaluru District Committee',
      'Kolar District Committee',
      'Ballari District Committee',
      'Mysuru District Committee',
    ],
  },
  Bihar: {
    code: 'BR',
    districts: [
      'Patna Mahanagar Committee',
      'Bhojpur District Committee',
      'Siwan District Committee',
      'Jehanabad District Committee',
    ],
  },
  Delhi: {
    code: 'DL',
    districts: [
      'New Delhi Central Committee Unit',
      'North Campus & Civil Lines Unit',
      'Okhla Industrial Area Committee',
    ],
  },
  'West Bengal': {
    code: 'WB',
    districts: [
      'Kolkata District Committee',
      'Bardhaman District Committee',
      'Nadia District Committee',
    ],
  },
  'Tamil Nadu': {
    code: 'TN',
    districts: [
      'Chennai District Committee',
      'Coimbatore Industrial Unit',
      'Thanjavur District Committee',
    ],
  },
  Jharkhand: {
    code: 'JH',
    districts: [
      'Ranchi District Committee',
      'Giridih District Committee',
      'Koderma District Committee',
    ],
  },
  'Uttar Pradesh': {
    code: 'UP',
    districts: [
      'Lucknow District Committee',
      'Varanasi District Committee',
      'Ghazipur District Committee',
    ],
  },
};

export const DEMO_MEMBER: MemberProfile = {
  fullName: 'Com. Vishwas Srinivas',
  membershipId: 'CPIML-KA-2026-04829',
  state: 'Karnataka',
  districtUnit: 'Bengaluru District Committee',
  affiliatedOrgs: ['AISA', 'AICCTU'],
  memberSince: '2022',
  status: 'ACTIVE',
  renewalYear: '2026 RENEWED',
  avatarUrl: ASSET_IMAGES.memberAvatar,
  emergencyUnitContact: 'Karnataka State Committee Office · +91 80 2334 8910',
  branchSecretary: 'Com. Maitreyi Krishnan · Bengaluru Central Branch',
  isGuest: false,
};

export const MASS_ORGANIZATIONS: MassOrganization[] = [
  {
    id: 'AISA',
    shortName: 'AISA',
    fullName: "All India Students' Association",
    wing: 'Student Wing',
    description:
      'Fighting for affordable public higher education, campus democracy, fellowships, and anti-discrimination safeguards across universities.',
    founded: '1990',
    membersCount: '185,000+ Students',
    recentUpdate: 'Nationwide Campus Charter Campaign launched across 42 universities.',
    assetPath: '/assets/orgs/aisa.svg',
  },
  {
    id: 'AIPWA',
    shortName: 'AIPWA',
    fullName: "All India Progressive Women's Association",
    wing: 'Women’s Wing',
    description:
      'Organizing women workers, ASHA and Anganwadi honorarium struggles, gender justice, and resistance against patriarchal violence.',
    founded: '1994',
    membersCount: '240,000+ Members',
    recentUpdate: 'Statewide signature drive demanding statutory minimum wages for scheme workers.',
    assetPath: '/assets/orgs/aipwa.svg',
  },
  {
    id: 'RYA',
    shortName: 'RYA',
    fullName: 'Revolutionary Youth Association',
    wing: 'Youth Wing',
    description:
      'Uniting unemployed and precarious youth for dignified permanent employment, transparent public recruitment, and democratic rights.',
    founded: '1995',
    membersCount: '160,000+ Youth',
    recentUpdate: 'Rozgar Adhikar marches held across 18 district headquarters.',
    assetPath: '/assets/orgs/rya.svg',
  },
  {
    id: 'AICCTU',
    shortName: 'AICCTU',
    fullName: 'All India Central Council of Trade Unions',
    wing: 'Workers & Trade Unions',
    description:
      'Defending permanent jobs, eight-hour workdays, union recognition, and social security for industrial, municipal, and gig workers.',
    founded: '1989',
    membersCount: '820,000+ Workers',
    recentUpdate: 'Pourakarmika regularization and urban gig worker safety charter submitted in Bengaluru.',
    assetPath: '/assets/orgs/aicctu.svg',
  },
  {
    id: 'AIKM',
    shortName: 'AIKM',
    fullName: 'All India Kisan Mahasabha',
    wing: 'Farmers & Peasants',
    description:
      'Advocating legal MSP guarantees, crop procurement reform, debt relief, and tenant farmers’ land security.',
    founded: '1998',
    membersCount: '410,000+ Farmers',
    recentUpdate: 'Mandi procurement monitoring teams deployed across Bhojpur, Rohtas, and Kolar.',
    assetPath: '/assets/orgs/aikm.svg',
  },
  {
    id: 'AIARLA',
    shortName: 'AIARLA',
    fullName: 'All India Agricultural and Rural Labour Association',
    wing: 'Agricultural & Rural Labourers',
    description:
      'Championing 200 days of guaranteed MGNREGA work, ₹600 daily rural wages, homestead land rights, and social dignity.',
    founded: '2003',
    membersCount: '650,000+ Rural Workers',
    recentUpdate: 'Block-level social audit hearings on pending MGNREGA wage arrears completed.',
    assetPath: '/assets/orgs/aiarla.svg',
  },
  {
    id: 'JSM',
    shortName: 'JSM',
    fullName: 'Jan Sanskriti Manch',
    wing: 'Progressive Cultural & Writers’ Front',
    description:
      'Sustaining people’s theatre, street poetry, documentary cinema, and progressive literary journals defending freedom of expression.',
    founded: '1985',
    membersCount: '28,000+ Artists & Writers',
    recentUpdate: 'Winter Street Theatre Festival announced in Patna, Bengaluru, and Kolkata.',
    assetPath: '/assets/orgs/jsm.svg',
  },
  {
    id: 'AILAJ',
    shortName: 'AILAJ',
    fullName: 'All India Lawyers’ Association for Justice',
    wing: 'Legal Solidarity Front',
    description:
      'Constitutional advocacy, legal aid for workers and human rights defenders, and independent fact-finding reports.',
    founded: '2020',
    membersCount: '14,500+ Advocates',
    recentUpdate: 'Fact-finding dossier released on municipal eviction notices and labour court backlogs.',
    assetPath: '/assets/orgs/ailaj.svg',
  },
];

export const INITIAL_DISPATCHES: Dispatch[] = [
  {
    id: 'disp-01',
    code: 'CC-2026-1209',
    category: 'STATEMENT',
    title:
      'Central Committee Calls for Nationwide Solidarity Action for Municipal, Scheme, and Gig Workers',
    excerpt:
      'Calling upon all State Committees and mass fronts to organize joint conventions demanding permanent employment, social security, and repeal of anti-worker labour codes.',
    author: 'Central Committee, CPIML Liberation',
    unit: 'Charu Bhawan, New Delhi',
    publishedAt: '2h ago',
    readTimeMinutes: 5,
    urgent: true,
    imageUrl: ASSET_IMAGES.workersRally,
    imageCaption:
      'Fig. 1 — Workers and civic solidarity rally organized along Hudson Circle towards Freedom Park, Bengaluru.',
    pullQuote:
      'A democracy cannot rest upon contractual insecurity; dignified wages and union rights are the foundation of constitutional citizenship.',
    body: [
      'The Central Committee of the Communist Party of India (Marxist-Leninist) Liberation extends full red salute to sanitation workers, ASHA and Anganwadi workers, factory hands, and app-based platform workers mobilizing across the country for statutory minimum wages and permanent regularization.',
      'Across metropolitan industrial corridors and municipal bodies alike, decades of outsourcing and contractualization have stripped essential workers of job security, pension rights, and workplace safety. While corporate profitability has surged, real household wages for informal and scheme workers have fallen sharply against rising food and housing costs.',
      'In Karnataka, Bihar, Tamil Nadu, and Delhi, joint trade union struggles led alongside AICCTU and AIPWA have shown that united ground mobilization wins tangible concessions—from direct municipal payrolls for Pourakarmikas to timely arrears clearance for rural workers.',
      'The Central Committee calls upon every State Committee, District Committee, and Branch to observe December 18 as All-India Workers’ Rights & Constitutional Solidarity Day through public rallies, factory-gate meetings, and citizens’ conventions.',
    ],
  },
  {
    id: 'disp-02',
    code: 'CC-2026-1207',
    category: 'FACT-FINDING',
    title:
      'Independent Fact-Finding Report on MGNREGA Wage Delays and Digital Attendance Exclusion in Rural Blocks',
    excerpt:
      'Joint AIARLA–AILAJ team documents widespread job-card deletions and delayed muster roll payments across twelve districts, urging immediate offline verification.',
    author: 'Joint Fact-Finding Delegation',
    unit: 'AIARLA & AILAJ Research Desk',
    publishedAt: '6h ago',
    readTimeMinutes: 7,
    pullQuote:
      'When biometric glitches and network failures erase a full week of rural labour, technology becomes an instrument of wage denial.',
    body: [
      'Over a ten-day field survey covering thirty-eight gram panchayats, the joint delegation of the All India Agricultural and Rural Labour Association (AIARLA) and the All India Lawyers’ Association for Justice (AILAJ) interviewed more than 640 rural women and agricultural labourers.',
      'Testimonies consistently highlighted how mandatory app-based attendance uploads in low-connectivity panchayats have caused completed workdays to vanish from official muster rolls without recourse. Over 41% of surveyed families reported waiting more than forty-five days for statutory wage transfers.',
      'The report recommends three immediate corrective measures: restoration of verifiable physical muster rolls alongside digital records, automatic compensation for payments delayed beyond fifteen days, and expansion of guaranteed employment from 100 to 200 days per household at ₹600 per day.',
    ],
  },
  {
    id: 'disp-03',
    code: 'CC-2026-1205',
    category: 'PRESS RELEASE',
    title:
      'Restore Public Higher Education Funding and Withdraw Fee Hikes Across Central and State Universities',
    excerpt:
      'CPIML Liberation supports AISA’s nationwide campus charter demanding filled faculty vacancies, accessible hostels, and timely non-NET and SC/ST scholarships.',
    author: 'Polit Bureau Press Desk',
    unit: 'New Delhi',
    publishedAt: '1d ago',
    readTimeMinutes: 4,
    body: [
      'The sharp contraction in public university grants paired with self-financing loan mandates threatens to push first-generation learners from working-class, Dalit, Adivasi, and rural families out of higher education.',
      'Student delegations organized by AISA across Delhi, Patna, Bengaluru, and Prayagraj have submitted detailed hostel capacity audits showing severe overcrowding alongside unfilled reserved teaching posts.',
      'CPIML Liberation demands immediate release of pending research fellowships, rollback of tuition and mess fee hikes, and democratic restoration of elected student unions across every public campus.',
    ],
  },
  {
    id: 'disp-04',
    code: 'CC-2026-1203',
    category: 'SOLIDARITY',
    title:
      'Red Salute to Women Scheme Workers Continuing Indefinite Sit-In for Statutory Pay and Recognition',
    excerpt:
      'AIPWA and State Party units join district delegations standing with Anganwadi and midday-meal workers demanding worker status and retirement benefits.',
    author: 'Karnataka & Bihar State Committees',
    unit: 'Joint Solidarity Bulletin',
    publishedAt: '2d ago',
    readTimeMinutes: 4,
    body: [
      'Despite forming the backbone of public nutrition, maternal healthcare, and early childhood education, millions of Anganwadi, ASHA, and midday-meal workers continue to be misclassified as "volunteers" receiving meager honorariums.',
      'Party branches across Bengaluru, Patna, Ranchi, and Chennai have opened solidarity kitchens and legal support desks at protest sites. We urge citizens, trade unions, and student groups to stand shoulder to shoulder with these women workers until full recognition as government employees is granted.',
    ],
  },
  {
    id: 'disp-05',
    code: 'CC-2026-1130',
    category: 'STATEMENT',
    title:
      'Guarantee Legal MSP and Complete Procurement Before Distress Sales Deepen Agrarian Indebtedness',
    excerpt:
      'All India Kisan Mahasabha warns of acute paddy and cotton price shortfalls in regulated mandis, demanding universal C2+50% procurement guarantees.',
    author: 'Agrarian Policy Sub-Committee',
    unit: 'Central Committee',
    publishedAt: '4d ago',
    readTimeMinutes: 6,
    body: [
      'Input costs for seeds, diesel, and fertilizers have climbed steeply over the past four harvest cycles while mandi procurement centers open late or impose arbitrary moisture deductions.',
      'Small peasants and tenant cultivators—often excluded from institutional credit due to lack of formal land tenancy records—are forced to borrow at predatory rates. Enacting a legally binding Minimum Support Price based on the Swaminathan C2+50% formula remains urgent and non-negotiable.',
    ],
  },
];

export const NEWSLETTER_ISSUES: NewsletterIssue[] = [
  {
    id: 'mlu-2026-49',
    publication: 'ml-update',
    issueNumber: 'Vol. 29 · No. 49',
    volumeLabel: 'Weekly Organ of CPIML',
    dateLabel: 'Dec 3 – Dec 9, 2026',
    title: 'Organizing the Precarious City: Lessons from Bengaluru and Delhi',
    subtitle:
      'How municipal workers, platform riders, and neighbourhood branches are forging urban class solidarity.',
    featured: true,
    coverImage: ASSET_IMAGES.mlUpdateCover,
    readTimeMinutes: 12,
    highlights: [
      'Cover Feature: Direct Payroll Victory & Next Phase for Pourakarmikas',
      'Rural Dispatch: Banyan-Tree Gram Sabhas Reviewing MGNREGA Arrears',
      'Campus Notes: Fighting Hostel Privatization from JNU to Bengaluru',
      'International Solidarity: Trade Union Resistance Against Austerity',
    ],
    leadArticle: {
      heading: 'Organizing the Precarious City: From Factory Gates to Platform Algorithms',
      author: 'Editorial Board, ML Update',
      pullQuote:
        'When workplaces scatter across gig apps and subcontracted wards, neighbourhood branches become the anchor of collective bargaining.',
      paragraphs: [
        'For generations, industrial trade unionism drew strength from the physical concentration of thousands of workers at a single factory gate. Today’s metropolitan workforce—spanning civic sanitation teams, garment clusters, warehouse pickers, and app-based delivery fleets—is deliberately fragmented across layers of contractors and opaque algorithmic dispatch systems.',
        'Yet field reports from Bengaluru’s industrial belt, Okhla in Delhi, and Chennai’s Sriperumbudur corridor demonstrate that fragmentation is not invincibility. By pairing workplace committees with residential basti branches, AICCTU and CPIML cadres have rebuilt durable worker assemblies that survive contractor retaliation.',
        'This week’s ML Update chronicles three ground-level models: cooperative legal clinics run with AILAJ, women-led neighbourhood solidarity funds coordinated through AIPWA, and evening political study circles connecting young gig workers with veteran industrial unionists.',
      ],
    },
  },
  {
    id: 'mlu-2026-48',
    publication: 'ml-update',
    issueNumber: 'Vol. 29 · No. 48',
    volumeLabel: 'Weekly Organ of CPIML',
    dateLabel: 'Nov 26 – Dec 2, 2026',
    title: 'Defending Federalism, Public Budgets, and Constitutional Equality',
    subtitle:
      'Parliamentary interventions, agrarian distress audits, and district conference resolutions.',
    readTimeMinutes: 10,
    highlights: [
      'Editorial: Why Public Health & Education Budgets Cannot Be Treated as Subsidies',
      'Bihar Report: Bhojpur & Shahabad Kisan Conventions',
      'JSM Cultural Diary: Remembering Sahmat and Street Theatre Traditions',
    ],
    leadArticle: {
      heading: 'Public Budgets as Social Contracts, Not Fiscal Afterthoughts',
      author: 'Editorial Board, ML Update',
      paragraphs: [
        'A democratic republic is measured not by stock indices or highway ribbons, but by whether a child in a rural primary school receives nutritious meals, qualified teachers, and clean drinking water.',
        'Across state assemblies and Parliament, CPIML legislators and mass fronts have tabled concrete alternative budget proposals funded through progressive wealth taxation and closure of corporate tax exemptions.',
      ],
    },
  },
  {
    id: 'mlu-2026-47',
    publication: 'ml-update',
    issueNumber: 'Vol. 29 · No. 47',
    volumeLabel: 'Weekly Organ of CPIML',
    dateLabel: 'Nov 19 – Nov 25, 2026',
    title: 'Agrarian Crisis & Rural Wage Floors: Ground Reports from 14 Districts',
    subtitle:
      'AIKM and AIARLA field surveys expose shrinking rural employment days and mandi bottlenecks.',
    readTimeMinutes: 11,
    highlights: [
      'Special Survey: Tenant Farmers and Crop Insurance Exclusion',
      'Youth Jobs Watch: 1.4 Million Vacant Public Sector Posts',
      'Book Review: Reading Ambedkar and Bhagat Singh Together',
    ],
    leadArticle: {
      heading: 'The Unfinished Agenda of Land Reform and Rural Wages',
      author: 'AIARLA–AIKM Editorial Desk',
      paragraphs: [
        'Rural India faces a twin squeeze: stagnant agricultural returns for small cultivators and evaporating non-farm wage work for landless labourers.',
        'Building unity between small peasants and agricultural workers around guaranteed procurement and universal rural employment remains the decisive axis of agrarian transformation.',
      ],
    },
  },
  {
    id: 'lib-2026-12',
    publication: 'liberation',
    issueNumber: 'Vol. 32 · Issue 12',
    volumeLabel: 'Central Organ · Monthly Journal',
    dateLabel: 'December 2026',
    title: 'The Republic at a Crossroads: Class, Caste, and Democratic Renewal',
    subtitle:
      'Long-form theoretical essays, historical archives, and analytical dispatches from the monthly central organ.',
    featured: true,
    coverImage: ASSET_IMAGES.liberationCover,
    readTimeMinutes: 24,
    highlights: [
      'Lead Essay: Annihilation of Caste & Working-Class Emancipation in Contemporary India',
      'Political Economy: Algorithmic Labour & the Changing Composition of Urban Capital',
      'Archive Feature: Revisiting the 1974 Railway Strike Fifty-Two Years On',
      'Culture & Critique: Poetry of Resistance in Kannada, Hindi, and Bengali',
    ],
    leadArticle: {
      heading: 'Class, Caste, and the Architecture of Democratic Renewal',
      author: 'Com. Dipankar Bhattacharya · Liberation Editorial',
      pullQuote:
        'Social justice without economic democratization remains incomplete; economic struggle without confronting caste hierarchy remains blind.',
      paragraphs: [
        'Every decisive phase of Indian democracy has emerged from the convergence of social emancipation struggles and working-class assertion. From the historic land struggles of Bhojpur and Thanjavur to contemporary urban movements defending constitutional secularism, liberation has never been a gift bestowed from above—it has been forged through patient, disciplined collective organization.',
        'In this December issue of Liberation, contributors examine how the restructuring of India’s labour markets intersects with entrenched caste and gender hierarchies. Far from dissolving pre-existing inequities, unregulated marketization systematically reproduces them: the most hazardous, lowest-paid contractual jobs remain overwhelmingly concentrated among Dalit, Adivasi, minority, and women workers.',
        'Rebuilding a fighting left alternative requires deep immersion in everyday struggles—in campuses, factory belts, gram panchayats, and cultural forums—combined with rigorous political education that equips a new generation of cadres to think clearly, organize fearlessly, and act with solidarity.',
      ],
    },
  },
  {
    id: 'lib-2026-11',
    publication: 'liberation',
    issueNumber: 'Vol. 32 · Issue 11',
    volumeLabel: 'Central Organ · Monthly Journal',
    dateLabel: 'November 2026',
    title: 'Ecological Justice & People’s Rights Over Forests, Rivers, and Commons',
    subtitle:
      'Adivasi gram sabha struggles, urban climate vulnerability, and just energy transitions.',
    readTimeMinutes: 20,
    highlights: [
      'Jharkhand Field Study: Gram Sabha Consent Under the Forest Rights Act',
      'Urban Heat & Informal Labour: Why Climate Policy Must Be Labour Policy',
      'International Review: Global South Debt and Ecological Reparations',
    ],
    leadArticle: {
      heading: 'Who Pays for the Climate Crisis? Workers and Forest Communities Speak',
      author: 'Liberation Theoretical Collective',
      paragraphs: [
        'Extreme heatwaves across North and South India have turned outdoor construction, street vending, and agricultural labour into life-threatening work without heat-action compensation or shaded rest mandates.',
        'A genuinely socialist ecological program links the defence of forest rights and river commons with clean public transit, dignified green jobs, and democratic public control over energy infrastructure.',
      ],
    },
  },
];

export const INITIAL_EVENTS: MobilizationEvent[] = [
  {
    id: 'evt-01',
    title: 'All-India Workers’ Rights & Constitutional Solidarity Rally',
    monthShort: 'DEC',
    dayNumber: '18',
    dateTimeLabel: 'Fri, Dec 18 · 10:30 AM – 2:30 PM',
    location: 'Freedom Park',
    city: 'Bengaluru',
    category: 'Rallies',
    organizerUnit: 'Bengaluru District Committee & AICCTU',
    orgId: 'AICCTU',
    attendeeCount: 418,
    attending: true,
    description:
      'Joint mobilization of municipal Pourakarmikas, garment workers, gig riders, and students demanding permanent regularization and repeal of the four Labour Codes.',
  },
  {
    id: 'evt-02',
    title: 'Marxist Political Economy & Ambedkarite Thought Study Circle',
    monthShort: 'DEC',
    dayNumber: '20',
    dateTimeLabel: 'Sun, Dec 20 · 4:00 PM – 6:30 PM',
    location: 'Malleshwaram Party Library Hall',
    city: 'Bengaluru',
    category: 'Study Circles',
    organizerUnit: 'Bengaluru Central Branch & AISA',
    orgId: 'AISA',
    attendeeCount: 64,
    attending: false,
    description:
      'Open reading session discussing "Annihilation of Caste" alongside contemporary Indian agrarian and urban class relations. Printed reading packets provided.',
  },
  {
    id: 'evt-03',
    title: 'National Convention for Scheme Workers’ Statutory Minimum Wages',
    monthShort: 'DEC',
    dayNumber: '22',
    dateTimeLabel: 'Tue, Dec 22 · 11:00 AM – 4:00 PM',
    location: 'Jantar Mantar',
    city: 'New Delhi',
    category: 'Conventions',
    organizerUnit: 'AIPWA National Executive',
    orgId: 'AIPWA',
    attendeeCount: 892,
    attending: false,
    description:
      'Delegates from ASHA, Anganwadi, and midday-meal unions across 16 states gather to adopt the 2027 Women Workers’ Charter.',
  },
  {
    id: 'evt-04',
    title: 'Rozgar Adhikar & Public Recruitment Youth March',
    monthShort: 'DEC',
    dayNumber: '26',
    dateTimeLabel: 'Sat, Dec 26 · 9:30 AM – 1:00 PM',
    location: 'Gandhi Maidan to Vidhan Sabha Marg',
    city: 'Patna',
    category: 'Rallies',
    organizerUnit: 'RYA Bihar State Committee',
    orgId: 'RYA',
    attendeeCount: 635,
    attending: false,
    description:
      'Statewide youth mobilization demanding immediate notification of vacant government posts, transparent exam calendars, and unemployment allowance.',
  },
  {
    id: 'evt-05',
    title: 'Bengaluru East Ward Branch General Body & Membership Renewal',
    monthShort: 'DEC',
    dayNumber: '28',
    dateTimeLabel: 'Mon, Dec 28 · 6:00 PM – 8:00 PM',
    location: 'Indiranagar Workers’ Centre',
    city: 'Bengaluru',
    category: 'Local Unit',
    organizerUnit: 'Bengaluru District Committee',
    attendeeCount: 49,
    attending: false,
    description:
      'Monthly branch review, Liberation subscription drive planning, and 2026–27 Digital Membership QR check-in orientation.',
  },
  {
    id: 'evt-06',
    title: 'People’s Theatre & Resistance Poetry Evening (Jan Sanskriti Utsav)',
    monthShort: 'JAN',
    dayNumber: '04',
    dateTimeLabel: 'Mon, Jan 4 · 5:30 PM – 8:30 PM',
    location: 'Ravindra Kalakshetra Courtyard',
    city: 'Bengaluru',
    category: 'Conventions',
    organizerUnit: 'Jan Sanskriti Manch (JSM) Karnataka',
    orgId: 'JSM',
    attendeeCount: 214,
    attending: false,
    description:
      'Street plays, revolutionary folk songs in Kannada, Hindi, and Tamil, and open mic poetry celebrating progressive cultural resistance.',
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-01',
    authorName: 'Com. Ananya Deshpande',
    authorInitials: 'AD',
    unitBadge: 'AISA · Bengaluru Unit',
    orgId: 'AISA',
    state: 'Karnataka',
    stream: 'My State',
    timestamp: '28m ago',
    content:
      'Over 55 students joined our afternoon open-air reading circle on campus steps today discussing public university funding and the Campus Charter. Nine first-year comrades signed up for the weekend Liberation reading group. Lal Salaam!',
    imageUrl: ASSET_IMAGES.campusStudy,
    imageAlt: 'University students participating in an outdoor reading and study circle on stone campus steps',
    solidarityCount: 94,
    hasSolidarity: false,
    comments: [
      {
        id: 'c-101',
        authorName: 'Com. Karthik Rao',
        unit: 'Bengaluru District Committee',
        timestamp: '14m ago',
        content: 'Red salute comrades! Bringing extra copies of the December Liberation issue for Saturday.',
      },
      {
        id: 'c-102',
        authorName: 'Com. Meera Krishnan',
        unit: 'AIPWA · Karnataka',
        timestamp: '6m ago',
        content: 'Wonderful turnout. Let us coordinate a joint campus session on hostel curfew abolition next week.',
      },
    ],
  },
  {
    id: 'post-02',
    authorName: 'Com. Rajeshwar Prasad',
    authorInitials: 'RP',
    unitBadge: 'AIARLA · Bhojpur District',
    orgId: 'AIARLA',
    state: 'Bihar',
    stream: 'All India',
    timestamp: '2h ago',
    content:
      'Ground report from Piro Block: After three days of peaceful sit-in outside the block office by 300+ rural labourers, pending MGNREGA wage arrears for 112 job-card holders have finally been cleared in today’s muster audit. Collective pressure works.',
    solidarityCount: 218,
    hasSolidarity: true,
    comments: [
      {
        id: 'c-103',
        authorName: 'Com. Sunita Devi',
        unit: 'AIKM · Rohtas',
        timestamp: '1h ago',
        content: 'Lal Salaam to the fighting workers of Bhojpur! Sharing this update at our panchayat meeting tonight.',
      },
    ],
  },
  {
    id: 'post-03',
    authorName: 'Com. Farhan Siddiqui',
    authorInitials: 'FS',
    unitBadge: 'AICCTU · Peenya Industrial Unit',
    orgId: 'AICCTU',
    state: 'Karnataka',
    stream: 'My State',
    timestamp: '4h ago',
    content:
      'Morning gate meeting at Peenya Phase II concluded with 140 garment and engineering workers endorsing the Dec 18 Freedom Park rally charter. Leaflets in Kannada, Tamil, and Hindi distributed across 6 factory lanes.',
    solidarityCount: 147,
    hasSolidarity: false,
    comments: [
      {
        id: 'c-104',
        authorName: 'Com. Vishwas Srinivas',
        unit: 'Bengaluru District Committee',
        timestamp: '3h ago',
        content: 'Solidarity! Our branch volunteers will join the Peenya feeder contingent at 9:30 AM on Dec 18.',
      },
    ],
  },
  {
    id: 'post-04',
    authorName: 'Com. Kavita Sen',
    authorInitials: 'KS',
    unitBadge: 'Study Circle · South Kolkata',
    orgId: 'JSM',
    state: 'West Bengal',
    stream: 'Study Groups',
    timestamp: '7h ago',
    content:
      'Uploaded our bilingual discussion notes from Chapter 4 of Bhagat Singh’s "Why I Am an Atheist" and the December Liberation lead essay. Next Sunday’s study group focuses on municipal finance and urban housing rights.',
    solidarityCount: 83,
    hasSolidarity: false,
    comments: [],
  },
  {
    id: 'post-05',
    authorName: 'Adv. Nandini Subramanian',
    authorInitials: 'NS',
    unitBadge: 'AILAJ · Chennai Chapter',
    orgId: 'AILAJ',
    state: 'Tamil Nadu',
    stream: 'All India',
    timestamp: '11h ago',
    content:
      'Legal solidarity clinic completed 24 free labour-tribunal consultations this weekend for terminated contract sanitation staff. Templates for unpaid statutory bonus petitions are now ready for all district units.',
    solidarityCount: 162,
    hasSolidarity: false,
    comments: [],
  },
  {
    id: 'post-06',
    authorName: 'Com. Shashi Bhushan',
    authorInitials: 'SB',
    unitBadge: 'RYA · Patna Study Circle',
    orgId: 'RYA',
    state: 'Bihar',
    stream: 'Study Groups',
    timestamp: '1d ago',
    content:
      'Study group reading list for December is live: 1) ML Update Vol. 29 No. 49 on gig economy organizing, 2) ILO report on youth contractualization in South Asia. Open to all branches joining online or in person.',
    solidarityCount: 71,
    hasSolidarity: false,
    comments: [],
  },
];
