import { Plus, ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";
import { qualityRules } from "../data/mock";
import { Card, PageHeader, StatusBadge, Button, Table, toast } from "../components/ui";

export default function Quality() {
  const passed = qualityRules.filter((r) => r.status === "Passed").length;
  const failed = qualityRules.filter((r) => r.status === "Failed").length;
  const warning = qualityRules.filter((r) => r.status === "Warning").length;

  return (
    <div>
      <PageHeader
        title="Data Quality Rules"
        subtitle="Declarative checks executed with every pipeline run"
        actions={<Button primary onClick={() => toast("Rule builder opened — choose a table, column and rule type")}><span className="flex items-center gap-1.5"><Plus size={15} /> New Rule</span></Button>}
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="flex items-center gap-4">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600"><ShieldCheck size={20} /></div>
          <div><div className="text-xl font-semibold text-slate-900">{passed}</div><div className="text-xs text-slate-500">Rules Passing</div></div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-600"><ShieldAlert size={20} /></div>
          <div><div className="text-xl font-semibold text-slate-900">{warning}</div><div className="text-xs text-slate-500">Warnings</div></div>
        </Card>
        <Card className="flex items-center gap-4">
          <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-600"><ShieldX size={20} /></div>
          <div><div className="text-xl font-semibold text-slate-900">{failed}</div><div className="text-xs text-slate-500">Failing</div></div>
        </Card>
      </div>

      <Card>
        <Table headers={["Rule Name", "Table", "Column", "Rule Type", "Failed Rows", "Last Run", "Status"]}>
          {qualityRules.map((r) => (
            <tr key={r.name} onClick={() => toast(`${r.name}: ${r.type} on ${r.table}.${r.column} — ${r.status}${r.failedRows ? ` (${r.failedRows.toLocaleString()} failing rows)` : ""}`)} className="hover:bg-slate-100 cursor-pointer">
              <td className="py-3 px-3 text-slate-800 font-medium">{r.name}</td>
              <td className="py-3 px-3 text-slate-500 font-mono text-xs">{r.table}</td>
              <td className="py-3 px-3 text-slate-500 font-mono text-xs">{r.column}</td>
              <td className="py-3 px-3 text-slate-700">{r.type}</td>
              <td className={`py-3 px-3 ${r.failedRows > 0 ? "text-rose-600" : "text-slate-500"}`}>{r.failedRows.toLocaleString()}</td>
              <td className="py-3 px-3 text-slate-500">{r.lastRun}</td>
              <td className="py-3 px-3"><StatusBadge status={r.status} /></td>
            </tr>
          ))}
        </Table>
      </Card>

      <Card className="mt-4">
        <h3 className="text-sm font-medium text-slate-700 mb-3">Rule Types Available</h3>
        <div className="flex flex-wrap gap-2">
          {["Null Check", "Duplicate Check", "Range Check", "Referential Integrity", "Format / Regex", "Freshness", "Row Count Anomaly", "Custom SQL"].map((t) => (
            <span key={t} className="px-3 py-1.5 rounded-lg text-xs border border-[var(--border)] text-slate-700">{t}</span>
          ))}
        </div>
      </Card>
    </div>
  );
}
