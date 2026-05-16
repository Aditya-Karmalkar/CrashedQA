"use client";

import { Link as LinkIcon, MessageSquare, Database, CheckCircle2, AlertCircle, Code2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900">Integrations</h1>
          <p className="text-slate-500 mt-2 font-bold text-lg">Manage external data ingress and notification dispatchers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 max-w-4xl">
        <IntegrationRow 
          name="JIRA Software" 
          icon={<Database className="w-5 h-5 text-blue-600" />} 
          status="connected" 
          detail="Project: CRAS | Auto-bug filing active"
        />
        <IntegrationRow 
          name="Slack Workspace" 
          icon={<MessageSquare className="w-5 h-5 text-purple-600" />} 
          status="connected" 
          detail="Channel: #qa-swarm-alerts"
        />
        <IntegrationRow 
          name="GitHub Repository" 
          icon={<Code2 className="w-5 h-5 text-slate-900" />} 
          status="connected" 
          detail="Repo: pbl/Apps/CrashedQA"
        />
        <IntegrationRow 
          name="Mistral AI" 
          icon={<LinkIcon className="w-5 h-5 text-indigo-600" />} 
          status="connected" 
          detail="Model: mistral-small-latest"
        />
      </div>

      <div className="bg-slate-50 rounded-[32px] p-10 border border-dashed border-slate-200 text-center space-y-4">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-slate-100">
           <LinkIcon className="w-6 h-6 text-slate-400" />
        </div>
        <div>
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Add New Integration</h3>
          <p className="text-xs font-bold text-slate-400 mt-1">Connect your CI/CD pipeline or ticketing system.</p>
        </div>
      </div>
    </div>
  );
}

function IntegrationRow({ name, icon, status, detail }: { name: string, icon: React.ReactNode, status: 'connected' | 'error', detail: string }) {
  return (
    <div className="bg-white rounded-[24px] p-6 border border-slate-100 shadow-sm flex items-center justify-between hover:border-indigo-100 transition-all">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center">
          {icon}
        </div>
        <div>
          <h4 className="font-black text-slate-900">{name}</h4>
          <p className="text-xs font-bold text-slate-400">{detail}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full">
        {status === 'connected' ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <AlertCircle className="w-4 h-4 text-red-500" />}
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{status}</span>
      </div>
    </div>
  );
}
