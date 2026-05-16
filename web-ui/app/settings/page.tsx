"use client";

import { Settings, Shield, Zap, Terminal, Save, Lock } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen p-10 space-y-10 max-w-5xl">
      <div>
        <h1 className="text-4xl font-black tracking-tighter text-slate-900">System Config</h1>
        <p className="text-slate-500 mt-2 font-bold text-lg">Configure orchestration thresholds and LLM parameters.</p>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-10 space-y-10">
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-black text-slate-900">Orchestration Parameters</h3>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <SettingField label="Analysis Depth" value="L4 Comprehensive" />
              <SettingField label="Agent Timeout" value="45 seconds" />
              <SettingField label="Risk Threshold" value="80 / 100" />
              <SettingField label="Swarm Concurrency" value="6 Parallel Nodes" />
            </div>
          </section>

          <section className="space-y-6 pt-10 border-t border-slate-50">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-black text-slate-900">Security Credentials</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mistral API Key</p>
                  <p className="text-sm font-mono font-bold text-slate-600">••••••••••••••••••••••••••••</p>
                </div>
                <button className="text-xs font-black text-indigo-600 uppercase border-b border-indigo-600">Update</button>
              </div>
            </div>
          </section>
        </div>

        <div className="bg-slate-50 px-10 py-6 border-t border-slate-100 flex justify-between items-center">
          <p className="text-xs font-bold text-slate-400 italic">Last deployment sync: 4 minutes ago</p>
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 flex items-center gap-2 hover:bg-indigo-700 transition-all">
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingField({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <div className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus-within:bg-white focus-within:border-indigo-200 transition-all">
        {value}
      </div>
    </div>
  );
}
