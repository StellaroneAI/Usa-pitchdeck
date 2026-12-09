// US market, compliance, pricing, projections and deal-term data.
// Sourced figures cite entries in DATA_SOURCES / DEAL_TERM_SOURCES (pitchData.ts);
// company projections and pricing are StellarOne assumptions and are labelled as such.

export const US_RCM_MARKET_SERIES = [
  { year: '2024', usRcmUsdB: 172.24, phase: 'Historical' },
  { year: '2025', usRcmUsdB: 190.4, phase: 'Baseline' },
  { year: '2026', usRcmUsdB: 209.65, phase: 'Current' },
  { year: '2027', usRcmUsdB: 230.85, phase: 'Projected' },
  { year: '2028', usRcmUsdB: 254.19, phase: 'Projected' },
  { year: '2029', usRcmUsdB: 279.89, phase: 'Projected' },
  { year: '2030', usRcmUsdB: 308.2, phase: 'Projected' },
];

// Grand View Research: 2024 value, 2030 value, CAGR 2025-30; in-house share of coding/billing operations 70.82%.
export const US_MARKET_FACTS = {
  rcmTam2024UsdB: 172.24,
  rcmTam2030UsdB: 308.2,
  rcmCagrPct: 10.1,
  inHouseSharePct: 70.82,
  // Derived: TAM x (1 - in-house share), assuming the share stays constant through 2030.
  outsourcedSam2024UsdB: 50.3,
  outsourcedSam2030UsdB: 89.9,
  nheUsdT: 5.3,
  nhePctGdp: 18.0,
  initialDenialRatePct: 11.8,
  maPriorAuthDenialPct: 7.7,
  maAppealOverturnPct: 80.7,
  maAppealRatePct: 11.5,
  healthcareBreachCostUsdM: 7.42,
  usBreachCostUsdM: 10.22,
  largeBreaches2024: 663,
  individualsAffected2024M: 242.9,
  caqhSavingsOpportunityUsdB: 20,
  medianCoderWageUsd: 50250,
};

export const US_ENTITY_OPTIONS = [
  {
    name: 'Delaware C-Corp (US subsidiary of StellarOne India)',
    recommended: true,
    fitFor:
      'B2B Healthcare RCM SaaS, Agentic AI (RAAVAN / OneCode / Agentix One) & Cybersecurity Services sold to US providers and BPOs',
    formationUsd: '$500 – $2,000',
    annualComplianceUsd: '$1,500 – $4,000 (DE franchise tax, registered agent, tax filings)',
    officeUsd: '$1,200 – $6,000 (virtual office / coworking desk)',
    staffAndVisaUsd: '$5,000 – $12,000 (immigration counsel; L-1 / B-1 via parent)',
    totalYear1Usd: '$8,200 – $24,000',
    regulatoryNote:
      'Standard investor vehicle: accepts YC post-money SAFEs and priced preferred. Cross-border funding from the Indian parent follows RBI/FEMA overseas-investment rules; sign BAAs from day one.',
  },
  {
    name: 'Delaware LLC',
    recommended: false,
    fitFor: 'Bootstrapped pilots and consulting-style cybersecurity engagements before raising institutional capital',
    formationUsd: '$300 – $1,500',
    annualComplianceUsd: '$300 – $2,000 ($300 DE annual tax, registered agent)',
    officeUsd: '$1,200 – $6,000',
    staffAndVisaUsd: '$5,000 – $12,000',
    totalYear1Usd: '$6,800 – $21,500',
    regulatoryNote:
      'Pass-through taxation and cheaper upkeep, but most US VCs and SAFE investors expect a C-Corp, so a later conversion is likely.',
  },
  {
    name: 'Delaware C-Corp + State Hub Presence (e.g. TX, FL, MA)',
    recommended: false,
    fitFor: 'Direct contracting with regional health systems, physician networks and state Medicaid vendors',
    formationUsd: '$1,500 – $4,000 (incl. foreign qualification)',
    annualComplianceUsd: '$3,000 – $9,000 (state fees, franchise tax, registered agents)',
    officeUsd: '$6,000 – $24,000 (leased flex space)',
    staffAndVisaUsd: '$8,000 – $20,000 (local hire, immigration, state licensing counsel)',
    totalYear1Usd: '$18,500 – $57,000',
    regulatoryNote:
      'Needed once local employees or on-site delivery create state nexus. Costs vary widely by state; Medicaid and state-agency work adds vendor registration and state security requirements.',
  },
];

