"use client";

import { Cpu, Activity, Zap, Shield, Search, Database } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function SwarmPage() {
  return (
    <div className="min-h-screen p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900">Agent Swarm</h1>
          <p className="text-slate-500 mt-2 font-bold text-lg">Diagnostics and task distribution for autonomous specialist nodes.</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-6 py-3 flex items-center gap-3">
          <Activity className="w-4 h-4 text-indigo-600 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-indigo-700">All Nodes Healthy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AgentCard 
          name="SecurityAgent" 
          icon={<Shield className="w-6 h-6" />} 
          description="SQLi, XSS, and broken authentication specialist."
          load="23%"
          latency="1.2s"
          status="online"
        />
        <AgentCard 
          name="RegressionAgent" 
          icon={<Zap className="w-6 h-6" />} 
          description="Legacy math and edge-case testing orchestrator."
          load="14%"
          latency="0.8s"
          status="online"
        />
        <AgentCard 
          name="DatabaseAgent" 
          icon={<Database className="w-6 h-6" />} 
          description="Schema integrity and consistency validation."
          load="0%"
          latency="--"
          status="ready"
        />
        <AgentCard 
          name="PerfAgent" 
          icon={<Activity className="w-6 h-6" />} 
          description="Low-latency and high-throughput bottleneck detection."
          load="45%"
          latency="3.1s"
          status="online"
        />
        <AgentCard 
          name="LogicBrain" 
          icon={<Cpu className="w-6 h-6" />} 
          description="High-level orchestration and reasoning core."
          load="88%"
          latency="4.5s"
          status="active"
        />
      </div>
    </div>
  );
}

function AgentCard({ name, icon, description, load, latency, status }: { name: string, icon: React.ReactNode, description: string, load: string, latency: string, status: string }) {
  return (
    <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-100 transition-all group">
      <div className="flex justify-between items-start mb-8">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
          {icon}
        </div>
        <div className={cn(
          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
          status === 'online' || status === 'active' ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
        )}>
          {status}
        </div>
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-2">{name}</h3>
      <p className="text-xs font-bold text-slate-400 leading-relaxed mb-8">
        {description}
      </p>
      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-50">
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">CPU Load</p>
          <p className="text-sm font-black text-slate-900">{load}</p>
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Latency</p>
          <p className="text-sm font-black text-slate-900">{latency}</p>
        </div>
      </div>
    </div>
  );
}
