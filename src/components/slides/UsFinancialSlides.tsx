import { useState } from 'react';
import {
  Building,
  Coins,
  ExternalLink,
  FileCheck2,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import {
  DATA_SOURCES,
  FINANCIAL_PROJECTIONS_BASE,
  US_COMPLIANCE_PILLARS,
  US_ENTITY_OPTIONS,
  US_SERVICE_PRICING,
} from '../../data/pitchData';
import { MEDIA_ASSETS } from '../MediaAssets';
import { OrgLogoTile } from '../OrgLogos';

export interface CapitalAllocationState {
  askAmountUsdK: number;
  usExpansionPct: number;
  infrastructurePct: number;
  operationalReservesPct: number;
}

interface UsFinancialSlidesProps {
  chapterId: 'us-compliance' | 'fund-ask';
  capitalState: CapitalAllocationState;
  onUpdateCapital: (updater: (prev: CapitalAllocationState) => CapitalAllocationState) => void;
}

const INVESTMENT_PRESETS = [100, 250, 400, 500];

export default function UsFinancialSlides({
  chapterId,
  capitalState,
  onUpdateCapital,
}: UsFinancialSlidesProps) {
  const [entityTab, setEntityTab] = useState<'jurisdictions' | 'compliance' | 'pricing'>('jurisdictions');

  if (chapterId === 'us-compliance') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={MEDIA_ASSETS.rcmMetallicImg}
              alt="3D metallic US RCM & compliance emblem"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-cover border border-amber-400/40 shrink-0"
            />
            <div>
              <div className="text-xs text-slate-400">
                US Expansion Blueprint · Entity Setup, Healthcare Compliance &amp; RCM/Cyber Pricing
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                US Entity Cost, Regulatory Stack &amp; Commercial Pricing
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1520] border border-white/10">
            <button
              type="button"
              onClick={() => setEntityTab('jurisdictions')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                entityTab === 'jurisdictions'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Entity Costs
            </button>
            <button
              type="button"
              onClick={() => setEntityTab('compliance')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                entityTab === 'compliance'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Healthcare Compliance
            </button>
            <button
              type="button"
              onClick={() => setEntityTab('pricing')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                entityTab === 'pricing'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              AI Service Pricing
            </button>
          </div>
        </div>

        {entityTab === 'jurisdictions' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {US_ENTITY_OPTIONS.map((jur) => (
              <div
                key={jur.name}
                className={`rounded-xl border p-5 space-y-3 ${
                  jur.recommended
                    ? 'border-emerald-400/60 bg-emerald-500/10'
                    : 'border-white/10 bg-[#0D1520]/90'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-cyan-300">
                      {jur.recommended ? 'Recommended Phase-1 Path' : 'Alternative / Phase-2'}
                    </div>
                    <h3 className="mt-0.5 text-base font-semibold text-white">{jur.name}</h3>
                  </div>
                  <Building className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{jur.fitFor}</p>

                <div className="space-y-1.5 pt-2 border-t border-white/10 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Formation</span>
                    <span className="font-mono text-slate-200">{jur.formationUsd}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Annual Compliance</span>
                    <span className="font-mono text-slate-200">{jur.annualComplianceUsd}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Office / Desk</span>
                    <span className="font-mono text-slate-200">{jur.officeUsd}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-400">Staffing &amp; Immigration</span>
                    <span className="font-mono text-slate-200">{jur.staffAndVisaUsd}</span>
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F] border border-white/10 p-3 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-400">Year-1 Total (USD)</div>
                    <div className="text-sm font-mono font-semibold text-emerald-400">
                      {jur.totalYear1Usd}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-400 leading-relaxed">{jur.regulatoryNote}</div>
              </div>
            ))}
          </div>
        )}

        {entityTab === 'compliance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {US_COMPLIANCE_PILLARS.map((item) => (
              <div
                key={item.authority}
                className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-cyan-300">{item.authority}</div>
                    <h3 className="mt-0.5 text-base font-semibold text-white">{item.requirement}</h3>
                  </div>
                  <FileCheck2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.scope}</p>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Budgeted Compliance Cost</span>
                  <span className="font-mono text-emerald-300">{item.estCostUsd}</span>
                </div>
              </div>
            ))}
            <div className="md:col-span-2 rounded-xl border border-amber-500/25 bg-[#0D1520]/90 p-4 flex items-start gap-3 text-xs text-slate-300">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Strategic Compliance Advantage: </span>
                Launching RAAVAN &amp; OneCode as B2B administrative RCM &amp; coding automation with mandatory Human-in-the-Loop sign-off keeps Phase-1 outside FDA medical-device and clinical decision support oversight, so pilots can start soon after Delaware incorporation and BAA execution (company assumption: 45–60 days).
              </div>
            </div>
          </div>
        )}

        {entityTab === 'pricing' && (
          <div className="rounded-xl border border-white/10 bg-[#0D1520]/92 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-white">
                US Commercial Pricing — Healthcare RCM, Cybersecurity &amp; Agentix One
              </span>
              <span className="text-xs font-mono text-emerald-300">
                Blended ~72% Gross Margin (projection)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#06090F]/80 text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="py-3 px-4 font-medium">Service / Product Tier</th>
                    <th className="py-3 px-4 font-medium">Target Segment</th>
                    <th className="py-3 px-4 font-medium">One-Time Setup</th>
                    <th className="py-3 px-4 font-medium">Recurring Monthly</th>
                    <th className="py-3 px-4 font-medium">Gross Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-slate-200">
                  {US_SERVICE_PRICING.map((row) => (
                    <tr key={row.service}>
                      <td className="py-3 px-4 font-semibold text-white">{row.service}</td>
                      <td className="py-3 px-4 text-slate-300">{row.target}</td>
                      <td className="py-3 px-4 font-mono text-cyan-300">{row.setupFee}</td>
                      <td className="py-3 px-4 font-mono text-emerald-300">{row.monthlyFee}</td>
                      <td className="py-3 px-4 font-mono text-white">{row.margin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Chapter 09: Interactive Financial Data Visualization (Centered around $250K)
  const ask = capitalState.askAmountUsdK;
  const weightSum =
    capitalState.usExpansionPct +
    capitalState.infrastructurePct +
    capitalState.operationalReservesPct;

  const usPct = Math.round((capitalState.usExpansionPct / weightSum) * 100);
  const infraPct = Math.round((capitalState.infrastructurePct / weightSum) * 100);
  const reservePct = Math.max(0, 100 - usPct - infraPct);

  const usAmountK = Number(((ask * usPct) / 100).toFixed(1));
  const infraAmountK = Number(((ask * infraPct) / 100).toFixed(1));
  const reserveAmountK = Number((ask - usAmountK - infraAmountK).toFixed(1));

  const scaleFactor = 0.65 + (ask / 250) * 0.35;
  const runwayMonths = Math.round(10 + reserveAmountK / 19 + (ask / 250) * 3);
  const breakEvenMonth = ask >= 375 ? 'Month 8–10' : ask >= 250 ? 'Month 9–12' : 'Month 11–14';
  const paybackHorizon = ask >= 375 ? '15–20 Months' : ask >= 250 ? '18–24 Months' : '22–30 Months';

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const seg1Len = (usPct / 100) * circumference;
  const seg2Len = (infraPct / 100) * circumference;
  const seg3Len = (reservePct / 100) * circumference;

  const updateAsk = (val: number) => {
    onUpdateCapital((prev) => ({ ...prev, askAmountUsdK: val }));
  };

  const updateWeight = (
    key: 'usExpansionPct' | 'infrastructurePct' | 'operationalReservesPct',
    val: number,
  ) => {
    onUpdateCapital((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs text-slate-400">
            US RCM Services Investment Ask · Interactive Capital &amp; Margin Model
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
            ${ask}K Seed Ask — US Expansion, Infrastructure &amp; Reserves
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1520] border border-white/10">
          {INVESTMENT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => updateAsk(preset)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                ask === preset
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              ${preset}K{preset === 250 ? ' (Target)' : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-xl border border-emerald-500/25 bg-[#0D1520]/92 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-semibold text-white flex items-center gap-2">
              <Coins className="w-4 h-4 text-emerald-400" />
              Investment Amount &amp; Allocation Simulator
            </div>
            <span className="text-xs font-mono text-cyan-300">
              Range $100K – $500K
            </span>
          </div>

          <label className="block space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Adjust Seed Investment (Centered at $250K)</span>
              <span className="font-mono text-emerald-400 font-semibold tabular-nums">
                ${ask}K
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={500}
              step={25}
              value={ask}
              onChange={(e) => updateAsk(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-1">
            <div className="sm:col-span-5 flex flex-col items-center justify-center">
              <svg width="144" height="144" viewBox="0 0 144 144" className="-rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="18"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="18"
                  strokeDasharray={`${seg1Len} ${circumference}`}
                  strokeDashoffset={0}
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="18"
                  strokeDasharray={`${seg2Len} ${circumference}`}
                  strokeDashoffset={-seg1Len}
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="18"
                  strokeDasharray={`${seg3Len} ${circumference}`}
                  strokeDashoffset={-(seg1Len + seg2Len)}
                />
              </svg>
              <div className="-mt-[92px] mb-[48px] text-center">
                <div className="text-lg font-mono font-semibold text-white tabular-nums">
                  ${ask}K
                </div>
                <div className="text-[10px] text-slate-400">Total Capital</div>
              </div>
            </div>

            <div className="sm:col-span-7 space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-emerald-300">1. US Expansion</span>
                  <span className="font-mono text-white tabular-nums">
                    ${usAmountK}K ({usPct}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={65}
                  step={1}
                  value={capitalState.usExpansionPct}
                  onChange={(e) => updateWeight('usExpansionPct', Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
                <div className="text-[11px] text-slate-400">
                  Delaware C-Corp setup, immigration counsel, clearinghouse/payer onboarding, US sales &amp; pilots
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-cyan-300">2. Infrastructure</span>
                  <span className="font-mono text-white tabular-nums">
                    ${infraAmountK}K ({infraPct}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={55}
                  step={1}
                  value={capitalState.infrastructurePct}
                  onChange={(e) => updateWeight('infrastructurePct', Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
                <div className="text-[11px] text-slate-400">
                  US-region BAA-covered VPC, LLM/GPU compute, RAAVAN + OneCode &amp; CyberCop engineering
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-amber-300">3. Reserves</span>
                  <span className="font-mono text-white tabular-nums">
                    ${reserveAmountK}K ({reservePct}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={40}
                  step={1}
                  value={capitalState.operationalReservesPct}
                  onChange={(e) => updateWeight('operationalReservesPct', Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
                <div className="text-[11px] text-slate-400">
                  Working capital buffer, HIPAA/SOC 2 readiness, legal &amp; runway protection
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-3">
              <div className="text-[11px] text-slate-400">Gross Margin</div>
              <div className="mt-1 text-lg font-mono font-semibold text-emerald-400 tabular-nums">
                70% – 75%
              </div>
              <div className="text-[10px] text-slate-400">RCM SaaS + AI (projection)</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-3">
              <div className="text-[11px] text-slate-400">Y3 EBITDA Margin</div>
              <div className="mt-1 text-lg font-mono font-semibold text-cyan-300 tabular-nums">
                42%
              </div>
              <div className="text-[10px] text-slate-400">$1.1M / $2.6M, India leverage</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-3">
              <div className="text-[11px] text-slate-400">Break-Even</div>
              <div className="mt-1 text-lg font-mono font-semibold text-white tabular-nums">
                {breakEvenMonth}
              </div>
              <div className="text-[10px] text-slate-400">{runwayMonths} mo runway</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-3">
              <div className="text-[11px] text-slate-400">Capital ROI</div>
              <div className="mt-1 text-lg font-mono font-semibold text-amber-300 tabular-nums">
                {paybackHorizon}
              </div>
              <div className="text-[10px] text-slate-400">Practical payback</div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0D1520]/92 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                36-Month US RCM Revenue &amp; Margin Forecast ($K)
              </span>
              <span className="text-[11px] font-mono text-emerald-300">
                Scaled to ${ask}K
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#06090F]/80 text-slate-400 border-b border-white/10">
                  <tr>
                    <th className="py-2.5 px-3 font-medium">Horizon</th>
                    <th className="py-2.5 px-3 font-medium">US Groups / SMEs</th>
                    <th className="py-2.5 px-3 font-medium">Revenue</th>
                    <th className="py-2.5 px-3 font-medium">Op Cost</th>
                    <th className="py-2.5 px-3 font-medium">EBITDA / Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 font-mono tabular-nums">
                  {FINANCIAL_PROJECTIONS_BASE.map((row) => {
                    const rev = Math.round(row.revenueUsdK * scaleFactor);
                    const opCost = Math.round(row.opCostUsdK * (0.78 + (ask / 250) * 0.22));
                    const ebitda = rev - opCost;
                    const ebitdaMargin = rev > 0 ? Math.round((ebitda / rev) * 100) : 0;
                    const groups = Math.round(row.usGroups * scaleFactor);
                    const smes = Math.round(row.agentixMerchants * scaleFactor);

                    return (
                      <tr key={row.period}>
                        <td className="py-2.5 px-3 font-sans font-medium text-white">
                          {row.period}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300">
                          {groups} / {smes}
                        </td>
                        <td className="py-2.5 px-3 text-cyan-300">${rev}K</td>
                        <td className="py-2.5 px-3 text-slate-300">${opCost}K</td>
                        <td
                          className={`py-2.5 px-3 font-semibold ${
                            ebitda >= 0 ? 'text-emerald-400' : 'text-amber-300'
                          }`}
                        >
                          {ebitda >= 0 ? `+$${ebitda}K` : `-$${Math.abs(ebitda)}K`} ({ebitdaMargin}%)
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>
              Basis: $4.5K–$7.5K/mo RAAVAN Core retainers + 70%–75% projected gross margin via India AI delivery. All figures are company projections.
            </span>
            <a
              href={DATA_SOURCES.find((s) => s.id === 'gvr-us-rcm')?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
            >
              Market Proof: Grand View Research
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-[#06090F]/90 p-3.5 space-y-2.5 text-xs text-slate-200">
            <div>
              <span className="font-semibold text-amber-300">Non-Dilutive Runway Multiplier: </span>
              $150,000 Startup Credit Grants (AWS $5,000, NVIDIA GPU Credits, Zoho Startup Credits &amp; partner tech accreditations) + IIT Madras HTIC labs &amp; IIHMR clinical mentorship subsidize compute &amp; validation burn.
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <OrgLogoTile org="aws" compact />
              <OrgLogoTile org="nvidia" compact />
              <OrgLogoTile org="zoho" compact />
              <OrgLogoTile org="iitm-htic" compact />
              <OrgLogoTile org="iihmr" compact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
