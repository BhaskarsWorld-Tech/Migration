import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Plug, GitBranch, Code2, ShieldCheck, CalendarClock,
  Activity, BookOpen, Network, DollarSign, Landmark, Settings, Search, Bell, Boxes,
} from "lucide-react";
import { toast } from "./ui";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/connections", label: "Connections", icon: Plug },
  { to: "/pipelines", label: "Pipeline Builder", icon: GitBranch },
  { to: "/transformations", label: "Transformations", icon: Code2 },
  { to: "/quality", label: "Data Quality", icon: ShieldCheck },
  { to: "/scheduler", label: "Scheduler", icon: CalendarClock },
  { to: "/monitoring", label: "Monitoring", icon: Activity },
  { to: "/catalog", label: "Data Catalog", icon: BookOpen },
  { to: "/lineage", label: "Lineage", icon: Network },
  { to: "/cost", label: "Cost & Usage", icon: DollarSign },
  { to: "/governance", label: "Governance", icon: Landmark },
  { to: "/settings", label: "Admin Settings", icon: Settings },
];

export default function Layout() {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="w-60 shrink-0 border-r border-[var(--border)] bg-white flex flex-col">
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-[var(--border)]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center glow">
            <Boxes size={18} className="text-slate-900" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900 leading-tight">DataForge</div>
            <div className="text-[10px] text-slate-500 leading-tight">Data Engineering Platform</div>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-indigo-500/15 text-indigo-600 border border-indigo-500/20"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-transparent"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-[var(--border)] text-xs text-slate-500">
          env: <span className="text-emerald-600">production</span> · v0.1.0
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 shrink-0 border-b border-[var(--border)] bg-white/80 backdrop-blur flex items-center gap-4 px-6">
          <div className="relative flex-1 max-w-xl">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              placeholder="Search pipelines, tables, runs…  (⌘K)"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  navigate(`/catalog?q=${encodeURIComponent(e.currentTarget.value)}`);
                  e.currentTarget.value = "";
                }
              }}
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-[var(--panel)] border border-[var(--border)] text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/50"
            />
          </div>
          <button onClick={() => { toast("3 unread alerts: billing_sap_extract failed · curated.billing stale · SLA breach on finance_monthly_close"); navigate("/monitoring"); }} className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-xs font-semibold text-slate-900">BR</div>
            <div className="text-sm">
              <div className="text-slate-800 leading-tight">Bhaskar R</div>
              <div className="text-[11px] text-slate-500 leading-tight">Platform Admin</div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
