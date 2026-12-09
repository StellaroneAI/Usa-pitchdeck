export type ChapterId =
  | 'opening'
  | 'founders'
  | 'team'
  | 'focus'
  | 'products'
  | 'us-market'
  | 'rcm-cyber'
  | 'us-compliance'
  | 'fund-ask'
  | 'terms-legal'
  | 'closing';

export interface ChapterMeta {
  id: ChapterId;
  index: string;
  navGroup: 'Overview' | 'Team' | 'Products' | 'US Market' | 'Financials' | 'Terms';
  shortLabel: string;
  title: string;
  subtitle: string;
  sceneMode:
    | 'core'
    | 'founders'
    | 'layers'
    | 'exploded'
    | 'us-bridge'
    | 'gtm'
    | 'us-setup'
    | 'capital'
    | 'terms'
    | 'closing';
  cameraPreset: {
    pos: [number, number, number];
    target: [number, number, number];
  };
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'opening',
    index: '01',
    navGroup: 'Overview',
    shortLabel: 'Vision & Traction',
    title: 'StellarOne Health Technologies',
    subtitle: 'US Healthcare RCM Agentic AI, Cybersecurity & Proven Execution Velocity',
    sceneMode: 'core',
    cameraPreset: { pos: [0, 2.4, 9.2], target: [0, 0.4, 0] },
  },
  {
    id: 'founders',
    index: '02',
    navGroup: 'Overview',
    shortLabel: 'Founders & Directors',
    title: 'Board of Directors & Founding Leadership',
    subtitle: '50+ combined years across US/Global Healthcare RCM, Agentic AI, Operations & HR',
    sceneMode: 'founders',
    cameraPreset: { pos: [4.2, 2.8, 7.6], target: [0, 0.5, 0] },
  },
  {
    id: 'team',
    index: '03',
    navGroup: 'Team',
    shortLabel: 'Superintelligent Team',
    title: 'Our Superintelligent Team',
    subtitle: 'Core Principal Architects & Autonomous Multi-Agent Operations Workforce',
    sceneMode: 'layers',
    cameraPreset: { pos: [-4.0, 2.9, 8.0], target: [0, 0.5, 0] },
  },
  {
    id: 'focus',
    index: '04',
    navGroup: 'Overview',
    shortLabel: 'Ecosystem Layers',
    title: 'Four Ecosystem Layers, One Shared Foundation',
    subtitle: 'Cross-platform intelligence flywheel from US provider RCM to merchant AI',
    sceneMode: 'layers',
    cameraPreset: { pos: [-4.6, 3.2, 8.2], target: [0, 0.4, 0] },
  },
  {
    id: 'products',
    index: '05',
    navGroup: 'Products',
    shortLabel: 'Product Suite',
    title: 'Product Portfolio & Current Deployment Stages',
    subtitle: 'Official 2026 Catalogue products, T37 Emergency PWA & addressable market valuations',
    sceneMode: 'exploded',
    cameraPreset: { pos: [0.5, 4.2, 9.8], target: [0, 0.8, 0] },
  },
  {
    id: 'us-market',
    index: '06',
    navGroup: 'US Market',
    shortLabel: 'US RCM & ROI',
    title: 'Agentic AI for US Healthcare RCM Outsourcing',
    subtitle: 'Verified Market Trajectory, TAM/SAM/SOM & Transparent US Practice ROI Simulator',
    sceneMode: 'us-bridge',
    cameraPreset: { pos: [5.5, 2.6, 6.8], target: [0.6, 0.5, 0] },
  },
  {
    id: 'rcm-cyber',
    index: '07',
    navGroup: 'US Market',
    shortLabel: 'RCM & Cybersecurity',
    title: 'US RCM & Healthcare Cybersecurity Services',
    subtitle: 'Why payer denials and HIPAA cyber risk are driving Agentic AI adoption, plus Competitive Positioning',
    sceneMode: 'gtm',
    cameraPreset: { pos: [-5.2, 2.4, 7.2], target: [-0.4, 0.4, 0] },
  },
  {
    id: 'us-compliance',
    index: '08',
    navGroup: 'US Market',
    shortLabel: 'US Setup & Pricing',
    title: 'US Entity Setup, Compliance & Service Pricing',
    subtitle: 'Entity options (Delaware C-Corp, LLC, state hub), HIPAA / HITRUST / CMS-0057-F & AI Pricing',
    sceneMode: 'us-setup',
    cameraPreset: { pos: [3.4, 4.4, 7.6], target: [0, 0.5, 0] },
  },
  {
    id: 'fund-ask',
    index: '09',
    navGroup: 'Financials',
    shortLabel: '$250K Ask & Margins',
    title: 'US RCM Services Investment Ask & Allocation Model',
    subtitle: 'Interactive capital simulator centered at $250K across US Expansion, Infrastructure & Reserves',
    sceneMode: 'capital',
    cameraPreset: { pos: [0, 3.6, 8.8], target: [0, 0.6, 0] },
  },
  {
    id: 'terms-legal',
    index: '10',
    navGroup: 'Terms',
    shortLabel: 'Partner vs Investor',
    title: 'Partner vs. Investor Benefits, Indicative Terms & ROI',
    subtitle: 'Market-benchmarked US seed terms with citations, 10%–20% partner track & legal safeguards',
    sceneMode: 'terms',
    cameraPreset: { pos: [-3.8, 3.0, 8.0], target: [0, 0.5, 0] },
  },
  {
    id: 'closing',
    index: '11',
    navGroup: 'Terms',
    shortLabel: 'Closing',
    title: 'Partner With StellarOne Health Technologies',
    subtitle: 'Visionary healthcare RCM & enterprise AI execution ready for US deployment',
    sceneMode: 'closing',
    cameraPreset: { pos: [0, 2.2, 8.4], target: [0, 0.5, 0] },
  },
];

