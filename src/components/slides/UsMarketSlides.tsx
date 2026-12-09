import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Globe,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  COMPETITOR_MATRIX,
  DATA_SOURCES,
  US_MARKET_FACTS,
  US_RCM_MARKET_SERIES,
} from '../../data/pitchData';
import { MEDIA_ASSETS } from '../MediaAssets';
import { OrgLogoTile } from '../OrgLogos';

interface UsMarketSlidesProps {
  chapterId: 'us-market' | 'rcm-cyber';
}

const sourceUrl = (id: string) => DATA_SOURCES.find((s) => s.id === id)?.url ?? '#';

export default function UsMarketSlides({ chapterId }: UsMarketSlidesProps) {
  // Interactive US RCM ROI Calculator state
  const [monthlyClaims, setMonthlyClaims] = useState<number>(6500);
  const [avgClaimUsd, setAvgClaimUsd] = useState<number>(240);
  const [denialRatePct, setDenialRatePct] = useState<number>(12);
  const [codingFtes, setCodingFtes] = useState<number>(10);
  const [simTab, setSimTab] = useState<'simulator' | 'methodology' | 'sources'>('simulator');

  // Transparent Step-by-Step Basis Calculations
  const preventableShare = 0.35; // assumption: share of denials that are preventable / recoverable
  const writeOffShare = 0.2; // assumption: share of denied dollars that ends up written off
  const reworkCostUsd = 57; // Premier Inc. (2023): average admin cost to rework a denied claim
  const fteAutomationAssumption = 0.4; // 40% effort automated, StellarOne 20-FTE RAAVAN benchmark
  const fteCostPerYearUsd = 65000; // assumption: BLS median ~$50.25K + ~30% benefits
  const annualRcmInvestmentUsd = 60000; // assumption: RAAVAN + OneCode US Core tier

  const annualClaims = monthlyClaims * 12;
  const annualBilledUsd = annualClaims * avgClaimUsd;
  const currentAnnualDeniedUsd = Math.round(annualBilledUsd * (denialRatePct / 100));
  const deniedClaims = Math.round(annualClaims * (denialRatePct / 100));

  const fteSavingsUsd = Math.round(codingFtes * fteCostPerYearUsd * fteAutomationAssumption);
  const reworkSavingsUsd = Math.round(deniedClaims * preventableShare * reworkCostUsd);
  const writeOffRecoveryUsd = Math.round(currentAnnualDeniedUsd * writeOffShare * preventableShare);
  const totalAnnualBenefitUsd = fteSavingsUsd + reworkSavingsUsd + writeOffRecoveryUsd;
  const netGainYear1Usd = totalAnnualBenefitUsd - annualRcmInvestmentUsd;
  const roiPct = Math.round((netGainYear1Usd / annualRcmInvestmentUsd) * 100);
  const paybackMonths = Math.max(
    1.0,
    Number(((annualRcmInvestmentUsd / totalAnnualBenefitUsd) * 12).toFixed(1)),
  );

  if (chapterId === 'us-market') {
    const maxUsVal = 320;

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={MEDIA_ASSETS.rcmMetallicImg}
              alt="3D metallic healthcare revenue cycle management emblem"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-cover border border-amber-400/40 shrink-0"
            />
            <div>
              <div className="text-xs text-slate-400">
                US Healthcare RCM Outsourcing · Market Proof &amp; Transparent ROI Model
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                US RCM Market Trajectory, TAM / SAM / SOM &amp; Provider ROI Basis
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <OrgLogoTile org="cms" compact />
            <OrgLogoTile org="hhs" compact />
          </div>
        </div>

        {/* TAM / SAM / SOM 3-Column Metric Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-4">
            <div className="text-xs text-slate-400">TAM · US Healthcare RCM</div>
            <div className="mt-1.5 text-2xl font-mono font-semibold text-white tabular-nums">
              ${US_MARKET_FACTS.rcmTam2024UsdB}B → ${US_MARKET_FACTS.rcmTam2030UsdB}B
            </div>
            <div className="mt-1 text-xs text-slate-400">
              2024 to 2030 (Grand View Research, {US_MARKET_FACTS.rcmCagrPct}% CAGR)
            </div>
          </div>

          <div className="rounded-xl border border-cyan-500/25 bg-[#0D1520]/90 p-4">
            <div className="text-xs text-cyan-300">SAM · Outsourced RCM (derived)</div>
            <div className="mt-1.5 text-2xl font-mono font-semibold text-cyan-300 tabular-nums">
              ≈${US_MARKET_FACTS.outsourcedSam2024UsdB}B → ≈${US_MARKET_FACTS.outsourcedSam2030UsdB}B
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Derived: TAM × (1 − {US_MARKET_FACTS.inHouseSharePct}% in-house share), constant-share assumption
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-[#0D1520]/90 p-4">
            <div className="text-xs text-emerald-300">SOM · 36-Month Serviceable Wedge</div>
            <div className="mt-1.5 text-2xl font-mono font-semibold text-emerald-400 tabular-nums">
              $2M – $4.5M ARR
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Company projection: 60+ specialty groups &amp; RCM BPOs via RAAVAN + OneCode
            </div>
          </div>
        </div>

        {/* Historical & Projected Chart + Live ROI Simulator with Methodology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Market Chart + Verifiable Citations */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#0D1520]/92 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  US Healthcare RCM Market (USD B)
                </div>
                <div className="text-xs text-slate-400">
                  Historical (24) · Baseline (25) · Current (26) · Projected (27–30)
                </div>
              </div>
              <span className="text-xs font-mono text-cyan-300">{US_MARKET_FACTS.rcmCagrPct}% CAGR</span>
            </div>

            <div className="grid grid-cols-7 gap-1.5 items-end h-40 pt-4 border-b border-white/10 pb-2">
              {US_RCM_MARKET_SERIES.map((pt) => {
                const hPct = Math.round((pt.usRcmUsdB / maxUsVal) * 100);
                const isProjected = pt.phase === 'Projected';
                const isCurrent = pt.phase === 'Current';
                return (
                  <div key={pt.year} className="flex flex-col items-center justify-end h-full gap-1">
                    <span className="text-[10px] font-mono text-slate-300 tabular-nums">
                      ${Math.round(pt.usRcmUsdB)}B
                    </span>
                    <div
                      className={`w-full rounded-t transition-all ${
                        isCurrent
                          ? 'bg-emerald-400'
                          : isProjected
                            ? 'bg-cyan-400/80'
                            : 'bg-slate-600/85'
                      }`}
                      style={{ height: `${hPct}%` }}
                    />
                    <span className="text-[10px] font-mono text-slate-400">{pt.year.slice(2)}</span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg bg-[#06090F]/80 border border-white/8 p-3 text-xs text-slate-300 space-y-1.5">
              <div className="font-semibold text-white">Target Audience &amp; Structural Drivers</div>
              <div>
                • Specialty physician groups, health systems &amp; RCM BPOs facing an 11.8% all-payer initial denial rate (Experian, 2024) and Medicare Advantage prior-auth denials of 7.7% (80.7% of appeals overturned, KFF).
              </div>
              <div>
                • Persistent coder/biller shortage plus CMS-0057-F prior-auth deadlines (72-hr / 7-day decisions since Jan 2026; FHIR APIs by Jan 2027).
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <a
                href={sourceUrl('gvr-us-rcm')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
              >
                Grand View Research ($172B)
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-600">·</span>
              <a
                href={sourceUrl('experian-denials')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
              >
                Experian State of Claims
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-600">·</span>
              <a
                href={sourceUrl('cms-nhe')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
              >
                CMS NHE
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right: 1. Live Provider ROI Simulator + Detailed Basis/Formulas */}
          <div className="lg:col-span-7 rounded-xl border border-emerald-500/25 bg-[#0D1520]/92 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="text-sm font-semibold text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-400" />
                1. Live US Provider ROI Simulator (RAAVAN + OneCode)
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#06090F] border border-white/10">
                <button
                  type="button"
                  onClick={() => setSimTab('simulator')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    simTab === 'simulator'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Live Sliders
                </button>
                <button
                  type="button"
                  onClick={() => setSimTab('methodology')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    simTab === 'methodology'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Basis &amp; Formulas
                </button>
                <button
                  type="button"
                  onClick={() => setSimTab('sources')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    simTab === 'sources'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Proof &amp; Links
                </button>
              </div>
            </div>

            {simTab === 'simulator' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Monthly Claims Volume</span>
                      <span className="font-mono text-white tabular-nums">
                        {monthlyClaims.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1500}
                      max={25000}
                      step={500}
                      value={monthlyClaims}
                      onChange={(e) => setMonthlyClaims(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </label>

                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Avg Claim Value (USD)</span>
                      <span className="font-mono text-white tabular-nums">${avgClaimUsd}</span>
                    </div>
                    <input
                      type="range"
                      min={100}
                      max={600}
                      step={10}
                      value={avgClaimUsd}
                      onChange={(e) => setAvgClaimUsd(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </label>

                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Baseline Denial Rate</span>
                      <span className="font-mono text-white tabular-nums">{denialRatePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={6}
                      max={24}
                      step={1}
                      value={denialRatePct}
                      onChange={(e) => setDenialRatePct(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </label>

                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Coding &amp; Billing FTEs</span>
                      <span className="font-mono text-white tabular-nums">{codingFtes} FTE</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={40}
                      step={1}
                      value={codingFtes}
                      onChange={(e) => setCodingFtes(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-[#06090F] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Year-1 Client ROI</div>
                    <div className="mt-1 text-xl font-mono font-semibold text-emerald-400 tabular-nums">
                      {roiPct.toLocaleString()}%
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#06090F] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Payback Period</div>
                    <div className="mt-1 text-xl font-mono font-semibold text-cyan-300 tabular-nums">
                      {paybackMonths} mo
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#06090F] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Annual Net Gain</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-white tabular-nums">
                      ${Math.round(netGainYear1Usd / 1000).toLocaleString()}K
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F]/90 border border-white/10 p-3 text-xs space-y-1.5 font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span>
                      1. FTE Savings (40% × {codingFtes} FTE × $65K):
                    </span>
                    <span className="text-emerald-300">+${fteSavingsUsd.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>
                      2. Rework Savings ({deniedClaims.toLocaleString()} denied × 35% × $57):
                    </span>
                    <span className="text-emerald-300">+${reworkSavingsUsd.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>
                      3. Write-off Recovery (${(currentAnnualDeniedUsd / 1000000).toFixed(2)}M denied × 20% × 35%):
                    </span>
                    <span className="text-emerald-300">+${writeOffRecoveryUsd.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-300 border-t border-white/10 pt-1">
                    <span>4. Less RAAVAN + OneCode Annual Fee:</span>
                    <span className="text-amber-300">−${annualRcmInvestmentUsd.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {simTab === 'methodology' && (
              <div className="space-y-3 text-xs text-slate-300 max-h-[310px] overflow-y-auto deck-scroll pr-1">
                <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 space-y-1">
                  <div className="font-semibold text-white">A. Inputs &amp; US Cost Baselines</div>
                  <div>
                    • <strong className="text-slate-100">Denial Rate:</strong> default 12% vs. Experian&apos;s 11.8% all-payer initial denial rate (2024). Claims volume and average claim value are illustrative defaults (assumptions) for a mid-size specialty group.
                  </div>
                  <div>
                    • <strong className="text-slate-100">Coder/Biller Payroll Baseline:</strong> $65,000/yr per FTE (assumption: BLS OEWS May 2024 median ≈ $50.25K for medical records specialists + ~30% benefits).
                  </div>
                  <div>
                    • <strong className="text-slate-100">Annual Subscription Fee:</strong> $60,000/yr (assumption: RAAVAN + OneCode US Core tier).
                  </div>
                  <div>
                    • <strong className="text-slate-100">Rework Cost:</strong> ~$57 average admin cost to rework a denied claim (Premier Inc., 2023).
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 space-y-1">
                  <div className="font-semibold text-white">B. Basis of Projection Assumptions</div>
                  <div>
                    • <strong className="text-cyan-300">40% FTE Effort Automated:</strong> Anchored to StellarOne&apos;s RAAVAN 20-FTE model ($65K loaded × 20 = $1.3M baseline; 40% = $520K saved).
                  </div>
                  <div>
                    • <strong className="text-cyan-300">35% Preventable Denials (assumption):</strong> share of denials that pre-submission scrubbing (X12 837 / 835 validation, OneCode clean-claim feed) and automated appeal drafting can avoid or overturn.
                  </div>
                  <div>
                    • <strong className="text-cyan-300">20% Write-off Share (assumption):</strong> portion of denied dollars that is never recovered and written off.
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 space-y-1 font-mono text-[11px]">
                  <div className="font-sans font-semibold text-white text-xs">
                    C. Exact Formulas (Live Plugged Values)
                  </div>
                  <div>
                    Annual_Billed = {monthlyClaims.toLocaleString()} × 12 × ${avgClaimUsd} = $
                    {annualBilledUsd.toLocaleString()}
                  </div>
                  <div>
                    Denied_$ = ${annualBilledUsd.toLocaleString()} × {denialRatePct}% = $
                    {currentAnnualDeniedUsd.toLocaleString()}
                  </div>
                  <div>
                    FTE_Saved = {codingFtes} × $65,000 × 0.40 = ${fteSavingsUsd.toLocaleString()}
                  </div>
                  <div>
                    Rework_Saved = {deniedClaims.toLocaleString()} × 0.35 × $57 = $
                    {reworkSavingsUsd.toLocaleString()}
                  </div>
                  <div>
                    WriteOff_Recovered = ${currentAnnualDeniedUsd.toLocaleString()} × 0.20 × 0.35 = $
                    {writeOffRecoveryUsd.toLocaleString()}
                  </div>
                  <div>
                    Net_Gain = ({fteSavingsUsd.toLocaleString()} + {reworkSavingsUsd.toLocaleString()} +{' '}
                    {writeOffRecoveryUsd.toLocaleString()}) − 60,000 = ${netGainYear1Usd.toLocaleString()}
                  </div>
                  <div>
                    ROI% = ({netGainYear1Usd.toLocaleString()} ÷ 60,000) × 100 = {roiPct}%
                  </div>
                  <div>
                    Payback = (60,000 ÷ {totalAnnualBenefitUsd.toLocaleString()}) × 12 = {paybackMonths} mo
                  </div>
                </div>
              </div>
            )}

            {simTab === 'sources' && (
              <div className="space-y-2.5 text-xs max-h-[310px] overflow-y-auto deck-scroll pr-1">
                <div className="text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  External Market Research &amp; Regulatory Proof Links
                </div>
                {DATA_SOURCES.map((src) => (
                  <a
                    key={src.id}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg bg-[#06090F]/85 border border-white/10 p-3 hover:border-emerald-400/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 text-slate-200">
                      <span>{src.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500 truncate">{src.url}</div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Chapter 07: US RCM & Cybersecurity Services Powered by Agentic AI (Verified Sources Only)
  const agenticDrivers = [
    {
      title: 'Breaches Hit a Record Scale',
      detail:
        'HHS OCR logged 663 large healthcare breaches affecting 242.9M individuals in 2024, including Change Healthcare (≈192M). IBM puts the average healthcare breach at $7.42M, the costliest of any industry.',
      sourceLabel: 'HHS OCR · 2024 Breach Report',
      url: sourceUrl('ocr-2024-breaches'),
    },
    {
      title: 'HIPAA Security Rule NPRM & HITRUST / SOC 2',
      detail:
        'HHS’s Dec 27, 2024 NPRM would make encryption, MFA, asset inventories and annual audits mandatory (HHS est. ~$9B first-year industry cost). HIPAA, SOC 2 and HITRUST evidence is already a gate for RCM vendors, with Human-in-the-Loop oversight.',
      sourceLabel: 'HHS · HIPAA Security Rule NPRM',
      url: sourceUrl('hhs-hipaa-nprm'),
    },
    {
      title: 'CMS-0057-F Prior Auth & Denial Loops',
      detail:
        'Payers must now decide prior auth in 72 hrs / 7 days with FHIR APIs due Jan 2027. Providers are moving past passive RPA to goal-directed multi-agent RCM (RAAVAN + OneCode) plus automated cyber auditing (CyberCop) to cut denials and PHI exposure together.',
      sourceLabel: 'CMS · CMS-0057-F Final Rule',
      url: sourceUrl('cms-0057f'),
    },
  ];

  const gtmPhases = [
    {
      phase: 'Phase 1 · Months 1–3',
      title: 'Delaware C-Corp + Dual RCM & Cyber Wedge',
      points: [
        'Deploy RAAVAN + OneCode (V1 Ready) on US-region BAA-covered VPCs aligned to HIPAA & SOC 2',
        'Onboard design-partner specialty groups & physician practices',
      ],
    },
    {
      phase: 'Phase 2 · Months 4–8',
      title: 'RCM BPO Partnerships & Cyber Retainers',
      points: [
        'Bundle CyberCop continuous cloud/IAM posture audits with X12 837/835 claim scrubbing',
        'Cross-sell Agentix One front-desk & Zoho automation across practice groups',
      ],
    },
    {
      phase: 'Phase 3 · Months 9–18',
      title: 'Clearinghouse, FHIR & Health-System Scale',
      points: [
        'Activate clearinghouse, X12 278 & HL7 FHIR prior-auth adapters across multi-site groups',
        'Scale high-margin recurring SaaS + cybersecurity compliance retainers across US health systems',
      ],
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={MEDIA_ASSETS.cyberMetallicImg}
            alt="3D metallic healthcare cybersecurity shield emblem"
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-xl object-cover border border-cyan-400/45 shrink-0"
          />
          <div>
            <div className="text-xs text-slate-400">
              US Healthcare RCM &amp; Cybersecurity Services · Verified Industry Surge
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
              Why Agentic AI Is Surging Across US RCM &amp; Healthcare Cybersecurity
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OrgLogoTile org="hhs" compact />
          <OrgLogoTile org="cms" compact />
        </div>
      </div>

      {/* Verified Agentic AI Surge Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agenticDrivers.map((drv) => (
          <div
            key={drv.title}
            className="rounded-xl border border-cyan-500/25 bg-[#0D1520]/92 p-4 space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{drv.title}</h3>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{drv.detail}</p>
            </div>
            <a
              href={drv.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300 hover:underline pt-2 border-t border-white/8"
            >
              Source: {drv.sourceLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>

      {/* 3-Phase GTM + Competitor Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            US GTM Execution Plan
          </div>
          {gtmPhases.map((item) => (
            <div
              key={item.phase}
              className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-3.5 space-y-1.5"
            >
              <div className="text-[11px] font-mono text-cyan-300">{item.phase}</div>
              <div className="text-xs font-semibold text-white">{item.title}</div>
              {item.points.map((pt) => (
                <div key={pt} className="flex items-start gap-2 text-[11px] text-slate-300">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#0D1520]/92 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Competitive Landscape Matrix</span>
            <span className="text-xs text-slate-400">RCM + Cyber Differentiation</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#06090F]/80 text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2.5 px-3 font-medium">Capability</th>
                  <th className="py-2.5 px-3 font-semibold text-emerald-300">StellarOne Stack</th>
                  <th className="py-2.5 px-3 font-medium">Legacy BPOs</th>
                  <th className="py-2.5 px-3 font-medium">ERP Add-ons</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-slate-300">
                {COMPETITOR_MATRIX.map((row) => (
                  <tr key={row.capability}>
                    <td className="py-2.5 px-3 font-medium text-white">{row.capability}</td>
                    <td className="py-2.5 px-3 text-emerald-300 font-medium">{row.stellarOne}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.legacyBpo}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.erpAddons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
