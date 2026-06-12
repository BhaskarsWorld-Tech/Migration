import { useState } from "react";
import { Play, GitCommitHorizontal, Wand2 } from "lucide-react";
import { Card, PageHeader, Button, Table, Tag, toast } from "../components/ui";

const sql = `-- model: curated.orders  (dbt: fct_orders)
-- converted: Oracle SQL → Snowflake
WITH orders AS (
  SELECT
    order_id,
    customer_id,
    TO_NUMBER(amount)                     AS amount,
    UPPER(currency)                        AS currency,
    TO_TIMESTAMP_NTZ(order_ts)             AS order_ts,
    status
  FROM staging.orders_raw
  WHERE status = 'COMPLETE'
),
customers AS (
  SELECT customer_id, region, segment
  FROM staging.customers_raw
)
SELECT
  o.order_id,
  o.customer_id,
  c.region,
  c.segment,
  o.amount,
  o.currency,
  o.amount * fx.rate_to_usd               AS amount_usd,   -- derived
  o.order_ts
FROM orders o
JOIN customers c  ON c.customer_id = o.customer_id
JOIN ref.fx_rates fx ON fx.currency = o.currency
QUALIFY ROW_NUMBER() OVER (
  PARTITION BY o.order_id ORDER BY o.order_ts DESC) = 1;`;

const preview = [
  { order_id: "ORD-88112", customer_id: "C-2041", region: "EMEA", segment: "Enterprise", amount: "1,240.00", currency: "EUR", amount_usd: "1,338.20", order_ts: "2026-06-11 08:14:02" },
  { order_id: "ORD-88113", customer_id: "C-1188", region: "AMER", segment: "SMB", amount: "89.99", currency: "USD", amount_usd: "89.99", order_ts: "2026-06-11 08:14:09" },
  { order_id: "ORD-88114", customer_id: "C-3302", region: "APAC", segment: "Mid-Market", amount: "402.50", currency: "AUD", amount_usd: "265.65", order_ts: "2026-06-11 08:14:31" },
];

const mappings = [
  { src: "ORDERS.ORDER_ID (NUMBER)", tgt: "order_id (BIGINT)", action: "rename + cast" },
  { src: "ORDERS.AMT (VARCHAR2)", tgt: "amount (NUMERIC(18,2))", action: "type conversion" },
  { src: "ORDERS.ORD_DT (DATE)", tgt: "order_ts (TIMESTAMP_NTZ)", action: "tz normalize" },
  { src: "—", tgt: "amount_usd (NUMERIC(18,2))", action: "derived column" },
];

const versions = [
  { v: "v14", who: "bhaskar.r", when: "today 09:12", note: "Add FX conversion + dedupe via QUALIFY" },
  { v: "v13", who: "asha.k", when: "yesterday", note: "Oracle → Snowflake syntax migration" },
  { v: "v12", who: "asha.k", when: "Jun 8", note: "Initial dbt model scaffold" },
];

export default function Transformations() {
  const [tab, setTab] = useState<"preview" | "mapping" | "history">("preview");

  return (
    <div>
      <PageHeader
        title="Transformation Workspace"
        subtitle="fct_orders.sql · Snowflake dialect"
        actions={
          <>
            <Button onClick={() => toast("Dialect converted: Oracle → Snowflake (3 functions rewritten)")}><span className="flex items-center gap-1.5"><Wand2 size={14} /> Convert Dialect</span></Button>
            <Button onClick={() => toast("dbt model generated: models/curated/fct_orders.sql + schema.yml")}><span className="flex items-center gap-1.5"><GitCommitHorizontal size={14} /> Generate dbt Model</span></Button>
            <Button primary onClick={() => { setTab("preview"); toast("Preview executed: 3 rows · 1.2 GB scanned · 0.84s"); }}><span className="flex items-center gap-1.5"><Play size={14} /> Run Preview</span></Button>
          </>
        }
      />

      <div className="grid lg:grid-cols-5 gap-4">
        <Card className="lg:col-span-3 !p-0 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border)] bg-[#0c1220]">
            <span className="text-xs font-mono text-slate-400">models/curated/fct_orders.sql</span>
            <span className="text-xs text-emerald-400">✓ syntax valid</span>
          </div>
          <pre className="p-4 text-[12.5px] leading-relaxed font-mono text-slate-300 overflow-x-auto whitespace-pre max-h-[560px]">{sql}</pre>
        </Card>

        <div className="lg:col-span-2 space-y-4">
          <Card className="!p-0 overflow-hidden">
            <div className="flex border-b border-[var(--border)]">
              {(["preview", "mapping", "history"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-4 py-2.5 text-xs font-medium capitalize ${tab === t ? "text-indigo-300 border-b-2 border-indigo-400" : "text-slate-400 hover:text-slate-200"}`}
                >
                  {t === "preview" ? "Query Preview" : t === "mapping" ? "Schema Mapping" : "Version History"}
                </button>
              ))}
            </div>
            <div className="p-4">
              {tab === "preview" && (
                <div className="overflow-x-auto">
                  <table className="text-[11px] font-mono w-full">
                    <thead>
                      <tr className="text-slate-500 border-b border-[var(--border)]">
                        {Object.keys(preview[0]).map((k) => <th key={k} className="text-left py-1.5 px-2 whitespace-nowrap">{k}</th>)}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {preview.map((r, i) => (
                        <tr key={i}>{Object.values(r).map((v, j) => <td key={j} className="py-1.5 px-2 text-slate-300 whitespace-nowrap">{v}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-[11px] text-slate-500 mt-3">3 of 412,118,240 rows · scanned 1.2 GB · 0.84s</p>
                </div>
              )}
              {tab === "mapping" && (
                <Table headers={["Source Column", "Target Column", "Action"]}>
                  {mappings.map((m, i) => (
                    <tr key={i}>
                      <td className="py-2 px-3 font-mono text-xs text-slate-400">{m.src}</td>
                      <td className="py-2 px-3 font-mono text-xs text-slate-200">{m.tgt}</td>
                      <td className="py-2 px-3"><Tag>{m.action}</Tag></td>
                    </tr>
                  ))}
                </Table>
              )}
              {tab === "history" && (
                <div className="space-y-3">
                  {versions.map((v) => (
                    <div key={v.v} className="flex items-start gap-3 text-sm">
                      <span className="font-mono text-xs text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-md mt-0.5">{v.v}</span>
                      <div>
                        <div className="text-slate-200">{v.note}</div>
                        <div className="text-xs text-slate-500">{v.who} · {v.when}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-medium text-slate-300 mb-2">AI Assist</h3>
            <p className="text-xs text-slate-400 mb-3">Convert dialects, explain queries, or generate models from a prompt.</p>
            <div className="flex flex-wrap gap-2">
              {["Oracle → Snowflake", "Teradata → BigQuery", "Explain this query", "Optimize joins", "Generate tests"].map((a) => (
                <button key={a} onClick={() => toast(`AI Assist: "${a}" queued on this model`)} className="px-2.5 py-1.5 rounded-lg text-xs border border-[var(--border)] text-slate-300 hover:border-indigo-500/50 hover:bg-indigo-500/10">{a}</button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