export interface FounderProfile {
  id: string;
  name: string;
  role: string;
  experienceYears: string;
  domainFocus: string;
  bioLines: [string, string, string];
}

export interface CoreTeamMember {
  name: string;
  role: string;
  specialty: string;
}

export interface AutonomousAgentMember {
  name: string;
  division: string;
  responsibility: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  layer:
    | 'Enterprise & Clinical AI'
    | 'Human Potential & Mind'
    | 'Physical Living Lab'
    | 'Small Business & Merchant AI'
    | 'Civic & Emergency AI';
  accentHex: string;
  overview: string;
  capabilities: string[];
  currentStage: string;
  stagePercent: number;
  marketOpportunity: string;
  roiSummary: string;
  audienceAndRegion: string;
  etaLaunch: string;
  fundAlignmentNote: string;
}

export const PORTFOLIO_CATALOGUE_PDF_URL =
  '/assets/aistudio/StellarOne_Health_Technologies___Full_Product_Portfolio_Catalogue_2_4ef6f127.pdf';

export const DATA_SOURCES = [
  {
    id: 'gvr-us-rcm',
    label: 'Grand View Research — U.S. RCM Market ($172.24B in 2024 → $308.2B by 2030, 10.1% CAGR)',
    url: 'https://www.grandviewresearch.com/industry-analysis/us-revenue-cycle-management-rcm-market',
  },
  {
    id: 'cms-nhe',
    label: 'CMS National Health Expenditure Fact Sheet — $5.3T in 2024 (18.0% of GDP; 20.6% by 2034)',
    url: 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet',
  },
  {
    id: 'kff-ma-pa',
    label: 'KFF — Medicare Advantage 2024: 4.1M of ~53M prior auth requests denied (7.7%); 80.7% of appeals overturned',
    url: 'https://www.kff.org/medicare/medicare-advantage-insurers-made-nearly-53-million-prior-authorization-determinations-in-2024/',
  },
  {
    id: 'hhs-hipaa-nprm',
    label: 'HHS OCR — HIPAA Security Rule NPRM (Dec 27, 2024): mandatory encryption, MFA, asset inventory & annual audits',
    url: 'https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/index.html',
  },
  {
    id: 'cms-0057f',
    label: 'CMS — Interoperability & Prior Authorization Final Rule (CMS-0057-F): 72-hr / 7-day decisions, FHIR APIs by Jan 2027',
    url: 'https://www.cms.gov/priorities/key-initiatives/burden-reduction/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f',
  },
  {
    id: 'ibm-breach',
    label: 'IBM Cost of a Data Breach Report 2025 — healthcare $7.42M average (costliest industry); US average $10.22M',
    url: 'https://www.ibm.com/reports/data-breach',
  },
  {
    id: 'caqh-index',
    label: 'CAQH Index 2024 — $20B annual administrative savings opportunity from further automation',
    url: 'https://www.caqh.org/explorations/caqh-index',
  },
  {
    id: 'ocr-2024-breaches',
    label: 'HHS OCR 2024 Report to Congress — 663 large breaches, 242.9M individuals (Change Healthcare ≈ 192M)',
    url: 'https://www.hipaajournal.com/ocr-reports-congress-hipaa-compliance-data-breaches-2024/',
  },
  {
    id: 'experian-denials',
    label: 'Experian Health — State of Claims 2025: 11.8% all-payer initial denial rate in 2024 (up from 10.2% in 2020)',
    url: 'https://www.experian.com/blogs/healthcare/healthcare-claim-denials-statistics-state-of-claims-report/',
  },
  {
    id: 'bls-coders',
    label: 'BLS OEWS (May 2024) — Medical Records Specialists, median annual wage ≈ $50K',
    url: 'https://www.bls.gov/oes/current/oes292072.htm',
  },
  {
    id: 'gvr-us-telehealth',
    label: 'Grand View Research — U.S. Telehealth Market ($42.54B in 2024 → $150.13B by 2030, 23.8% CAGR)',
    url: 'https://www.grandviewresearch.com/industry-analysis/us-telehealth-market',
  },
];

