import type { ReactNode } from "react";
import type { RunStatus } from "../data/mock";

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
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
          ? "px-4 py-2 rounded-lg text-sm font-medium bg-indigo-500 hover:bg-indigo-400 text-white transition-colors"
          : "px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border)] bg-[var(--panel)] hover:bg-[var(--panel-2)] text-slate-200 transition-colors"
      }
    >
      {children}
    </button>
  );
}

const statusStyles: Record<string, string> = {
  Success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Passed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Healthy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Fresh: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Failed: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  Stale: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  Running: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  Warning: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Degraded: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  Skipped: "bg-slate-500/10 text-slate-400 border-slate-500/30",
};

export function StatusBadge({ status }: { status: RunStatus | string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusStyles[status] ?? statusStyles.Skipped}`}>
      {status === "Running" && <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />}
      {status}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card p-5 ${className}`}>{children}</div>;
}

export function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-slate-400 border-b border-[var(--border)]">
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
  return <span className="px-2 py-0.5 rounded-md text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">{children}</span>;
}
