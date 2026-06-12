import { useNavigate } from "react-router-dom";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { GitBranch, CheckCircle2, XCircle, Loader2, Gauge, AlarmClock, DollarSign, Database } from "lucide-react";
import { kpis, pipelineRuns, slowPipelines, freshness, runsPerHour, costSeries } from "../data/mock";
import { Card, PageHeader, StatusBadge, Table } from "../components/ui";

const kpiCards = [
  { label: "Total Pipelines", value: kpis.totalPipelines.toString(), icon: GitBranch, color: "text-indigo-600", to: "/pipelines" },
  { label: "Successful Jobs (24h)", value: kpis.successfulJobs.toLocaleString(), icon: CheckCircle2, color: "text-emerald-600", to: "/monitoring" },
  { label: "Failed Jobs (24h)", value: kpis.failedJobs.toString(), icon: XCircle, color: "text-rose-600", to: "/monitoring" },
  { label: "Running Now", value: kpis.runningJobs.toString(), icon: Loader2, color: "text-sky-600", to: "/monitoring" },
  { label: "Data Quality Score", value: `${kpis.qualityScore}%`, icon: Gauge, color: "text-cyan-600", to: "/quality" },
  { label: "SLA Breaches", value: kpis.slaBreaches.toString(), icon: AlarmClock, color: "text-amber-600", to: "/monitoring" },
  { label: "Cost Today", value: `$${kpis.costToday.toFixed(2)}`, icon: DollarSign, color: "text-violet-600", to: "/cost" },
  { label: "Records Today", value: "84.2M", icon: Database, color: "text-teal-600", to: "/monitoring" },
];

const tooltipStyle = { background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12 };

export default function Dashboard() {
  const navigate = useNavigate();
  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Platform health at a glance — Wednesday, Jun 11, 2026" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {kpiCards.map(({ label, value, icon: Icon, color, to }) => (
          <Card key={label} className="flex items-center gap-4" onClick={() => navigate(to)}>
            <div className={`p-2.5 rounded-lg bg-slate-100 ${color}`}><Icon size={20} /></div>
            <div>
              <div className="text-xl font-semibold text-slate-900">{value}</div>
              <div className="text-xs text-slate-500">{label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card>
          <h3 className="text-sm font-medium text-slate-700 mb-4">Pipeline Runs per Hour</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={runsPerHour}>
              <CartesianGrid stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="hour" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(99,102,241,0.06)" }} />
              <Bar isAnimationActive={false} dataKey="success" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} />
              <Bar isAnimationActive={false} dataKey="failed" stackId="a" fill="#e11d48" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-slate-700 mb-4">Daily Cost (USD)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={costSeries}>
              <defs>
                <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area isAnimationActive={false} type="monotone" dataKey="compute" stroke="#4f46e5" fill="url(#gc)" strokeWidth={2} />
              <Area isAnimationActive={false} type="monotone" dataKey="storage" stroke="#0891b2" fill="none" strokeWidth={2} />
              <Area isAnimationActive={false} type="monotone" dataKey="egress" stroke="#db2777" fill="none" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <h3 className="text-sm font-medium text-slate-700 mb-3">Recent Pipeline Runs</h3>
          <Table headers={["Pipeline", "Start", "Duration", "Records", "Status"]}>
            {pipelineRuns.slice(0, 6).map((r) => (
              <tr key={r.id} className="hover:bg-slate-100 cursor-pointer" onClick={() => navigate("/monitoring")}>
                <td className="py-2.5 px-3 text-slate-800 font-medium">{r.pipeline}</td>
                <td className="py-2.5 px-3 text-slate-500">{r.start}</td>
                <td className="py-2.5 px-3 text-slate-500">{r.duration}</td>
                <td className="py-2.5 px-3 text-slate-500">{r.records.toLocaleString()}</td>
                <td className="py-2.5 px-3"><StatusBadge status={r.status} /></td>
              </tr>
            ))}
          </Table>
        </Card>

        <div className="space-y-4">
          <Card>
            <h3 className="text-sm font-medium text-slate-700 mb-3">Top Slow Pipelines</h3>
            <div className="space-y-2.5">
              {slowPipelines.map((p) => (
                <div key={p.name} className="flex items-center justify-between text-sm cursor-pointer hover:bg-slate-100 -mx-2 px-2 py-0.5 rounded-md" onClick={() => navigate("/monitoring")}>
                  <span className="text-slate-700 truncate mr-2">{p.name}</span>
                  <span className="text-slate-500 shrink-0">{p.avg} avg · <span className={p.trend.startsWith("+") ? "text-rose-600" : "text-emerald-600"}>{p.trend}</span></span>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="text-sm font-medium text-slate-700 mb-3">Data Freshness</h3>
            <div className="space-y-2.5">
              {freshness.map((f) => (
                <div key={f.table} className="flex items-center justify-between text-sm cursor-pointer hover:bg-slate-100 -mx-2 px-2 py-0.5 rounded-md" onClick={() => navigate("/catalog")}>
                  <span className="text-slate-700 truncate mr-2">{f.table}</span>
                  <StatusBadge status={f.status} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
