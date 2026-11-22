import { useState } from "react";
import { 
  TrendingUp, Clock, Users, ShieldCheck, Award, 
  Layers, BarChart3, PieChart as PieIcon, Activity, CheckCircle2,
  ChevronRight, ArrowUpRight
} from "lucide-react";

// 1. Fulfillment Velocity Data
const velocityData = [
  { sector: "IT & Cloud", iitcDays: 14, marketAvg: 38, pct: "-63%" },
  { sector: "Precision Mfg", iitcDays: 12, marketAvg: 32, pct: "-62%" },
  { sector: "BFSI & Risk", iitcDays: 16, marketAvg: 42, pct: "-61%" },
  { sector: "Infrastructure", iitcDays: 15, marketAvg: 36, pct: "-58%" },
  { sector: "Supply Chain", iitcDays: 9, marketAvg: 25, pct: "-64%" },
  { sector: "Enterprise Ops", iitcDays: 8, marketAvg: 22, pct: "-63%" },
];

// 2. Sector Distribution Data
const sectorDistribution = [
  { name: "Information Technology", value: 34, color: "#2563EB", subtext: "Cloud, DevOps, Full-Stack" },
  { name: "Manufacturing & Trades", value: 26, color: "#0D9488", subtext: "CNC, Automation, Electrical" },
  { name: "Banking & Financial Services", value: 18, color: "#0B1D30", subtext: "Risk, GRC, Compliance" },
  { name: "Logistics & Supply Chain", value: 12, color: "#F59E0B", subtext: "Warehousing, Fleet, WMS" },
  { name: "Engineering & Infrastructure", value: 10, color: "#8B5CF6", subtext: "Civil, EPC, MEP Projects" },
];

// 3. Quarterly Placement Trend
const retentionTrend = [
  { quarter: "Q1", placements: 340, retentionRate: 94.2, height: 45 },
  { quarter: "Q2", placements: 580, retentionRate: 95.1, height: 65 },
  { quarter: "Q3", placements: 890, retentionRate: 95.8, height: 85 },
  { quarter: "Q4", placements: 1240, retentionRate: 96.5, height: 100 },
];

