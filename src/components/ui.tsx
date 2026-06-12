import type { ReactNode } from "react";
import type { RunStatus } from "../data/mock";

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}

export function Button({ children, primary, onClick }: { children: ReactNode; primary?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={
        primary
          ? "px-4 py-2 rounded-lg text-sm font-medium bg-indigo-500 hover:bg-indigo-400 text-slate-900 transition-colors"
          : "px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border)] bg-[var(--panel)] hover:bg-[var(--panel-2)] text-slate-800 transition-colors"
      }
    >
      {children}
    </button>
  );
}

const statusStyles: Record<string, string> = {
  Success: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  Passed: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  Healthy: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  Fresh: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
  Failed: "bg-rose-500/10 text-rose-600 border-rose-500/30",
  Stale: "bg-rose-500/10 text-rose-600 border-rose-500/30",
  Running: "bg-sky-500/10 text-sky-600 border-sky-500/30",
  Warning: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  Degraded: "bg-amber-500/10 text-amber-600 border-amber-500/30",
  Skipped: "bg-slate-500/10 text-slate-500 border-slate-500/30",
};

export function StatusBadge({ status }: { status: RunStatus | string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusStyles[status] ?? statusStyles.Skipped}`}>
      {status === "Running" && <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />}
      {status}
    </span>
  );
}

export function Card({ children, className = "", onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      className={`card p-5 ${onClick ? "cursor-pointer hover:border-indigo-500/40 transition-colors" : ""} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
    >
      {children}
    </div>
  );
}

export function toast(message: string) {
  let host = document.getElementById("toast-host");
  if (!host) {
    host = document.createElement("div");
    host.id = "toast-host";
    host.className = "fixed bottom-5 right-5 z-[100] flex flex-col gap-2 items-end";
    document.body.appendChild(host);
  }
  const el = document.createElement("div");
  el.className =
    "px-4 py-2.5 rounded-lg text-sm text-slate-900 border border-indigo-500/40 bg-white shadow-lg shadow-indigo-500/10 transition-opacity duration-300";
  el.textContent = message;
  host.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; }, 2600);
  setTimeout(() => { el.remove(); }, 3000);
}

export function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-500 border-b border-[var(--border)]">
            {headers.map((h) => (
              <th key={h} className="py-3 px-3 font-medium whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">{children}</tbody>
      </table>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="px-2 py-0.5 rounded-md text-xs bg-indigo-500/10 text-indigo-600 border border-indigo-500/20">{children}</span>;
}