export const DEAL_TERM_SOURCES = [
  {
    label: 'Y Combinator Post-Money SAFE Standard (valuation cap, MFN & conversion mechanics)',
    url: 'https://www.ycombinator.com/documents',
  },
  {
    label: 'Carta State of Private Markets Q3 2025 (median seed: $16M pre-money, ~$3.5M raised)',
    url: 'https://carta.com/data/state-of-private-markets-q3-2025/',
  },
  {
    label: 'NVCA Model Legal Documents (1x non-participating preference, vesting & governance standards)',
    url: 'https://nvca.org/model-legal-documents/',
  },
];

export const TRACTION_SNAPSHOT = {
  agentixMetrics: {
    status: 'Live',
    liveClients: 4,
    inPipeline: 1,
    shortlisted: 20,
    qualified: '50+',
  },
  clinicExpansionWin:
    'Signed a client group of clinics and medical centres to expand RCM, coding automation, and cybersecurity-hardened operations.',
  t37ProjectTitle: 'T37 Emergency Command Centre (PWA · Built with AI Studio)',
  t37ProjectSummary:
    'Rapidly engineered and field-deployed a mission-critical Progressive Web App (PWA) command centre using AI Studio to support the Tamil Nadu Forest Department’s search, recapture, and rehabilitation operation for tiger T37 at Vandalur Zoo (Dec 2026).',
};