export const US_COMPLIANCE_PILLARS = [
  {
    authority: 'HIPAA Privacy, Security & Breach Notification Rules (45 CFR Parts 160 & 164)',
    requirement: 'PHI Protection & Business Associate Agreements',
    scope:
      'StellarOne acts as a Business Associate: signed BAAs, documented risk analysis, access controls and breach reporting. HHS’s Dec 2024 Security Rule NPRM would make encryption, MFA, asset inventories and annual compliance audits mandatory. Run on a BAA-covered, US-region cloud (AWS us-east-1 / us-west-2, Azure US).',
    estCostUsd: '$15,000 – $40,000 (risk analysis, policies, BAA program, US-region VPC hardening)',
  },
  {
    authority: 'SOC 2 Type II & HITRUST (e1 / i1)',
    requirement: 'Enterprise Healthcare Procurement Gate',
    scope:
      'Hospital security questionnaires and payer contracts routinely require SOC 2 Type II or HITRUST evidence. CyberCop continuous posture checks are used to generate audit evidence.',
    estCostUsd: '$30,000 – $80,000 (readiness, auditor fees, tooling; Year 1)',
  },
  {
    authority: 'CMS-0057-F, X12 837 / 835 / 278 & HL7 FHIR (Da Vinci)',
    requirement: 'Electronic Claims & Prior Authorization Interoperability',
    scope:
      'Since Jan 1, 2026 impacted payers must decide prior auth in 72 hours (urgent) / 7 days (standard) and give specific denial reasons; FHIR-based Prior Authorization, Provider Access and Payer-to-Payer APIs are due Jan 1, 2027. RAAVAN + OneCode pre-scrubbing plugs into EHR/PM exports and clearinghouse feeds.',
    estCostUsd: '$15,000 – $35,000 (clearinghouse onboarding, FHIR / X12 middleware, payer testing)',
  },
  {
    authority: 'FDA CDS Guidance, ONC HTI-1 & State AI / Privacy Laws',
    requirement: 'Administrative AI vs. Clinical Decision Support Line',
    scope:
      'Positioning RAAVAN and OneCode strictly as revenue-cycle and coding co-pilots with Human-in-the-Loop sign-off keeps them outside FDA device oversight. Track ONC HTI-1 decision-support transparency rules and state laws (e.g. California AB 3030 on generative-AI patient communications, CMIA, Washington My Health My Data).',
    estCostUsd: '$5,000 – $12,000 (healthcare regulatory counsel scope attestation)',
  },
];

export const US_SERVICE_PRICING = [
  {
    service: 'RAAVAN US RCM Core',
    target: 'Independent specialty groups, dental / derma / ortho practices & single-site clinics (5–20 providers)',
    setupFee: '$7,500',
    monthlyFee: '$4,500 – $7,500 / mo',
    margin: '74% Gross Margin',
  },
  {
    service: 'RAAVAN + OneCode Enterprise',
    target: 'Multi-specialty physician groups, health systems & RCM BPOs',
    setupFee: '$25,000',
    monthlyFee: '$12,000 – $25,000 / mo or 2%–3% of recovered revenue',
    margin: '71% Gross Margin',
  },
  {
    service: 'US Healthcare Cybersecurity & HIPAA / SOC 2 Readiness',
    target: 'Clinics, physician groups & health-tech operators',
    setupFee: '$15,000 – $35,000',
    monthlyFee: '$4,000 – $8,000 / mo continuous posture & SOC',
    margin: '70% Gross Margin',
  },
  {
    service: 'Agentix One US Business Pack',
    target: 'Independent practices, pharmacies, retail & service merchants',
    setupFee: '$1,500',
    monthlyFee: '$499 – $1,499 / mo',
    margin: '78% Gross Margin',
  },
];

