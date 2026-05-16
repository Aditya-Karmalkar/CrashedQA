"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal, Cpu, Shield, Search, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_BASE = "http://localhost:8080";

export default function TracePage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [status, setStatus] = useState("idle");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/status`);
        const data = await res.json();
        setLogs(data.logs || []);
        setStatus(data.status);
      } catch (e) {
        console.error("Trace polling error", e);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="min-h-screen p-10 space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-900">Intelligence Trace</h1>
          <p className="text-slate-500 mt-2 font-bold">Deep-dive into real-time agent reasoning and swarm coordination.</p>
        </div>
        <div className="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl px-6 py-3 shadow-sm">
          <div className={cn("w-2 h-2 rounded-full", status === "running" ? "bg-indigo-500 animate-pulse" : "bg-slate-300")} />
          <span className="text-xs font-black uppercase tracking-widest text-slate-600">{status}</span>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-250px)]">
        <div className="px-8 py-5 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <div className="flex items-center gap-3">
            <Terminal className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-black text-slate-900 uppercase tracking-tight">System Console</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mistral-Small-Latest</div>
            <div className="w-px h-4 bg-slate-200" />
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Layered Observation</div>
          </div>
        </div>
        
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-4 font-mono text-xs leading-relaxed custom-scrollbar">
          {logs.map((log, i) => (
            <div key={i} className={cn(
              "flex gap-6 p-4 rounded-2xl border transition-all",
              log.layer === "error" ? "bg-red-50 border-red-100 text-red-700" :
              log.layer === "L0" ? "bg-indigo-50 border-indigo-100 text-indigo-700" :
              "bg-slate-50 border-slate-100 text-slate-600"
            )}>
              <div className="w-20 shrink-0 opacity-40 font-black text-[10px] pt-0.5">{log.timestamp || '00:00:00'}</div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className={cn("px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest", 
                    log.layer === "L0" ? "bg-indigo-200" : "bg-slate-200"
                  )}>{log.layer || "TRACE"}</span>
                  <div className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="font-bold opacity-60">System Ingress</span>
                </div>
                <p className="font-bold tracking-tight text-sm">{log.msg}</p>
              </div>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-6">
              <Cpu className="w-12 h-12 opacity-10" />
              <p className="text-xs font-black uppercase tracking-[2px]">Awaiting engineering stream...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
