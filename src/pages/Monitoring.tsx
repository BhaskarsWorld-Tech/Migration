import { useState } from "react";
import { pipelineRuns, type RunStatus } from "../data/mock";
import { Card, PageHeader, StatusBadge, Table, Button, toast } from "../components/ui";

const filters: ("All" | RunStatus)[] = ["All", "Success", "Failed", "Running", "Warning", "Skipped"];

function exportCsv(rows: typeof pipelineRuns) {
  const header = "run_id,pipeline,start,end,duration,records,retries,cost,status,error";
  const body = rows.map((r) =>
    [r.id, r.pipeline, r.start, r.end, r.duration, r.records, r.retries, r.cost, r.status, JSON.stringify(r.error)].join(","),
  );
  const blob = new Blob([[header, ...body].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "pipeline_runs.csv";
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Exported ${rows.length} runs to pipeline_runs.csv`);
}

export default function Monitoring() {
  const [filter, setFilter] = useState<"All" | RunStatus>("All");
  const [selected, setSelected] = useState<string | null>(null);
  const rows = filter === "All" ? pipelineRuns : pipelineRuns.filter((r) => r.status === filter);

  return (
    <div>
      <PageHeader
        title="Monitoring & Logs"
        subtitle="Execution details for every pipeline run"
        actions={<Button onClick={() => exportCsv(rows)}>Export CSV</Button>}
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
            <tr
              key={r.id}
              onClick={() => { setSelected(selected === r.id ? null : r.id); toast(`${r.id} · ${r.pipeline} · ${r.status}${r.error ? ` — ${r.error}` : ""}`); }}
              className={`cursor-pointer ${selected === r.id ? "bg-indigo-500/10" : "hover:bg-white/[0.04]"}`}
            >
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