export const COMPETITOR_MATRIX = [
  {
    capability: 'Autonomous Multi-Agent Claim Scrubbing',
    stellarOne: 'Full multi-agent graph (RAAVAN + OneCode)',
    legacyBpo: 'Manual human queues',
    erpAddons: 'Static rule templates',
    genericAi: 'Single-prompt chat wrapper',
  },
  {
    capability: 'HIPAA / HITRUST Hardening + CMS-0057-F Readiness',
    stellarOne: 'BAA-ready architecture + CyberCop security checks + FHIR / X12 engine',
    legacyBpo: 'High coder attrition & manual risk',
    erpAddons: 'Slow vendor patch cycles',
    genericAi: 'No payer rules or HIPAA compliance context',
  },
  {
    capability: 'Denial Root-Cause & Appeal Drafting',
    stellarOne: 'Automated appeal with HITL sign-off',
    legacyBpo: 'Reactive, 15–30 day lag',
    erpAddons: 'Reporting only, no drafting',
    genericAi: 'Hallucination risk without citations',
  },
  {
    capability: 'Payback Period & Cost Efficiency',
    stellarOne: '3.2 months · 272% Year-1 ROI (20-FTE benchmark)',
    legacyBpo: 'High fixed FTE payroll',
    erpAddons: '12–18 mo heavy IT capex',
    genericAi: 'Unproven enterprise ROI',
  },
  {
    capability: 'Adjacent SME Cross-Sell (agentix.one)',
    stellarOne: 'Live front-desk & merchant AI included',
    legacyBpo: 'None',
    erpAddons: 'None',
    genericAi: 'Fragmented point tools',
  },
];

// StellarOne internal projections (assumptions, not market data).
export const FINANCIAL_PROJECTIONS_BASE = [
  {
    period: 'Months 1–6 (US Setup & Anchor Pilots)',
    usGroups: 3,
    agentixMerchants: 6,
    revenueUsdK: 45,
    opCostUsdK: 95,
    grossMarginPct: 65,
  },
  {
    period: 'Months 7–12 (RCM Commercial Scaling)',
    usGroups: 10,
    agentixMerchants: 18,
    revenueUsdK: 210,
    opCostUsdK: 150,
    grossMarginPct: 70,
  },
  {
    period: 'Year 2 (Multi-State & BPO Channel)',
    usGroups: 28,
    agentixMerchants: 50,
    revenueUsdK: 900,
    opCostUsdK: 620,
    grossMarginPct: 73,
  },
  {
    period: 'Year 3 (National Reach & Enterprise Scale)',
    usGroups: 60,
    agentixMerchants: 110,
    revenueUsdK: 2600,
    opCostUsdK: 1500,
    grossMarginPct: 75,
  },
];

export const PARTNER_VS_INVESTOR_ROWS = [
  {
    dimension: 'Primary Capital / Contribution',
    investor: 'Financial Capital ($100K–$500K, centered at $250K Seed)',
    partner: 'US Practice/Health-System Introductions, Regional Channel Ops & Co-Deployment',
  },
  {
    dimension: 'Agreement Structure',
    investor: 'Post-Money SAFE or Priced Seed Equity (Indicative Standard)',
    partner: 'Strategic US Channel & Revenue-Share Agreement (10%–20% Subject to Partnering)',
  },
  {
    dimension: 'Primary Benefit Mechanism',
    investor: 'Valuation Cap · MFN Protection · Series A Pro-Rata Rights',
    partner: '10%–20% Recurring Net-Margin Share on Sourced US RCM & Cyber Contracts',
  },
  {
    dimension: 'Cash-Flow / ROI Timeline',
    investor: '18–24 mo operational break-even; 3.5x–6x target multiple at 36–48 mo',
    partner: 'Quarterly cash-flow distributions starting once US retainers go live',
  },
  {
    dimension: 'Governance & IP Protection',
    investor: '1x Non-Participating Liquidation Pref · 4-Yr Founder Vesting (1-Yr Cliff)',
    partner: 'Source IP retained by StellarOne; mutually agreed territory SLA milestones',
  },
];

export const INDICATIVE_INVESTOR_BENCHMARKS = [
  {
    term: 'Instrument & Legal Form',
    benchmark: 'Post-Money SAFE (Delaware C-Corp) or Priced Seed Preferred',
    source: 'Y Combinator Standard',
  },
  {
    term: 'Valuation Cap',
    benchmark: '$5M – $8M post-money cap for a $250K pre-seed bridge (Indicative; Carta median priced seed is $16M pre-money)',
    source: 'Carta State of Private Markets Q3 2025',
  },
  {
    term: 'Discount / MFN',
    benchmark: 'MFN side-letter; discount (if used) typically 15% – 20% (Indicative)',
    source: 'Y Combinator SAFE documents',
  },
  {
    term: 'Liquidation Preference',
    benchmark: '1x Non-Participating Preference (at priced round)',
    source: 'NVCA Model Legal Documents',
  },
  {
    term: 'Founder Vesting & Governance',
    benchmark: '4-Year Vesting with 1-Year Cliff + Quarterly MIS Reporting',
    source: 'NVCA / Carta Seed Standards',
  },
];
