"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Terminal as TerminalIcon,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Zap,
  ChevronRight,
  Database,
  MessageSquare,
  Cpu,
  Search,
  Bell,
  ArrowUpRight,
  User,
  ArrowRightCircle,
  Activity,
  Code2,
  Shield,
  Layers,
  FileText,
  Brain,
  Link as LinkIcon
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const API_BASE = "http://localhost:8080";

export default function Dashboard() {
  const [status, setStatus] = useState("idle");
  const [logs, setLogs] = useState<any[]>([]);
  const [riskQueue, setRiskQueue] = useState<any[]>([]);
  const [verdict, setVerdict] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "running") {
      const interval = setInterval(async () => {
        try {
          const res = await fetch(`${API_BASE}/status`);
          const data = await res.json();
          setLogs(data.logs || []);
          setRiskQueue(data.risk_queue || []);
          setVerdict(data.verdict || null);

          if (data.status === "completed" || data.status === "failed") {
            setStatus(data.status);
            clearInterval(interval);
          }
        } catch (e) {
          console.error("Polling error", e);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [status]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const startAudit = async () => {
    setStatus("running");
    setLogs([]);
    setRiskQueue([]);
    setVerdict(null);
    try {
      await fetch(`${API_BASE}/start`, { method: "POST" });
    } catch (e) {
      setStatus("failed");
      setLogs([{ msg: "Error: API connection failed.", layer: "error" }]);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafbfc]">
      {/* Top Navigation */}
      <header className="h-20 border-b border-slate-100 bg-white/80 backdrop-blur-xl sticky top-0 z-50 px-10 flex items-center justify-between">
        <div className="flex items-center bg-slate-50 border border-slate-200/60 rounded-2xl px-4 py-2.5 w-96 focus-within:bg-white focus-within:border-indigo-200 transition-all shadow-sm">
          <Search className="w-4 h-4 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Search system logs or agents..."
            className="bg-transparent border-none outline-none text-sm w-full font-semibold text-slate-600 placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-6">
          <button className="relative p-2 text-slate-400 hover:text-slate-900 transition-colors">
            <Bell className="w-5 h-5" />
            {status === "completed" && <div className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white" />}
          </button>
          <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
            <div className="text-right">
              <p className="text-sm font-black text-slate-900 leading-none tracking-tight">CrashedQA Admin</p>
              <p className="text-[10px] font-black text-slate-400 mt-1 uppercase tracking-[1px]">Orchestrator Node</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-lg">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      <div className="p-10 space-y-10 max-w-[1600px] mx-auto">
        {/* Hero Section */}
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-[1000] tracking-tighter text-slate-900">Command Center</h1>
            </div>
          </div>
          <button
            onClick={startAudit}
            disabled={status === "running"}
            className={cn(
              "px-8 py-4 rounded-[20px] font-black text-sm shadow-2xl transition-all active:scale-95 flex items-center gap-3",
              status === "running"
                ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200"
            )}
          >
            {status === "running" ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
            {status === "running" ? "Running Intelligence Pipeline..." : "Execute Audit Swarm"}
          </button>
        </div>

        {/* Top Metric Grid */}
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-9 space-y-8">
            <div className="grid grid-cols-3 gap-6">
              <MetricCard
                title="System Risk"
                value={verdict ? `${verdict.final_risk_score}` : "00"}
                subValue={verdict ? verdict.recommendation : "Idle"}
                color="blue"
              />
              <MetricCard
                title="Swarm Nodes"
                value={status === "running" ? "6" : "0"}
                subValue="Active Agents"
                color="peach"
              />
              <MetricCard
                title="Certainty"
                value={verdict ? "99.4%" : "--"}
                subValue="Inference Score"
                color="gray"
              />
            </div>

            {/* Main Area: Analytics & Trends */}
            <div className="grid grid-cols-2 gap-8">
              {/* Risk Trends (Mocking dynamic data based on verdict) */}
              <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm flex flex-col h-[400px]">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-lg font-black text-slate-900">Intelligence Distribution</h3>
                  <div className="flex items-center gap-2">
                    {status === "running" && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />}
                    <div className="bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-500 uppercase tracking-tighter">
                      {status === "running" ? "Processing..." : "Real-time"}
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex items-end gap-4 pb-4 px-2">
                  {['Sec', 'Perf', 'Func', 'A11y', 'Reg', 'AI'].map((label, i) => {
                    // Find the risk for this dimension if it exists
                    const dimMap: any = { 'Sec': 'Security', 'Perf': 'Performance', 'Func': 'Functional', 'A11y': 'Accessibility', 'Reg': 'Regression', 'AI': 'AI Quality' };
                    const risk = riskQueue.find(r => r.dimension === dimMap[label]);
                    const score = risk ? (risk.score ?? risk.risk_score ?? 0) : 0;
                    
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                        <div className="flex-1 w-full flex items-end relative">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ 
                              height: status === "running" 
                                ? [ "20%", "60%", "40%", "80%", "30%"] // Pulsing animation while running
                                : `${score}%` 
                            }}
                            transition={status === "running" ? { 
                              duration: 2, 
                              repeat: Infinity, 
                              delay: i * 0.2,
                              ease: "easeInOut"
                            } : { duration: 0.8, type: "spring" }}
                            className={cn(
                              "w-full rounded-2xl transition-all shadow-lg",
                              score > 80 ? "bg-gradient-to-t from-red-600 to-red-400" : 
                              score > 50 ? "bg-gradient-to-t from-orange-500 to-orange-300" :
                              score > 0 ? "bg-gradient-to-t from-indigo-600 to-indigo-400" : "bg-slate-50"
                            )}
                          />
                          {score > 0 && status !== "running" && (
                            <motion.span 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className={cn(
                                "absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-black",
                                score > 80 ? "text-red-600" : score > 50 ? "text-orange-500" : "text-indigo-600"
                              )}
                            >
                              {score}%
                            </motion.span>
                          )}
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-900 transition-colors">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Trace */}
              <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm h-[400px] flex flex-col overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-black text-slate-900">Orchestration Trace</h3>
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", status === "running" ? "bg-indigo-500 animate-pulse" : "bg-slate-300")} />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Thread</span>
                  </div>
                </div>
                <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-3 font-mono text-[11px] leading-relaxed pr-2 custom-scrollbar">
                  {logs.map((log, i) => (
                    <div key={i} className={cn(
                      "p-3 rounded-2xl border border-transparent transition-all",
                      log.layer === "error" ? "bg-red-50 text-red-700" :
                        log.layer === "L0" ? "bg-indigo-50 text-indigo-700" :
                          "bg-slate-50 text-slate-600"
                    )}>
                      <span className="opacity-40 font-bold mr-2">{log.timestamp || '00:00:00'}</span>
                      <span className="font-bold">{log.msg}</span>
                    </div>
                  ))}
                  {logs.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-4">
                      <div className="w-10 h-10 border-2 border-slate-100 border-t-indigo-500 rounded-full animate-spin" />
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">System Ready</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Swarm Table */}
            <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-lg font-black text-slate-900">Agent Performance Analytics</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                </div>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="text-[11px] font-black text-slate-400 uppercase tracking-widest text-left border-b border-slate-100">
                    <th className="pb-4 px-4">Agent Node</th>
                    <th className="pb-4 px-4">Dimension</th>
                    <th className="pb-4 px-4">Certainty</th>
                    <th className="pb-4 px-4">Impact</th>
                    <th className="pb-4 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {riskQueue.length > 0 ? riskQueue.map((risk, i) => {
                    const score = risk.score ?? risk.risk_score ?? 0;
                    return (
                      <TableRow
                        key={i}
                        task={risk.module || "Unknown Agent"}
                        date={risk.dimension || "General"}
                        accuracy={`${score}%`}
                        duration={score > 80 ? "Critical" : "High"}
                        status={score > 80 ? "failed" : "warning"}
                        hasIntegrations={!!(risk.jira || risk.slack)}
                      />
                    );
                  }) : (
                    <>
                      <TableRow task="SecurityAgent" date="Security" accuracy="--" duration="--" status="success" />
                      <TableRow task="RegressionAgent" date="Regression" accuracy="--" duration="--" status="success" />
                      <TableRow task="PerformanceAgent" date="Performance" accuracy="--" duration="--" status="success" />
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Insights */}
          <div className="col-span-12 lg:col-span-3 space-y-8">
            <div className="space-y-4">
              <ImpactCard
                label="Audit Latency"
                value={status === "completed" ? "42.1s" : "--"}
                sub="Processing time"
                theme="dark"
              />
              <ImpactCard
                label="Risk Mitigated"
                value={verdict ? `${verdict.initial_risk_score - verdict.final_risk_score} pts` : "0 pts"}
                sub="Delta change"
                theme="light"
              />
            </div>

            <div className="bg-indigo-900 rounded-[32px] p-8 text-white space-y-6 shadow-2xl shadow-indigo-100">
              <h4 className="text-xl font-black leading-tight">Engineering Intelligence Node</h4>
              <p className="text-xs font-bold text-indigo-200 leading-relaxed">
                Autonomous quality orchestration active. Monitoring Mistral LLM inference and agent swarm coordination.
              </p>
              <div className="pt-4 flex items-center gap-4 border-t border-indigo-800">
                <div className="flex-1 h-1.5 bg-indigo-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ 
                      width: status === "running" ? "60%" : verdict ? `${100 - (verdict.final_risk_score ?? 0)}%` : "100%" 
                    }}
                    className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                  />
                </div>
                <span className="text-[10px] font-black uppercase">{status === "running" ? "Syncing" : "Quality Index"}</span>
              </div>
            </div>

            <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm flex flex-col h-[700px]">
              <div className="flex justify-between items-center mb-8 shrink-0">
                <h3 className="text-lg font-black text-slate-900">Critical Insights</h3>
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <FileText className="w-4 h-4" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto pr-4 space-y-8 custom-scrollbar scroll-smooth">
                {riskQueue.length > 0 ? riskQueue.map((risk, i) => (
                  <InsightItem
                    key={i}
                    title={risk.module || "Unknown Module"}
                    desc={risk.reasoning || risk.rationale || "In-depth analysis pending..."}
                    color={(risk.score ?? risk.risk_score ?? 0) > 80 ? "orange" : "indigo"}
                    jira={risk.jira}
                    slack={risk.slack}
                  />
                )) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10">
                    <div className="w-16 h-16 bg-slate-50 rounded-[24px] flex items-center justify-center mb-4">
                      <ShieldCheck className="w-8 h-8 text-slate-200" />
                    </div>
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">No Active Risks</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ChatWidget />
    </div>
  );
}

function MetricCard({ title, value, subValue, color }: { title: string, value: string, subValue: string, color: 'peach' | 'blue' | 'gray' }) {
  const themes = {
    peach: "bg-indigo-50 text-indigo-700",
    blue: "bg-indigo-600 text-white shadow-indigo-200",
    gray: "bg-slate-100 text-slate-600"
  };
  return (
    <div className={cn("rounded-[32px] p-8 space-y-6 transition-transform hover:scale-105 cursor-pointer relative group", themes[color])}>
      <div className="space-y-1">
        <h4 className={cn("text-xs font-black uppercase tracking-widest", color === 'blue' ? "text-indigo-200" : "text-slate-400")}>{title}</h4>
        <p className={cn("text-[10px] font-bold", color === 'blue' ? "text-indigo-100" : "text-slate-400")}>{subValue}</p>
      </div>
      <div className="flex justify-between items-end">
        <span className={cn("text-5xl font-black tracking-tighter", color === 'blue' ? "text-white" : "text-slate-900")}>{value}</span>
        <div className={cn("p-2 rounded-full", color === 'blue' ? "bg-white text-indigo-600" : "bg-slate-900 text-white")}>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

function ImpactCard({ label, value, sub, theme }: { label: string, value: string, sub: string, theme: 'dark' | 'light' }) {
  return (
    <div className={cn(
      "rounded-[24px] px-8 py-6 flex items-center justify-between shadow-sm border",
      theme === 'dark' ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-100 text-slate-900"
    )}>
      <div className="flex items-center gap-4">
        <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center", theme === 'dark' ? "bg-white/10" : "bg-slate-50")}>
          <Activity className="w-5 h-5" />
        </div>
        <div>
          <p className="text-lg font-black leading-none">{value}</p>
          <p className={cn("text-[10px] font-bold mt-1 uppercase tracking-tighter", theme === 'dark' ? "text-slate-400" : "text-slate-500")}>{sub}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={cn("text-[10px] font-black uppercase tracking-widest opacity-40")}>{label}</p>
      </div>
    </div>
  );
}

function TableRow({ task, date, accuracy, duration, status, hasIntegrations }: { task: string, date: string, accuracy: string, duration: string, status: 'success' | 'warning' | 'failed', hasIntegrations?: boolean }) {
  return (
    <tr className="group hover:bg-slate-50/50 transition-colors">
      <td className="py-5 px-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-black text-slate-900">{task}</span>
          {hasIntegrations && (
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
          )}
        </div>
      </td>
      <td className="py-5 px-4 text-xs font-bold text-slate-500 uppercase tracking-tight">{date}</td>
      <td className="py-5 px-4 text-sm font-black text-slate-900">{accuracy}</td>
      <td className="py-5 px-4 text-xs font-bold text-slate-500">{duration}</td>
      <td className="py-5 px-4 text-right">
        <div className={cn(
          "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
          status === 'success' ? "text-emerald-600 bg-emerald-50" :
            status === 'warning' ? "text-orange-600 bg-orange-50" :
              "text-red-600 bg-red-50"
        )}>
          {status}
        </div>
      </td>
    </tr>
  );
}

function InsightItem({ title, desc, color, jira, slack }: { title: string, desc: string, color: 'indigo' | 'orange' | 'emerald', jira?: any, slack?: any }) {
  return (
    <div className="space-y-4 group cursor-pointer border-l-2 border-slate-100 pl-6 hover:border-indigo-500 transition-all py-2">
      <div className="space-y-1">
        <h5 className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{title}</h5>
        <p className="text-xs font-bold text-slate-500 leading-relaxed">{desc}</p>
      </div>
      
      {(jira || slack) && (
        <div className="flex flex-wrap gap-2 pt-1">
          {jira && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg group/badge hover:bg-white hover:border-blue-200 transition-all">
              <LinkIcon className="w-3 h-3 text-blue-500" />
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">{jira.id}</span>
              <span className="text-[9px] font-black text-blue-600 uppercase tracking-tighter opacity-0 group-hover/badge:opacity-100 transition-opacity ml-1">JIRA</span>
            </div>
          )}
          {slack && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg group/badge hover:bg-white hover:border-emerald-200 transition-all">
              <MessageSquare className="w-3 h-3 text-emerald-500" />
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-tighter">{slack.channel}</span>
              <span className="text-[9px] font-black text-emerald-600 uppercase tracking-tighter opacity-0 group-hover/badge:opacity-100 transition-opacity ml-1">SLACK</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string, content: string }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:8080/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'swarm', content: data.response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'swarm', content: "Error connecting to the swarm logic." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-96 bg-white border border-slate-100 rounded-[32px] shadow-2xl overflow-hidden mb-6 flex flex-col h-[500px]"
          >
            <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Brain className="w-5 h-5" />
                <div>
                  <h4 className="font-black text-sm uppercase tracking-tight">Swarm Chat</h4>
                  <p className="text-[10px] font-bold opacity-60">Ask for remediation steps</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="opacity-60 hover:opacity-100 transition-opacity">
                <Zap className="w-4 h-4 rotate-45" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-slate-50/50">
              {messages.length === 0 && (
                <div className="text-center py-10 space-y-3 opacity-20">
                  <MessageSquare className="w-10 h-10 mx-auto" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Awaiting query...</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={cn(
                  "p-4 rounded-2xl max-w-[85%] text-xs font-bold leading-relaxed shadow-sm whitespace-pre-wrap",
                  m.role === 'user' ? "bg-indigo-600 text-white ml-auto rounded-tr-none" : "bg-white text-slate-700 mr-auto rounded-tl-none border border-slate-100"
                )}>
                  {m.content}
                </div>
              ))}
              {isTyping && (
                <div className="bg-white border border-slate-100 p-4 rounded-2xl mr-auto rounded-tl-none text-xs font-black text-slate-300 animate-pulse">
                  Agent is thinking...
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-50 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask the swarm about a fix..."
                  className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-[11px] font-bold outline-none focus:border-indigo-200 transition-all"
                />
                <button
                  onClick={sendMessage}
                  className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90",
          isOpen ? "bg-white text-slate-900 border border-slate-100" : "bg-indigo-600 text-white shadow-indigo-200"
        )}
      >
        <MessageSquare className={cn("w-6 h-6", isOpen ? "fill-current" : "")} />
      </button>
    </div>
  );
}
