import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, Table2, Eye, LayoutDashboard as DashIcon, BookMarked } from "lucide-react";
import { catalogAssets, glossary } from "../data/mock";
import { Card, PageHeader, Tag } from "../components/ui";

const typeIcon: Record<string, typeof Table2> = { Table: Table2, View: Eye, Dashboard: DashIcon };

export default function Catalog() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const navigate = useNavigate();
  const assets = catalogAssets.filter(
    (a) => a.name.toLowerCase().includes(q.toLowerCase()) || a.tags.some((t) => t.includes(q.toLowerCase())),
  );

  return (
    <div>
      <PageHeader title="Data Catalog" subtitle="Search and discover every data asset on the platform" />

      <div className="relative max-w-2xl mb-6">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tables, views, dashboards, tags…"
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--panel)] border border-[var(--border)] text-sm focus:outline-none focus:border-indigo-500/50"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {assets.map((a) => {
          const Icon = typeIcon[a.type] ?? Table2;
          return (
            <Card key={a.name} onClick={() => navigate("/lineage")}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600"><Icon size={16} /></div>
                  <div>
                    <div className="text-sm font-mono text-slate-900">{a.name}</div>
                    <div className="text-[11px] text-slate-500">{a.type} · owned by {a.owner}</div>
                  </div>
                </div>
                <span className="text-[11px] text-slate-500">{a.usage.toLocaleString()} queries/mo</span>
              </div>
              <p className="text-xs text-slate-500 mb-3">{a.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5 flex-wrap">{a.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <span className="text-[11px] text-slate-500 shrink-0">{a.rows} rows · refreshed {a.refreshed}</span>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <h3 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2"><BookMarked size={15} className="text-indigo-600" /> Business Glossary</h3>
        <div className="space-y-3">
          {glossary.map((g) => (
            <div key={g.term} className="text-sm">
              <span className="text-slate-900 font-medium">{g.term}</span>
              <span className="text-slate-500 text-xs ml-2">steward: {g.steward}</span>
              <p className="text-xs text-slate-500 mt-0.5">{g.definition}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
