import { useState } from "react";
import { pipelineRuns, type RunStatus } from "../data/mock";
import { Card, PageHeader, StatusBadge, Table, Button } from "../components/ui";

const filters: ("All" | RunStatus)[] = ["All", "Success", "Failed", "Running", "Warning", "Skipped"];

export default function Monitoring() {
  const [filter, setFilter] = useState<"All" | RunStatus>("All");
  const rows = filter === "All" ? pipelineRuns : pipelineRuns.filter((r) => r.status === filter);

  return (
    <div>
      <PageHeader
        title="Monitoring & Logs"
        subtitle="Execution details for every pipeline run"
        actions={<Button>Export CSV</Button>}
      />

      <div className="flex gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              filter === f ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/30" : "border-[var(--border)] text-slate-400 hover:text-slate-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <Card>
        <Table headers={["Run ID", "Pipeline", "Start", "End", "Duration", "Records", "Retries", "Cost", "Status", "Error"]}>
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-white/[0.02]">
              <td className="py-3 px-3 text-slate-500 font-mono text-xs">{r.id}</td>
              <td className="py-3 px-3 text-slate-200 font-medium">{r.pipeline}</td>
              <td className="py-3 px-3 text-slate-400">{r.start}</td>
              <td className="py-3 px-3 text-slate-400">{r.end}</td>
              <td className="py-3 px-3 text-slate-400">{r.duration}</td>
              <td className="py-3 px-3 text-slate-400">{r.records.toLocaleString()}</td>
              <td className="py-3 px-3 text-slate-400">{r.retries}</td>
              <td className="py-3 px-3 text-slate-400">${r.cost.toFixed(2)}</td>
              <td className="py-3 px-3"><StatusBadge status={r.status} /></td>
              <td className="py-3 px-3 text-rose-400/80 text-xs max-w-[220px] truncate">{r.error || "—"}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