export const INSTITUTIONAL_BACKING = {
  totalCreditGrantsUsd: '$150,000',
  highlights: [
    {
      label: 'Startup India · DPIIT',
      title: 'Government of India DPIIT Recognized Startup',
      detail: 'Officially recognized under Startup India (DPIIT) for healthcare technology & enterprise AI innovation.',
    },
    {
      label: 'Y Combinator',
      title: 'Shortlisted by Y Combinator',
      detail: 'Selected in Y Combinator application shortlisting, validating global product ambition and execution velocity.',
    },
    {
      label: 'IIHMR Incubation · Top Cohort (300+ Startups)',
      title: 'Shortlisted Among 300+ Startups Across India',
      detail:
        'Provides expert medical advisory from IIHMR professors & medical professionals, clinical validation, Indian Medical Association (IMA) regulations & compliance alignment, and expert healthcare community access.',
    },
    {
      label: 'IIT Madras · HTIC Incubation',
      title: 'Healthcare Technology Innovation Centre (HTIC), IIT Madras',
      detail:
        'Provides deep-tech expert guidance, specialized healthcare engineering labs, student intern talent support, and clinical technology validation.',
    },
  ],
  creditPerks: [
    {
      provider: 'Total Credit Pool',
      value: '$150,000',
      detail: 'Non-dilutive startup cloud, AI compute, and enterprise software grants',
    },
    {
      provider: 'AWS Activate',
      value: '$5,000',
      detail: 'Production cloud hosting, HIPAA-eligible US-region VPC infrastructure (BAA-covered)',
    },
    {
      provider: 'NVIDIA GPU Credits',
      value: 'GPU Compute',
      detail: 'Accelerated LLM inference & medical coding model training credits',
    },
    {
      provider: 'Zoho Startup Credits',
      value: 'Enterprise Suite',
      detail: 'CRM, People, Books & multi-agent automation integration stack',
    },
  ],
  communityNote:
    'Backed by additional startup accreditations, partner perks, and engineering community support from leading global technology ecosystems.',
};

export const FOUNDERS_DATA: FounderProfile[] = [
  {
    id: 'praveen',
    name: 'Praveen Jay',
    role: 'Managing Director & Co-Founder',
    experienceYears: '17 Years · Healthcare RCM & BI',
    domainFocus: 'Healthcare RCM Operations, Business Intelligence, Client Service Management & Solutioning Architecture',
    bioLines: [
      'Brings 17 years of deep operational mastery in Healthcare Revenue Cycle Management and Business Intelligence.',
      'Serves as Client Service Management & Solutioning Architect bridging enterprise billing teams and automated workflows.',
      'Leads hospital group relationships, SLA governance, and US healthcare RCM delivery architecture.',
    ],
  },
  {
    id: 'sarath',
    name: 'Sarathkumar',
    role: 'Director & Co-Founder',
    experienceYears: '15 Years · US Healthcare & Agentic AI',
    domainFocus: 'US Healthcare, Learning & Development, Agentic AI Architecture for Healthcare Tech & Enterprises',
    bioLines: [
      '15 years of domain experience across US Healthcare operations and enterprise Learning & Development (L&D).',
      'Principal Agentic AI Architect behind StellarOne’s multi-agent RAAVAN, OneCode, and rapid PWA deployments.',
      'Drives product engineering velocity from clinical coding pipelines to mission-critical field command centres.',
    ],
  },
  {
    id: 'vaidehi',
    name: 'Vaidehi',
    role: 'Director — StellarOne Health & Partner — agentix.one',
    experienceYears: 'Director · HR & Agentix One Partner',
    domainFocus: 'Human Resources (HR), Talent Architecture & agentix.one Commercial Partnerships',
    bioLines: [
      'Serves as Director at StellarOne Health Technologies with core leadership focus on Human Resources (HR).',
      'Co-leads agentix.one as a Partner, driving merchant onboarding, client success, and operational scaling.',
      'Oversees talent pipelines and cross-functional team readiness across India and upcoming US operations.',
    ],
  },
  {
    id: 'mukesh',
    name: 'Mukesh',
    role: 'Director & Co-Founder',
    experienceYears: '7 Years · Healthcare Operations',
    domainFocus: 'Healthcare Operations & Process Excellence',
    bioLines: [
      '7 years of hands-on execution in Healthcare Operations and structured Process Excellence.',
      'Designs repeatable clinical-administrative SOPs that translate directly into automated agentic workflows.',
      'Manages service delivery standards across multi-clinic medical centre expansions.',
    ],
  },
  {
    id: 'pavithra',
    name: 'Pavithra',
    role: 'Director',
    experienceYears: '7 Years · Healthcare Tech & QC',
    domainFocus: 'Learning & Development, Quality Control in Healthcare Tech & Client Services',
    bioLines: [
      '7 years in Healthcare Technology spanning Learning & Development, Quality Control, and Client Services.',
      'Governs human-in-the-loop quality benchmarks, security sign-offs, and client satisfaction metrics.',
      'Ensures zero-defect operational compliance across healthcare deployments and shared enterprise services.',
    ],
  },
];

