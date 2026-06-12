import { ReactFlow, Background, Controls, useNodesState, useEdgesState, type Node, type Edge, Position, Handle, type NodeProps } from "@xyflow/react";
import { PageHeader, Card } from "../components/ui";

function LineageNode({ data }: NodeProps) {
  const d = data as { label: string; layer: string; color: string };
  return (
    <div className="rounded-lg border bg-[#121a2b] px-4 py-2.5 min-w-[180px]" style={{ borderColor: `${d.color}66` }}>
      <Handle type="target" position={Position.Left} style={{ background: d.color }} />
      <div className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: d.color }}>{d.layer}</div>
      <div className="text-xs text-slate-200 font-mono mt-0.5">{d.label}</div>
      <Handle type="source" position={Position.Right} style={{ background: d.color }} />
    </div>
  );
}

const nodeTypes = { lin: LineageNode };

const L = { source: "#22d3ee", staging: "#a78bfa", transform: "#818cf8", curated: "#34d399", consumer: "#fb7185" };

const initialNodes: Node[] = [
  { id: "s1", type: "lin", position: { x: 0, y: 40 }, data: { label: "ORACLE.ERP.ORDERS", layer: "Source", color: L.source } },
  { id: "s2", type: "lin", position: { x: 0, y: 140 }, data: { label: "PG.PUBLIC.CUSTOMERS", layer: "Source", color: L.source } },
  { id: "s3", type: "lin", position: { x: 0, y: 240 }, data: { label: "KAFKA.web_events", layer: "Source", color: L.source } },
  { id: "g1", type: "lin", position: { x: 260, y: 40 }, data: { label: "staging.orders_raw", layer: "Staging", color: L.staging } },
  { id: "g2", type: "lin", position: { x: 260, y: 140 }, data: { label: "staging.customers_raw", layer: "Staging", color: L.staging } },
  { id: "g3", type: "lin", position: { x: 260, y: 240 }, data: { label: "staging.clickstream_raw", layer: "Staging", color: L.staging } },
  { id: "t1", type: "lin", position: { x: 520, y: 90 }, data: { label: "dbt: stg_orders_enriched", layer: "Transformation", color: L.transform } },
  { id: "t2", type: "lin", position: { x: 520, y: 240 }, data: { label: "dbt: stg_sessions", layer: "Transformation", color: L.transform } },
  { id: "c1", type: "lin", position: { x: 780, y: 90 }, data: { label: "curated.orders", layer: "Curated", color: L.curated } },
  { id: "c2", type: "lin", position: { x: 780, y: 240 }, data: { label: "curated.sessions", layer: "Curated", color: L.curated } },
  { id: "d1", type: "lin", position: { x: 1040, y: 40 }, data: { label: "dash.revenue_daily", layer: "Dashboard", color: L.consumer } },
  { id: "d2", type: "lin", position: { x: 1040, y: 140 }, data: { label: "ml.churn_features", layer: "ML Feature", color: L.consumer } },
  { id: "d3", type: "lin", position: { x: 1040, y: 240 }, data: { label: "dash.funnel_analysis", layer: "Dashboard", color: L.consumer } },
];

const mk = (s: string, t: string): Edge => ({ id: `${s}-${t}`, source: s, target: t, animated: true, style: { stroke: "#3b4a66" } });
const initialEdges: Edge[] = [
  mk("s1", "g1"), mk("s2", "g2"), mk("s3", "g3"),
  mk("g1", "t1"), mk("g2", "t1"), mk("g3", "t2"),
  mk("t1", "c1"), mk("t2", "c2"),
  mk("c1", "d1"), mk("c1", "d2"), mk("c2", "d2"), mk("c2", "d3"),
];

export default function Lineage() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Lineage" subtitle="End-to-end data flow: source → staging → transformation → curated → consumers" />
      <div className="flex gap-3 mb-4 text-xs">
        {Object.entries({ Source: L.source, Staging: L.staging, Transformation: L.transform, Curated: L.curated, Consumers: L.consumer }).map(([k, v]) => (
          <span key={k} className="flex items-center gap-1.5 text-slate-400"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: v }} /> {k}</span>
        ))}
      </div>
      <Card className="flex-1 min-h-[520px] !p-0 overflow-hidden">
        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} nodeTypes={nodeTypes} fitView colorMode="dark" proOptions={{ hideAttribution: true }}>
          <Background color="#1f2a3d" gap={20} />
          <Controls />
        </ReactFlow>
      </Card>
      <p className="text-xs text-slate-500 mt-3">Click any node for impact analysis: downstream consumers, upstream root cause, and audit history.</p>
    </div>
  );
}
