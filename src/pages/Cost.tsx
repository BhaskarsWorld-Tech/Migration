import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";
import { costSeries } from "../data/mock";
import { Card, PageHeader, Table } from "../components/ui";

const byPipeline = [
  { name: "clickstream_kafka_bq", value: 1240, color: "#4f46e5" },
  { name: "marketing_attribution", value: 860, color: "#0891b2" },
  { name: "orders_oracle_to_snowflake", value: 540, color: "#059669" },
  { name: "ml_feature_store_build", value: 410, color: "#d97706" },
  { name: "other (124 pipelines)", value: 690, color: "#64748b" },
];

const warehouses = [
  { wh: "SNOWFLAKE · TRANSFORM_WH (L)", credits: "412 credits", cost: "$1,236", util: "74%" },
  { wh: "SNOWFLAKE · LOAD_WH (M)", credits: "188 credits", cost: "$564", util: "61%" },
  { wh: "BIGQUERY · on-demand", credits: "84 TB scanned", cost: "$525", util: "—" },
  { wh: "DATABRICKS · jobs cluster", credits: "96 DBU", cost: "$312", util: "58%" },
];

const tooltipStyle = { background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12 };

export default function Cost() {
  return (
    <div>
      <PageHeader title="Cost & Usage" subtitle="Compute, storage, and egress spend across all engines — June 2026 MTD: $4,182" />

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <Card>
          <h3 className="text-sm font-medium text-slate-700 mb-4">Spend Trend (7 days)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={costSeries}>
              <defs>
                <linearGradient id="gcost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0891b2" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#0891b2" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area isAnimationActive={false} type="monotone" dataKey="compute" stroke="#0891b2" fill="url(#gcost)" strokeWidth={2} />
              <Area isAnimationActive={false} type="monotone" dataKey="storage" stroke="#4f46e5" fill="none" strokeWidth={2} />
              <Area isAnimationActive={false} type="monotone" dataKey="egress" stroke="#db2777" fill="none" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="text-sm font-medium text-slate-700 mb-4">Cost by Pipeline (MTD)</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie isAnimationActive={false} data={byPipeline} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
                {byPipeline.map((e) => <Cell key={e.name} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h3 className="text-sm font-medium text-slate-700 mb-3">Warehouse / Compute Usage</h3>
        <Table headers={["Warehouse", "Consumption (MTD)", "Cost (MTD)", "Utilization"]}>
          {warehouses.map((w) => (
            <tr key={w.wh} className="hover:bg-slate-50">
              <td className="py-3 px-3 text-slate-800 font-mono text-xs">{w.wh}</td>
              <td className="py-3 px-3 text-slate-500">{w.credits}</td>
              <td className="py-3 px-3 text-slate-800">{w.cost}</td>
              <td className="py-3 px-3 text-slate-500">{w.util}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