export const CORE_HUMAN_TEAM: CoreTeamMember[] = [
  {
    name: 'Anish',
    role: 'Principal Architect',
    specialty: 'Enterprise systems architecture, multi-cloud VPCs & scalable AI infrastructure',
  },
  {
    name: 'Riyaz',
    role: 'Medical Coding — Automation & Agentix Lead',
    specialty: 'ICD-10/CPT coding automation, HITL audit pipelines & Agentix delivery leadership',
  },
  {
    name: 'Manoj',
    role: 'Agentic AI / ML Engineer',
    specialty: 'Autonomous multi-agent reasoning graphs, LLM orchestration & model evaluation',
  },
  {
    name: 'Surya',
    role: 'Operations Automation',
    specialty: 'Workflow scripting, clinic integration pipelines & operational SLA automation',
  },
  {
    name: 'Sakthi Singh',
    role: 'Business Transformation',
    specialty: 'Enterprise change management, healthcare process re-engineering & GTM enablement',
  },
];

export const SUPERINTELLIGENT_AGENTS: AutonomousAgentMember[] = [
  {
    name: 'Captain Stellar',
    division: 'Orchestration Core',
    responsibility: 'Multi-agent coordinator splitting complex cross-functional objectives across specialist bots and unifying outputs.',
  },
  {
    name: 'Code Assistant & D for Developer',
    division: 'Engineering & Web Ops',
    responsibility: 'Continuous code reviews, repository automation, and live Agentix One / Zoho CRM web platform maintenance.',
  },
  {
    name: 'CyberCop',
    division: 'Security & Posture Audit',
    responsibility: 'Automated read-only cloud & application security auditing across Azure, AWS, and production web endpoints.',
  },
  {
    name: 'Research Agent & Venture Lab',
    division: 'Intelligence & MVP Studio',
    responsibility: 'Market sizing, competitor synthesis, revenue modeling, and rapid MVP / UI prototyping.',
  },
  {
    name: 'Stellar Sales & Zoho Agent',
    division: 'Revenue & CRM Pipeline',
    responsibility: 'Lead scoring, proposal drafting, follow-up sequencing, and Zoho CRM / Zoho One synchronization.',
  },
  {
    name: 'HR-TA Agent & Mocha',
    division: 'People & Shared Services',
    responsibility: 'Talent sourcing, interview scheduling, Zoho People onboarding, and Microsoft 365 shared operations.',
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 'raavan',
    name: 'RAAVAN',
    tagline: 'US Healthcare RCM AI Agent',
    layer: 'Enterprise & Clinical AI',
    accentHex: '#10B981',
    overview:
      'Autonomous multi-agent Revenue Cycle Management workforce built on stellaragents.in for healthcare providers, clinics, and billing teams.',
    capabilities: [
      'Claim scrubbing & pre-submission payer validation (X12 837/835 via US clearinghouses)',
      'ICD-10 / CPT coding audits aligned with payer rules',
      'Payer denial root-cause analysis',
      'Formal appeal generation with mandatory Human-in-the-Loop (HITL) sign-off',
    ],
    currentStage: 'Active Commercial Benchmark · US Adaptation Ready',
    stagePercent: 90,
    marketOpportunity: 'US RCM: $172.24B (2024) → $308.2B (2030, 10.1% CAGR) · Outsourced share ≈ $50B (2024)',
    roiSummary:
      '20-FTE Benchmark (re-based on BLS wages, ~$65K loaded/FTE = $1.3M baseline): 40% effort automated ($520K saved) + $150K denial recovery/yr vs $180K Y1 ($120K renewal) = 272% Y1 ROI · 3.2 mo payback · $1.59M 3-yr net gain (379% ROI)',
    audienceAndRegion: 'US hospitals, specialty physician groups, clinic chains & RCM BPOs',
    etaLaunch: 'Q2 2027 US Commercial Pilots',
    fundAlignmentNote: 'Core Anchor of the $250K US RCM Expansion Fund.',
  },
  {
    id: 'onecode',
    name: 'OneCode',
    tagline: 'Healthcare Medical Coding Agent',
    layer: 'Enterprise & Clinical AI',
    accentHex: '#06B6D4',
    overview:
      'AI-powered medical coding automation converting clinical documentation into accurate, audit-ready codes for provider and billing teams.',
    capabilities: [
      'Automated ICD-10 / CPT code assignment',
      'Documentation-gap and compliance checks',
      'Coder review with Human-in-the-Loop (HITL) sign-off',
      'Feeds clean claims directly into RAAVAN workflows',
    ],
    currentStage: 'V1 Ready to Deploy',
    stagePercent: 92,
    marketOpportunity: 'Bundled core component of the $172B → $308B US RCM market (Grand View Research)',
    roiSummary:
      'Feeds clean, audit-ready claims directly into RAAVAN workflows (no standalone figures added beyond official product catalogue)',
    audienceAndRegion: 'Hospitals, specialty physician groups, medical billing companies & RCM BPOs (US)',
    etaLaunch: 'V1 Ready to Deploy (Bundled with RAAVAN US)',
    fundAlignmentNote:
      'Deployed alongside RAAVAN inside the $250K US AI & RCM fund (while PALAI remains ring-fenced separately).',
  },
  {
    id: 'agentix-one',
    name: 'Agentix One (agentix.one)',
    tagline: 'Core Business AI for Merchants & SMEs (Partner: Vaidehi)',
    layer: 'Small Business & Merchant AI',
    accentHex: '#14B8A6',
    overview:
      'AI agents and custom integration services led with Director & Partner Vaidehi, helping clinics, SMEs, and merchant shops automate daily workflows.',
    capabilities: [
      'Autonomous customer triage, appointment booking & invoicing workflows',
      'Custom system & Zoho CRM integration services',
      'Guided onboarding with subscription + setup commercial model',
      'Cross-sell vehicle for US independent practices, pharmacies & SMEs',
    ],
    currentStage: 'Live · 4 Current Clients · 1 Pipeline · 20 Shortlisted · 50+ Qualified',
    stagePercent: 95,
    marketOpportunity: '34.8M US small businesses (SBA Office of Advocacy, 2024) — independent practices & clinics are the wedge',
    roiSummary: 'Subscription + setup model with rapid SMB operational leverage',
    audienceAndRegion: 'Clinics, medical centres, retail & service merchants · India & US',
    etaLaunch: 'Live Now (US Business Pack Q2 2027)',
    fundAlignmentNote: 'Co-deployed in the US as rapid-cashflow SME & clinic front-office AI.',
  },
  {
    id: 't37-command',
    name: 'T37 Emergency Command Centre (PWA)',
    tagline: 'Rapid Field-Command PWA · Vandalur Zoo Tiger Rescue (Dec 2026)',
    layer: 'Civic & Emergency AI',
    accentHex: '#F59E0B',
    overview:
      'Mission-critical Progressive Web App (PWA) command centre built rapidly using AI Studio to support the Tamil Nadu Forest Department’s search, recapture, and rehabilitation operation for tiger T37 at Vandalur Zoo.',
    capabilities: [
      'Real-time multi-agency field search coordination across 92-hectare rescue perimeter',
      'Offline-resilient PWA architecture for dense forest & low-connectivity zones',
      'Thermal-drone, camera-trap & veterinary team tracking workflows',
      'Demonstrates sub-week mission-critical AI Studio engineering velocity',
    ],
    currentStage: 'Live Field-Deployed Case Study (December 2026)',
    stagePercent: 100,
    marketOpportunity: 'Proves extreme rapid-response engineering capability for enterprise & government SLAs',
    roiSummary: 'Delivered immediate digital command readiness for high-stakes multi-agency operations',
    audienceAndRegion: 'Tamil Nadu Forest Department · Arignar Anna Zoological Park (Vandalur)',
    etaLaunch: 'Deployed Dec 2026',
    fundAlignmentNote: 'Execution proof point demonstrating AI Studio speed and field reliability.',
  },
  {
    id: 'easymed',
    name: 'Easy Med',
    tagline: 'AI Telehealth & Digital Care App',
    layer: 'Enterprise & Clinical AI',
    accentHex: '#38BDF8',
    overview:
      'AI-assisted telehealth and primary care platform connecting patients with qualified doctors for seamless remote consultations.',
    capabilities: [
      'Intelligent symptom intake',
      'Structured clinical summaries & e-prescriptions',
      'Multilingual voice / chat navigation',
      'Consent-led digital health record continuity',
    ],
    currentStage: 'Under Development',
    stagePercent: 55,
    marketOpportunity: 'US Telehealth: $42.54B (2024) → $150.13B (2030, 23.8% CAGR · Grand View Research)',
    roiSummary: 'Streamlines remote clinical intake and post-visit continuity',
    audienceAndRegion: 'Patients, rural & urban clinics, tele-consultation networks · iOS, Android & Web',
    etaLaunch: 'Under Development [Target ETA To Be Confirmed]',
    fundAlignmentNote: 'Phase-2 US clinical expansion subject to state telehealth licensure & HIPAA/FDA review.',
  },
  {
    id: 'oneup',
    name: 'OneUp',
    tagline: '8D Wellness & Personal Wellness Coach',
    layer: 'Human Potential & Mind',
    accentHex: '#22C55E',
    overview:
      'Holistic life-optimization coach mapping daily habits across 8 Wellness Dimensions (Physical, Mental, Emotional, Social, Environmental, Occupational, Intellectual, Spiritual).',
    capabilities: [
      'Tailored micro-routines across 8 Wellness Dimensions',
      'Longitudinal progress scoring & integrative lifestyle nudges',
      'Mobile App + B2B corporate wellness cohort dashboard',
    ],
    currentStage: 'Soon to be on Play Store & App Store',
    stagePercent: 85,
    marketOpportunity: '$65B+ Corporate & Preventive Digital Wellness Market',
    roiSummary: 'Recurring B2C & corporate wellness cohort SaaS subscriptions',
    audienceAndRegion: 'Working professionals, corporate wellness cohorts & preventive health seekers',
    etaLaunch: 'Imminent Play Store & App Store Release',
    fundAlignmentNote: 'Independent wellness app; cross-marketed to US employer wellness cohorts.',
  },
  {
    id: 'onehd',
    name: 'OneHD',
    tagline: 'ADHD Amplifier App',
    layer: 'Human Potential & Mind',
    accentHex: '#A855F7',
    overview:
      'Neuro-affirming productivity and executive-function amplifier designed specifically for ADHD minds.',
    capabilities: [
      'Dopamine-friendly micro-sprints & visual time-anchoring',
      'Low-friction focus timers & energy-matched task sequencing',
      'Cross-platform iOS, Android & Desktop architecture',
    ],
    currentStage: 'Prototype',
    stagePercent: 45,
    marketOpportunity: '$4.8B+ Neurodiversity & Cognitive Productivity Software Market',
    roiSummary: 'High-retention consumer productivity subscription model',
    audienceAndRegion: 'Neurodivergent professionals, creators, students & adults · Global',
    etaLaunch: 'Prototype Stage [ETA To Be Confirmed]',
    fundAlignmentNote: 'Built on shared behavioral coaching engine; outside US RCM capex.',
  },
  {
    id: 'oneed',
    name: 'OneEd',
    tagline: 'Student Mental Wellness Intelligence & Academic AI',
    layer: 'Human Potential & Mind',
    accentHex: '#0EA5E9',
    overview:
      'Adaptive academic companion and early-warning emotional wellness platform combining AI study scaffolding with burnout detection.',
    capabilities: [
      'Personalized AI study scaffolding & exam-stress pacing',
      'Confidential mood check-ins & early burnout detection',
      'Guided escalation pathways to institutional counselors',
    ],
    currentStage: 'Prototype / Institutional Discovery',
    stagePercent: 50,
    marketOpportunity: '$12B+ EdTech & Student Behavioral Health Market',
    roiSummary: 'B2B institutional & B2C annual licensing',
    audienceAndRegion: 'Schools, colleges, universities, coaching institutes & counseling cells',
    etaLaunch: '[ETA To Be Confirmed]',
    fundAlignmentNote: 'Shared behavioral engine; separate from the $250K US RCM budget.',
  },
  {
    id: 'ones',
    name: 'OneS',
    tagline: 'Sexual Compatibility Calibration & SexEd App',
    layer: 'Human Potential & Mind',
    accentHex: '#EC4899',
    overview:
      'Science-backed, judgment-free intimate wellness and relationship education platform with consent-first communication frameworks.',
    capabilities: [
      'Structured compatibility calibration assessments',
      'Consent-first communication frameworks',
      'Medically reviewed sexual health education (Privacy-first mobile app)',
    ],
    currentStage: 'Design & Content Curation',
    stagePercent: 40,
    marketOpportunity: '$3.2B+ Intimate Wellness & Relationship Literacy Digital Market',
    roiSummary: 'Privacy-first freemium & couple subscription model',
    audienceAndRegion: 'Adults & couples seeking evidence-based relationship literacy',
    etaLaunch: '[ETA To Be Confirmed]',
    fundAlignmentNote: 'Separate consumer wellness track; outside $250K US RCM scope.',
  },
  {
    id: 'palai',
    name: 'PALAI (பாலை)',
    tagline: 'Phygital Sanctuary & Integrative Rehabilitation Blueprint',
    layer: 'Physical Living Lab',
    accentHex: '#84CC16',
    overview:
      'Flagship phygital sanctuary planned at Malaikodi foothills in Ussoor, Vellore (~0.55 acre concept footprint) uniting Tamil Siddha medicine with AI care continuity.',
    capabilities: [
      'Qualified Siddha (Naatu Vaithiyam), Varma Kalai & native Mooligai herbal gardens',
      'Bilingual kiosks, QR botanical traceability & OneUp / Easy Med tele-follow-up',
      '280 km value-engineered regional craft & rammed-earth supply chain',
    ],
    currentStage: 'In talks with the Tamil Nadu Government',
    stagePercent: 60,
    marketOpportunity: '$180B+ Global Wellness Tourism & Medical Rehabilitation Sector',
    roiSummary: 'Hybrid revenue: residential suites, day programmes, OPD rehab & digital subscriptions',
    audienceAndRegion: 'Preventive wellness seekers, chronic rehab guests · India & Global Inbound',
    etaLaunch: 'Govt Talks Active · Phased Sanctuary Rollout',
    fundAlignmentNote:
      'Kept strictly separate from the $250K US RCM AI fund; positioned for cross-referred international medical tourism.',
  },
];


export * from './usMarketData';