export default function WorkforceCharts3D() {
  const [activeChart, setActiveChart] = useState<"velocity" | "distribution" | "retention">("velocity");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);

  const maxDays = 45;

  return (
    <div className="w-full space-y-6">
      
      {/* 3D Dashboard Shell */}
      <div className="rounded-3xl bg-white border border-slate-200 shadow-2xl glass-3d-surface card-3d-tilt p-6 md:p-8">
        
        {/* Header & Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                3D Analytical Intelligence
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#0B1D30] tracking-tight">
              Enterprise Recruitment Analytics & SLA Benchmarks
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Live comparative turnaround speed, sector volume distribution, and first-year placement retention.
            </p>
          </div>

          {/* 3D Mode Selector Buttons */}
          <div className="flex items-center p-1.5 bg-slate-100 rounded-xl border border-slate-200 shrink-0 self-start md:self-center">
            <button
              onClick={() => setActiveChart("velocity")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeChart === "velocity"
                  ? "bg-[#0B1D30] text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Clock className="h-3.5 w-3.5" /> Hiring Speed (Days)
            </button>
            <button
              onClick={() => setActiveChart("distribution")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeChart === "distribution"
                  ? "bg-[#0B1D30] text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <PieIcon className="h-3.5 w-3.5" /> Sector Breakdown
            </button>
            <button
              onClick={() => setActiveChart("retention")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeChart === "retention"
                  ? "bg-[#0B1D30] text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <TrendingUp className="h-3.5 w-3.5" /> Retention SLA
            </button>
          </div>
        </div>

        {/* Dynamic 3D Graph Views */}
        <div className="py-6 min-h-[360px] flex items-center justify-center">
          
          {/* 1. 3D VELOCITY BAR CHART */}
          {activeChart === "velocity" && (
            <div className="w-full space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2 px-1">
                <span>Average Time-to-Fill in Business Days (Lower is faster)</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 font-bold text-[#0B1D30]">
                    <span className="h-3 w-3 rounded bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] shadow-xs"></span> 
                    IITC Turnaround
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                    <span className="h-3 w-3 rounded bg-slate-300"></span> 
                    Industry Average
                  </span>
                </div>
              </div>

              {/* 3D Bar Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-4">
                {velocityData.map((item, idx) => {
                  const iitcHeight = Math.round((item.iitcDays / maxDays) * 160);
                  const marketHeight = Math.round((item.marketAvg / maxDays) * 160);

                  return (
                    <div 
                      key={idx}
                      onMouseEnter={() => setHoveredBar(idx)}
                      onMouseLeave={() => setHoveredBar(null)}
                      className={`p-3.5 rounded-2xl border transition-all duration-300 flex flex-col justify-between items-center text-center cursor-pointer ${
                        hoveredBar === idx 
                          ? "bg-blue-50/70 border-blue-300 shadow-xl scale-105" 
                          : "bg-slate-50/60 border-slate-200/80 hover:bg-slate-50"
                      }`}
                    >
                      {/* Top Metric */}
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100/80 px-2 py-0.5 rounded-full mb-3">
                        {item.pct} Time
                      </span>

                      {/* 3D Vertical Columns */}
                      <div className="h-[170px] w-full flex items-end justify-center gap-2.5 pb-2 border-b border-slate-200">
                        {/* IITC 3D Bar */}
                        <div className="flex flex-col items-center group/bar relative">
                          <span className="text-[10px] font-black text-[#2563EB] mb-1">
                            {item.iitcDays}d
                          </span>
                          <div 
                            style={{ height: `${iitcHeight}px` }}
                            className="w-5 rounded-t-lg bg-gradient-to-t from-[#1D4ED8] via-[#2563EB] to-[#60A5FA] shadow-md relative overflow-hidden transition-all duration-500"
                          >
                            <div className="absolute top-0 inset-x-0 h-1 bg-white/60"></div>
                          </div>
                        </div>

                        {/* Industry Average 3D Bar */}
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] font-semibold text-slate-400 mb-1">
                            {item.marketAvg}d
                          </span>
                          <div 
                            style={{ height: `${marketHeight}px` }}
                            className="w-5 rounded-t-lg bg-gradient-to-t from-slate-400 to-slate-200 shadow-xs relative"
                          >
                            <div className="absolute top-0 inset-x-0 h-1 bg-white/40"></div>
                          </div>
                        </div>
                      </div>

                      {/* Label */}
                      <span className="text-xs font-bold text-[#0B1D30] pt-2 line-clamp-1">
                        {item.sector}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Summary Banner */}
              <div className="p-3.5 bg-blue-50/80 border border-blue-200 rounded-xl text-xs text-[#0B1D30] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                <span className="font-medium">
                  ⚡ <strong>Speed Advantage:</strong> Pre-evaluated talent networks reduce average employer hiring cycles from <strong>38 days</strong> down to <strong>14 days</strong>.
                </span>
                <span className="font-bold text-[#2563EB] shrink-0">14-Day Delivery Commitment</span>
              </div>

            </div>
          )}

          {/* 2. 3D SECTOR BREAKDOWN (ISOMETRIC MULTI-TIER DONUT & METRICS) */}
          {activeChart === "distribution" && (
            <div className="w-full grid md:grid-cols-12 gap-8 items-center">
              
              {/* Left 5 Cols: 3D Ring Visualization */}
              <div className="md:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-200 relative">
                
                {/* SVG 3D Isometric Donut */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="38" stroke="#E2E8F0" strokeWidth="12" fill="none" />
                    {/* IT: 34% -> 81.3 */}
                    <circle cx="50" cy="50" r="38" stroke="#2563EB" strokeWidth="12" fill="none"
                      strokeDasharray="81.3 238.7" strokeDashoffset="0" />
                    {/* Mfg: 26% -> 62.2 */}
                    <circle cx="50" cy="50" r="38" stroke="#0D9488" strokeWidth="12" fill="none"
                      strokeDasharray="62.2 238.7" strokeDashoffset="-81.3" />
                    {/* BFSI: 18% -> 43 */}
                    <circle cx="50" cy="50" r="38" stroke="#0B1D30" strokeWidth="12" fill="none"
                      strokeDasharray="43 238.7" strokeDashoffset="-143.5" />
                    {/* Logistics: 12% -> 28.6 */}
                    <circle cx="50" cy="50" r="38" stroke="#F59E0B" strokeWidth="12" fill="none"
                      strokeDasharray="28.6 238.7" strokeDashoffset="-186.5" />
                    {/* Infrastructure: 10% -> 23.8 */}
                    <circle cx="50" cy="50" r="38" stroke="#8B5CF6" strokeWidth="12" fill="none"
                      strokeDasharray="23.8 238.7" strokeDashoffset="-215.1" />
                  </svg>

                  {/* 3D Center Hub */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-black text-[#0B1D30]">100%</span>
                    <span className="text-[10px] uppercase font-bold text-slate-500">Active Supply</span>
                  </div>
                </div>

                <span className="text-[11px] text-slate-500 font-medium mt-4">
                  Multi-Industry Certified Workforce Distribution
                </span>
              </div>

              {/* Right 7 Cols: Interactive Sector List */}
              <div className="md:col-span-7 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Sector Placement Ratios
                </h4>

                <div className="space-y-2.5">
                  {sectorDistribution.map((sec, i) => (
                    <div 
                      key={i}
                      onMouseEnter={() => setHoveredSector(i)}
                      onMouseLeave={() => setHoveredSector(null)}
                      className={`p-3 rounded-xl border transition-all flex items-center justify-between ${
                        hoveredSector === i
                          ? "bg-slate-50 border-slate-300 shadow-md translate-x-1"
                          : "bg-white border-slate-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span 
                          className="h-3.5 w-3.5 rounded-full shrink-0 shadow-xs" 
                          style={{ backgroundColor: sec.color }}
                        />
                        <div>
                          <strong className="block text-xs text-[#0B1D30] font-bold">
                            {sec.name}
                          </strong>
                          <span className="text-[11px] text-slate-500">{sec.subtext}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-mono font-extrabold text-sm text-[#0B1D30]">
                          {sec.value}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* 3. 3D RETENTION & VOLUME CURVE */}
          {activeChart === "retention" && (
            <div className="w-full space-y-6">
              
              <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                <span>Annual Candidate Placement Volume & 1-Year Retention Stability</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" /> 96.5% 1-Year Retention SLA
                </span>
              </div>

              {/* 3D Wave Area Visualization */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                {retentionTrend.map((q, idx) => (
                  <div 
                    key={idx}
                    className="p-5 rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-slate-200/90 shadow-sm flex flex-col justify-between items-center text-center space-y-4"
                  >
                    <div className="w-full flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="text-sm font-black text-[#0B1D30]">{q.quarter}</span>
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                        {q.retentionRate}% Retention
                      </span>
                    </div>

                    <div className="my-2">
                      <span className="text-3xl font-extrabold text-[#2563EB] tracking-tight block">
                        {q.placements}+
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">Verified Placements</span>
                    </div>

                    {/* Progress Fill */}
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        style={{ width: `${q.height}%` }}
                        className="h-full bg-gradient-to-r from-[#2563EB] to-[#0D9488] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 bg-emerald-50/80 border border-emerald-200 rounded-xl text-xs text-[#0B1D30] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                <span className="font-medium">
                  🛡️ <strong>Replacement Protection:</strong> Every permanent placement includes a contractually guaranteed <strong>90-day replacement policy</strong> to safeguard organizational investments.
                </span>
                <span className="font-bold text-emerald-700 shrink-0">100% Placement Assurance</span>
              </div>

            </div>
          )}

        </div>

        {/* 3D Floating Metrics Footer */}
        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Avg Time-to-Fill</span>
            <div className="text-xl font-extrabold text-[#0B1D30] mt-0.5">14 Business Days</div>
            <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">↓ 58% vs Industry Benchmark</span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">1-Year Retention</span>
            <div className="text-xl font-extrabold text-[#0D9488] mt-0.5">96.5% Success Rate</div>
            <span className="text-[10px] text-slate-500 block mt-0.5">Backed by replacement SLA</span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Pre-Vetted Database</span>
            <div className="text-xl font-extrabold text-[#2563EB] mt-0.5">25,000+ Profiles</div>
            <span className="text-[10px] text-slate-500 block mt-0.5">Multi-tier verified credentials</span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 shadow-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Statutory Compliance</span>
            <div className="text-xl font-extrabold text-[#0B1D30] mt-0.5">100% Adherence</div>
            <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">Labor laws, PF & ESIC aligned</span>
          </div>
        </div>

      </div>

    </div>
  );
}
