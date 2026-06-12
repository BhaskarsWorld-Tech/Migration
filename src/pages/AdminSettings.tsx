import { Card, PageHeader, Button, toast } from "../components/ui";

const settings = [
  { section: "Notifications", items: [
    { k: "Slack alerts channel", v: "#data-eng-alerts" },
    { k: "PagerDuty service", v: "data-platform-prod" },
    { k: "Email digest", v: "daily @ 07:00 UTC" },
  ]},
  { section: "Execution Defaults", items: [
    { k: "Default retry count", v: "3 (exponential backoff)" },
    { k: "Run timeout", v: "2 hours" },
    { k: "Concurrency limit", v: "25 concurrent runs" },
  ]},
  { section: "Secrets & Identity", items: [
    { k: "Secrets backend", v: "HashiCorp Vault" },
    { k: "SSO provider", v: "Okta (SAML)" },
    { k: "Service account key rotation", v: "90 days" },
  ]},
  { section: "Environments", items: [
    { k: "Active environments", v: "dev · staging · production" },
    { k: "Promotion flow", v: "PR-based, CI validation required" },
    { k: "Infra region", v: "us-central1 (primary), us-east1 (DR)" },
  ]},
];

export default function AdminSettings() {
  return (
    <div>
      <PageHeader title="Admin Settings" subtitle="Platform-wide configuration" actions={<Button primary onClick={() => toast("✓ Settings saved and propagated to all environments")}>Save Changes</Button>} />
      <div className="grid md:grid-cols-2 gap-4">
        {settings.map((s) => (
          <Card key={s.section}>
            <h3 className="text-sm font-medium text-slate-300 mb-4">{s.section}</h3>
            <div className="space-y-3">
              {s.items.map((i) => (
                <div key={i.k} className="flex items-center justify-between text-sm border-b border-[var(--border)] pb-3 last:border-0 last:pb-0">
                  <span className="text-slate-400">{i.k}</span>
                  <span className="text-slate-200">{i.v}</span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
