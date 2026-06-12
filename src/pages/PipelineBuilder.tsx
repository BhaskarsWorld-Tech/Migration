import { useCallback } from "react";
import {
  ReactFlow, Background, Controls, MiniMap, useNodesState, useEdgesState,
  addEdge, type Connection, type Node, type Edge, Position, Handle, type NodeProps,
} from "@xyflow/react";
import { Database, Filter, GitMerge, Code2, ShieldCheck, Table2, BellRing, Play, Save } from "lucide-react";
import { PageHeader, Button, toast } from "../components/ui";

const palette = [
  { label: "Source", icon: Database, color: "#0891b2" },
  { label: "Filter", icon: Filter, color: "#7c3aed" },
  { label: "Join", icon: GitMerge, color: "#db2777" },
  { label: "SQL Transform", icon: Code2, color: "#4f46e5" },
  { label: "Python Transform", icon: Code2, color: "#d97706" },
  { label: "Data Quality", icon: ShieldCheck, color: "#059669" },
  { label: "Target Table", icon: Table2, color: "#0284c7" },
  { label: "Notification", icon: BellRing, color: "#e11d48" },
];

function FlowNode({ data }: NodeProps) {
  const d = data as { label: string; sub: string; color: string };
  return (
    <div className="rounded-xl border bg-white px-4 py-3 min-w-[170px]" style={{ borderColor: `${d.color}55`, boxShadow: `0 0 18px ${d.color}18` }}>
      <Handle type="target" position={Position.Left} style={{ background: d.color }} />
      <div className="text-xs font-semibold" style={{ color: d.color }}>{d.label}</div>
      <div className="text-[11px] text-slate-500 mt-0.5">{d.sub}</div>
      <Handle type="source" position={Position.Right} style={{ background: d.color }} />
    </div>
  );
}

const nodeTypes = { flow: FlowNode };

const initialNodes: Node[] = [
  { id: "1", type: "flow", position: { x: 0, y: 120 }, data: { label: "Source · Oracle", sub: "oracle-erp-prod.ORDERS", color: "#0891b2" } },
  { id: "2", type: "flow", position: { x: 230, y: 40 }, data: { label: "Filter", sub: "status = 'COMPLETE'", color: "#7c3aed" } },
  { id: "3", type: "flow", position: { x: 230, y: 200 }, data: { label: "Source · Postgres", sub: "pg-orders.customers", color: "#0891b2" } },
  { id: "4", type: "flow", position: { x: 460, y: 120 }, data: { label: "Join", sub: "orders ⋈ customers (id)", color: "#db2777" } },
  { id: "5", type: "flow", position: { x: 690, y: 120 }, data: { label: "SQL Transform", sub: "currency + dedupe", color: "#4f46e5" } },
  { id: "6", type: "flow", position: { x: 920, y: 40 }, data: { label: "Data Quality", sub: "6 rules attached", color: "#059669" } },
  { id: "7", type: "flow", position: { x: 920, y: 200 }, data: { label: "Target · Snowflake", sub: "curated.orders", color: "#0284c7" } },
  { id: "8", type: "flow", position: { x: 1150, y: 120 }, data: { label: "Notify", sub: "#data-eng-alerts", color: "#e11d48" } },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true, style: { stroke: "#64748b" } },
  { id: "e2-4", source: "2", target: "4", animated: true, style: { stroke: "#64748b" } },
  { id: "e3-4", source: "3", target: "4", animated: true, style: { stroke: "#64748b" } },
  { id: "e4-5", source: "4", target: "5", animated: true, style: { stroke: "#64748b" } },
  { id: "e5-6", source: "5", target: "6", animated: true, style: { stroke: "#64748b" } },
  { id: "e5-7", source: "5", target: "7", animated: true, style: { stroke: "#64748b" } },
  { id: "e7-8", source: "7", target: "8", animated: true, style: { stroke: "#64748b" } },
];

export default function PipelineBuilder() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const onConnect = useCallback((c: Connection) => setEdges((eds) => addEdge({ ...c, animated: true }, eds)), [setEdges]);

  return (
    <div className="h-full flex flex-col">
      <PageHeader
        title="Pipeline Builder"
        subtitle="orders_oracle_to_snowflake · drag nodes, connect edges, deploy"
        actions={
          <>
            <Button onClick={() => toast("Draft saved · v15 — 8 nodes, 7 edges")}><span className="flex items-center gap-1.5"><Save size={14} /> Save Draft</span></Button>
            <Button primary onClick={() => toast("▶ Pipeline run started: run-9822 — view it in Monitoring")}><span className="flex items-center gap-1.5"><Play size={14} /> Run Pipeline</span></Button>
          </>
        }
      />
      <div className="flex gap-4 flex-1 min-h-[540px]">
        <div className="w-52 shrink-0 card p-3 space-y-1.5 overflow-y-auto">
          <div className="text-xs font-medium text-slate-500 px-1 pb-1">Node Palette</div>
          {palette.map(({ label, icon: Icon, color }) => (
            <div key={label} className="flex items-center gap-2.5 px-3 py-2 rounded-lg border border-[var(--border)] text-sm text-slate-700 cursor-grab hover:bg-slate-100 active:cursor-grabbing">
              <Icon size={15} style={{ color }} />
              {label}
            </div>
          ))}
          <p className="text-[11px] text-slate-500 px-1 pt-2">Drag onto canvas to add a step.</p>
        </div>
        <div className="flex-1 card overflow-hidden">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            colorMode="light"
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#e2e8f0" gap={20} />
            <Controls />
            <MiniMap pannable zoomable style={{ background: "#f1f5f9" }} maskColor="rgba(241,245,249,0.7)" />
          </ReactFlow>
        </div>
      </div>
    </div>
  );
}
