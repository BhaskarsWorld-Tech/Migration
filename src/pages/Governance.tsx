import { ShieldCheck, Users, FileSearch, KeyRound } from "lucide-react";
import { Card, PageHeader, StatusBadge, Table, Tag } from "../components/ui";

const policies = [
  { name: "PII Masking — customers.email", scope: "curated.customers", type: "Dynamic Masking", status: "Healthy" },
  { name: "Finance Row Access", scope: "curated.billing", type: "Row-Level Security", status: "Healthy" },
  { name: "GDPR Retention — clickstream 30d", scope: "staging.clickstream_raw", type: "Retention", status: "Healthy" },
  { name: "Restricted Tag Enforcement", scope: "tag: restricted", type: "Access Policy", status: "Warning" },
];

const audit = [
  { who: "asha.k", what: "Granted SELECT on curated.billing to role FINANCE_ANALYST", when: "today 08:51" },
  { who: "system", what: "Masked 1,204 email values failing format rule before publish", when: "today 09:01" },
  { who: "bhaskar.r", what: "Updated retention policy on staging.clickstream_raw (60d → 30d)", when: "yesterday" },
  { who: "ml-svc", what: "Service account key rotated (90-day policy)", when: "Jun 9" },
];

const roles = [
  { role: "PLATFORM_ADMIN", members: 3, perms: ["all"] },
  { role: "DATA_ENGINEER", members: 14, perms: ["pipelines", "transformations", "quality"] },
  { role: "FINANCE_ANALYST", members: 22, perms: ["catalog:read", "billing:select"] },
  { role: "ML_ENGINEER", members: 8, perms: ["feature-store", "catalog:read"] },
];

export default function Governance() {
  return (
    <div>
      <PageHeader title="Governance" subtitle="Policies, access control, and audit trail" />

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <Card>
          <h3 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2"><ShieldCheck size={15} className="text-emerald-600" /> Active Policies</h3>
          <Table headers={["Policy", "Scope", "Type", "Status"]}>
            {policies.map((p) => (
              <tr key={p.name}>
                <td className="py-2.5 px-3 text-slate-800">{p.name}</td>
                <td className="py-2.5 px-3 text-slate-500 font-mono text-xs">{p.scope}</td>
                <td className="py-2.5 px-3 text-slate-700 text-xs">{p.type}</td>
                <td className="py-2.5 px-3"><StatusBadge status={p.status} /></td>
              </tr>
            ))}
          </Table>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2"><Users size={15} className="text-indigo-600" /> Roles (RBAC)</h3>
          <Table headers={["Role", "Members", "Permissions"]}>
            {roles.map((r) => (
              <tr key={r.role}>
                <td className="py-2.5 px-3 text-slate-800 font-mono text-xs">{r.role}</td>
                <td className="py-2.5 px-3 text-slate-500">{r.members}</td>
                <td className="py-2.5 px-3"><div className="flex gap-1.5 flex-wrap">{r.perms.map((p) => <Tag key={p}>{p}</Tag>)}</div></td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>

      <Card>
        <h3 className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-2"><FileSearch size={15} className="text-cyan-600" /> Audit Trail</h3>
        <div className="space-y-3">
          {audit.map((a, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <KeyRound size={14} className="text-slate-500 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-800">{a.what}</span>
                <div className="text-xs text-slate-500">{a.who} · {a.when}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
