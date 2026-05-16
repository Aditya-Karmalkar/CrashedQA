"use client";

import { useState, useEffect } from "react";
import { ShieldAlert, ShieldCheck, AlertTriangle, ArrowRight, Filter, Download } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_BASE = "http://localhost:8080";

export default function RisksPage() {
  const [risks, setRisks] = useState<any[]>([]);
  const [verdict, setVerdict] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/status`);
        const data = await res.json();
        setRisks(data.risk_queue || []);
        setVerdict(data.verdict || null);
      } catch (e) {
        console.error("Risks polling error", e);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900">Risk Portfolio</h1>
          <p className="text-slate-500 mt-2 font-bold text-lg">Centralized registry of architectural findings and security evidence.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl text-sm font-black text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 rounded-2xl text-sm font-black text-white hover:bg-slate-800 transition-all shadow-xl shadow-slate-100">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Verdict Summary */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Release Verdict</p>
              <div className="flex items-center gap-6">
                <div className="text-6xl font-black text-slate-900 tracking-tighter">{verdict?.final_risk_score || "--"}</div>
                <div className={cn(
                  "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[2px] border-2",
                  verdict?.recommendation === "HOLD" ? "bg-red-50 text-red-600 border-red-100" : "bg-emerald-50 text-emerald-600 border-emerald-100"
                )}>
                  {verdict?.recommendation || "PENDING"}
                </div>
              </div>
              <p className="text-xs font-bold text-slate-500 leading-relaxed">
                Aggregated audit risk score across all specialist dimensions.
              </p>
            </div>
            <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12 group-hover:rotate-0 transition-transform">
              <ShieldCheck className="w-32 h-32" />
            </div>
          </div>

          <div className="bg-indigo-600 rounded-[32px] p-8 text-white space-y-6 shadow-2xl shadow-indigo-100">
            <h3 className="text-xl font-black leading-tight">Remediation Guide</h3>
            <p className="text-xs font-bold text-indigo-100 leading-relaxed">
              Based on the current swarm analytics, we recommend patching SQL injection vulnerabilities in `mock_server/app.py` before final staging.
            </p>
            <button className="flex items-center gap-2 text-sm font-black group-hover:gap-4 transition-all pt-4 border-t border-indigo-500 w-full">
              View Remediation Steps <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Detailed Risk List */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] p-10 border border-slate-100 shadow-sm space-y-10">
          <h3 className="text-2xl font-black text-slate-900">Documented Findings</h3>
          <div className="space-y-6">
            {risks.length > 0 ? risks.map((risk, i) => (
              <RiskCard key={i} risk={risk} />
            )) : (
              <div className="py-20 text-center space-y-4">
                <ShieldCheck className="w-16 h-16 text-slate-100 mx-auto" />
                <p className="text-sm font-black text-slate-300 uppercase tracking-widest">No active findings in queue</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskCard({ risk }: { risk: any }) {
  const score = risk.score ?? risk.risk_score ?? 0;
  return (
    <div className="p-8 rounded-[28px] border border-slate-50 bg-slate-50/30 hover:bg-white hover:border-slate-100 hover:shadow-xl hover:shadow-slate-100 transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
              score > 80 ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-600"
            )}>{risk.dimension || "Security"}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
            <span className="text-sm font-black text-slate-900">{risk.module}</span>
          </div>
          <h4 className="text-xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
            {score > 80 ? "Critical Vulnerability" : "High Risk Observation"}
          </h4>
        </div>
        <div className="text-3xl font-black text-slate-900 opacity-20 group-hover:opacity-100 transition-opacity">
          {score}%
        </div>
      </div>
      <p className="text-sm font-bold text-slate-500 leading-relaxed max-w-2xl">
        {risk.reasoning || risk.rationale || "Detailed intelligence evidence pending swarm analysis."}
      </p>
    </div>
  );
}
