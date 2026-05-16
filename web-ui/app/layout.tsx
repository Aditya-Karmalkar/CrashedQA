"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import {
  Shield,
  LayoutDashboard,
  Settings,
  Cpu,
  Terminal,
  Link as LinkIcon,
  ShieldAlert
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#fafbfc] text-slate-900 antialiased`}>
        <div className="flex h-screen w-full overflow-hidden">
          {/* Sidebar */}
          <aside className="w-72 bg-white border-r border-slate-100 flex flex-col p-8">
            <div className="flex items-center gap-3 mb-12 px-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-[14px] flex items-center justify-center shadow-2xl shadow-indigo-200">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900">
                CrashedQA<span className="text-indigo-600"></span>
              </span>
            </div>

            <div className="space-y-10 flex-1 overflow-y-auto custom-scrollbar pr-2">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-6 px-4">Orchestration</p>
                <nav className="space-y-1.5">
                  <NavItem href="/" icon={<LayoutDashboard className="w-4 h-4" />} label="Command Center" active={pathname === "/"} />
                  <NavItem href="/trace" icon={<Terminal className="w-4 h-4" />} label="Intelligence Trace" active={pathname === "/trace"} />
                  <NavItem href="/risks" icon={<ShieldAlert className="w-4 h-4" />} label="Risk Portfolio" active={pathname === "/risks"} />
                </nav>
              </div>

              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-6 px-4">Engineering</p>
                <nav className="space-y-1.5">
                  <NavItem href="/swarm" icon={<Cpu className="w-4 h-4" />} label="Agent Swarm" active={pathname === "/swarm"} />
                  <NavItem href="/integrations" icon={<LinkIcon className="w-4 h-4" />} label="Integrations" active={pathname === "/integrations"} />
                  <NavItem href="/settings" icon={<Settings className="w-4 h-4" />} label="System Config" active={pathname === "/settings"} />
                </nav>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-slate-50">
              <div className="bg-slate-50 p-5 rounded-[24px] space-y-4">
                <StatusItem label="Inference" status="Active" color="indigo" />
                <StatusItem label="Swarm" status="Ready" color="emerald" />
                <StatusItem label="Target" status="Linked" color="blue" />
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

function NavItem({ icon, label, href, active = false }: { icon: React.ReactNode, label: string, href: string, active?: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl cursor-pointer transition-all duration-300 group ${active ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
      }`}>
      <div className={active ? "text-white" : "group-hover:text-indigo-600 transition-colors"}>
        {icon}
      </div>
      <span className="text-sm font-black tracking-tight">{label}</span>
    </Link>
  );
}

function StatusItem({ label, status, color }: { label: string, status: string, color: string }) {
  const colors: Record<string, string> = {
    indigo: "bg-indigo-500",
    emerald: "bg-emerald-500",
    blue: "bg-blue-500"
  };
  return (
    <div className="flex items-center justify-between text-[10px]">
      <span className="text-slate-400 font-black uppercase tracking-wider">{label}</span>
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${colors[color]} animate-pulse`}></div>
        <span className="text-slate-900 font-black tracking-tight">{status}</span>
      </div>
    </div>
  );
}
