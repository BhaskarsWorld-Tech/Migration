import { useState } from "react";
import { Plus, Clock, FileInput, Link2, Radio } from "lucide-react";
import { schedules } from "../data/mock";
import { Card, PageHeader, Button, Table, toast } from "../components/ui";

const triggerIcon: Record<string, { icon: typeof Clock; color: string }> = {
  Cron: { icon: Clock, color: "text-indigo-400" },
  Daily: { icon: Clock, color: "text-indigo-400" },
  Weekly: { icon: Clock, color: "text-indigo-400" },
  "File arrival": { icon: FileInput, color: "text-emerald-400" },
  Dependency: { icon: Link2, color: "text-amber-400" },
  Streaming: { icon: Radio, color: "text-cyan-400" },
};

export default function Scheduler() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    Object.fromEntries(schedules.map((s) => [s.pipeline, s.enabled])),
  );
  return (
    <div>
      <PageHeader
        title="Job Scheduler"
        subtitle="Cron, event-driven, and dependency-based triggers"
        actions={<Button primary onClick={() => toast("Schedule builder opened — pick a pipeline and trigger type")}><span className="flex items-center gap-1.5"><Plus size={15} /> New Schedule</span></Button>}
      />

      <Card>
        <Table headers={["Pipeline", "Trigger", "Specification", "Next Run", "Owner", "Enabled", "Actions"]}>
          {schedules.map((s) => {
            const t = triggerIcon[s.trigger] ?? triggerIcon.Cron;
            const Icon = t.icon;
            return (
              <tr key={s.pipeline} className="hover:bg-white/[0.02]">
                <td className="py-3 px-3 text-slate-200 font-medium">{s.pipeline}</td>
                <td className="py-3 px-3"><span className={`flex items-center gap-2 ${t.color}`}><Icon size={14} />{s.trigger}</span></td>
                <td className="py-3 px-3 text-slate-400 font-mono text-xs">{s.spec}</td>
                <td className="py-3 px-3 text-slate-400">{s.nextRun}</td>
                <td className="py-3 px-3 text-slate-400">{s.owner}</td>
                <td className="py-3 px-3">
                  <button
                    onClick={() => { const next = !enabled[s.pipeline]; setEnabled({ ...enabled, [s.pipeline]: next }); toast(`${s.pipeline} schedule ${next ? "enabled" : "disabled"}`); }}
                    className={`relative inline-flex w-9 h-5 rounded-full transition-colors ${enabled[s.pipeline] ? "bg-indigo-500" : "bg-slate-600"}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${enabled[s.pipeline] ? "left-[18px]" : "left-0.5"}`} />
                  </button>
                </td>
                <td className="py-3 px-3">
                  <button onClick={() => toast(`▶ Triggered ${s.pipeline} — run queued`)} className="px-2.5 py-1 text-xs rounded-md border border-[var(--border)] text-slate-300 hover:bg-white/5">Run Now</button>
                </td>
              </tr>
            );
          })}
        </Table>
      </Card>

      <Card className="mt-4">
        <h3 className="text-sm font-medium text-slate-300 mb-3">Trigger Types</h3>
        <div className="grid md:grid-cols-4 gap-3 text-sm">
          {[
            { t: "Time-based", d: "Run now, daily, weekly, monthly, or any cron expression." },
            { t: "File arrival", d: "Fire when a new object lands in S3 / GCS / Azure Blob." },
            { t: "Dependency", d: "Start only after upstream pipelines complete successfully." },
            { t: "Streaming", d: "Continuous consumption from Kafka or Pub/Sub topics." },
          ].map((x) => (
            <div key={x.t} className="p-3 rounded-lg border border-[var(--border)]">
              <div className="text-slate-200 font-medium mb-1">{x.t}</div>
              <div className="text-xs text-slate-400">{x.d}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
