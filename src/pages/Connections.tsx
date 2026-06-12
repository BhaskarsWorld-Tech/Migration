import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Zap, Database } from "lucide-react";
import { connections } from "../data/mock";
import { Card, PageHeader, StatusBadge, Button, Table, toast } from "../components/ui";

const typeColors: Record<string, string> = {
  Oracle: "bg-red-500/15 text-red-700", PostgreSQL: "bg-sky-500/15 text-sky-700",
  "SQL Server": "bg-blue-500/15 text-blue-700", Snowflake: "bg-cyan-500/15 text-cyan-700",
  BigQuery: "bg-amber-500/15 text-amber-700", Databricks: "bg-orange-500/15 text-orange-700",
  S3: "bg-emerald-500/15 text-emerald-700", GCS: "bg-violet-500/15 text-violet-700",
  Kafka: "bg-fuchsia-500/15 text-fuchsia-700", "REST API": "bg-teal-500/15 text-teal-700",
};

export default function Connections() {
  const [showModal, setShowModal] = useState(false);
  const [connType, setConnType] = useState("Oracle");
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader
        title="Source Connections"
        subtitle="Manage connectivity to databases, warehouses, object stores, streams and APIs"
        actions={<Button primary onClick={() => setShowModal(true)}><span className="flex items-center gap-1.5"><Plus size={15} /> Add Connection</span></Button>}
      />

      <Card>
        <Table headers={["Name", "Type", "Host / Endpoint", "Schemas", "Last Tested", "Status", "Actions"]}>
          {connections.map((c) => (
            <tr key={c.name} className="hover:bg-slate-50">
              <td className="py-3 px-3 text-slate-800 font-medium">
                <span className="flex items-center gap-2"><Database size={14} className="text-slate-500" />{c.name}</span>
              </td>
              <td className="py-3 px-3"><span className={`px-2 py-0.5 rounded-md text-xs font-medium ${typeColors[c.type]}`}>{c.type}</span></td>
              <td className="py-3 px-3 text-slate-500 font-mono text-xs">{c.host}</td>
              <td className="py-3 px-3 text-slate-500">{c.schemas}</td>
              <td className="py-3 px-3 text-slate-500">{c.lastTested}</td>
              <td className="py-3 px-3"><StatusBadge status={c.status} /></td>
              <td className="py-3 px-3">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => toast(c.status === "Failed" ? `✗ ${c.name}: connection refused` : `✓ ${c.name}: connection OK (${c.status === "Degraded" ? "high latency" : "42ms"})`)}
                    className="px-2.5 py-1 text-xs rounded-md border border-[var(--border)] text-slate-700 hover:bg-slate-100 flex items-center gap-1"
                  ><Zap size={11} /> Test</button>
                  <button onClick={() => navigate("/catalog")} className="px-2.5 py-1 text-xs rounded-md border border-[var(--border)] text-slate-700 hover:bg-slate-100">Browse</button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      </Card>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="card p-6 w-[480px] glow" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold text-slate-900 mb-4">New Connection</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-5 gap-2">
                {["Oracle", "PostgreSQL", "Snowflake", "BigQuery", "Kafka", "S3", "GCS", "Databricks", "SQL Server", "API"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setConnType(t)}
                    className={`px-2 py-2 rounded-lg border text-[11px] ${connType === t ? "border-indigo-500 bg-indigo-500/15 text-indigo-700" : "border-[var(--border)] text-slate-700 hover:border-indigo-500/50 hover:bg-indigo-500/10"}`}
                  >{t}</button>
                ))}
              </div>
              <input placeholder="Connection name" className="w-full px-3 py-2 rounded-lg bg-[var(--panel)] border border-[var(--border)] text-sm focus:outline-none focus:border-indigo-500/50" />
              <input placeholder="Host / endpoint" className="w-full px-3 py-2 rounded-lg bg-[var(--panel)] border border-[var(--border)] text-sm focus:outline-none focus:border-indigo-500/50" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Username" className="px-3 py-2 rounded-lg bg-[var(--panel)] border border-[var(--border)] text-sm focus:outline-none focus:border-indigo-500/50" />
                <input type="password" placeholder="Password / secret ref" className="px-3 py-2 rounded-lg bg-[var(--panel)] border border-[var(--border)] text-sm focus:outline-none focus:border-indigo-500/50" />
              </div>
              <p className="text-xs text-slate-500">Credentials are stored in your secrets manager (Vault / KMS) — never in plaintext.</p>
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <Button onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={() => toast("✓ Connection test passed (38ms)")}>Test Connection</Button>
              <Button primary onClick={() => { setShowModal(false); toast("Connection saved — credentials stored in Vault"); }}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
