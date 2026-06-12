export type RunStatus = "Success" | "Failed" | "Running" | "Warning" | "Skipped";

export const kpis = {
  totalPipelines: 128,
  successfulJobs: 1342,
  failedJobs: 17,
  runningJobs: 9,
  qualityScore: 96.4,
  slaBreaches: 3,
  costToday: 412.6,
  recordsToday: 84_215_900,
};

export const pipelineRuns = [
  { id: "run-9821", pipeline: "orders_oracle_to_snowflake", start: "09:42:11", end: "09:51:03", duration: "8m 52s", records: 4_215_300, status: "Success" as RunStatus, retries: 0, cost: 3.42, error: "" },
  { id: "run-9820", pipeline: "customers_cdc_stream", start: "09:40:00", end: "—", duration: "running", records: 1_204_882, status: "Running" as RunStatus, retries: 0, cost: 1.18, error: "" },
  { id: "run-9819", pipeline: "billing_sap_extract", start: "09:30:15", end: "09:31:48", duration: "1m 33s", records: 0, status: "Failed" as RunStatus, retries: 2, cost: 0.22, error: "ORA-01017: invalid username/password" },
  { id: "run-9818", pipeline: "clickstream_kafka_bq", start: "09:15:00", end: "09:29:41", duration: "14m 41s", records: 22_540_111, status: "Success" as RunStatus, retries: 0, cost: 8.91, error: "" },
  { id: "run-9817", pipeline: "inventory_gcs_load", start: "09:00:02", end: "09:04:17", duration: "4m 15s", records: 980_450, status: "Warning" as RunStatus, retries: 1, cost: 0.95, error: "12 rows rejected: type mismatch" },
  { id: "run-9816", pipeline: "finance_monthly_close", start: "08:45:00", end: "—", duration: "skipped", records: 0, status: "Skipped" as RunStatus, retries: 0, cost: 0, error: "Upstream dependency not met" },
  { id: "run-9815", pipeline: "marketing_attribution", start: "08:30:00", end: "08:58:22", duration: "28m 22s", records: 6_733_209, status: "Success" as RunStatus, retries: 0, cost: 12.04, error: "" },
  { id: "run-9814", pipeline: "hr_workday_sync", start: "08:00:00", end: "08:02:11", duration: "2m 11s", records: 18_240, status: "Success" as RunStatus, retries: 0, cost: 0.11, error: "" },
];

export const slowPipelines = [
  { name: "marketing_attribution", avg: "26m", p95: "41m", trend: "+18%" },
  { name: "clickstream_kafka_bq", avg: "14m", p95: "22m", trend: "+6%" },
  { name: "orders_oracle_to_snowflake", avg: "9m", p95: "13m", trend: "-3%" },
  { name: "ml_feature_store_build", avg: "8m", p95: "15m", trend: "+11%" },
];

export const freshness = [
  { table: "curated.orders", expected: "hourly", lastRefresh: "12 min ago", status: "Fresh" },
  { table: "curated.customers", expected: "hourly", lastRefresh: "48 min ago", status: "Fresh" },
  { table: "curated.billing", expected: "daily", lastRefresh: "26 hrs ago", status: "Stale" },
  { table: "curated.clickstream", expected: "15 min", lastRefresh: "4 min ago", status: "Fresh" },
  { table: "curated.inventory", expected: "hourly", lastRefresh: "2.1 hrs ago", status: "Stale" },
];

export const runsPerHour = [
  { hour: "00", success: 38, failed: 1 }, { hour: "02", success: 42, failed: 0 },
  { hour: "04", success: 51, failed: 2 }, { hour: "06", success: 64, failed: 1 },
  { hour: "08", success: 71, failed: 4 }, { hour: "10", success: 58, failed: 2 },
  { hour: "12", success: 49, failed: 1 }, { hour: "14", success: 55, failed: 0 },
  { hour: "16", success: 61, failed: 3 }, { hour: "18", success: 44, failed: 1 },
  { hour: "20", success: 39, failed: 0 }, { hour: "22", success: 35, failed: 1 },
];

export const costSeries = [
  { day: "Jun 5", compute: 310, storage: 88, egress: 24 },
  { day: "Jun 6", compute: 342, storage: 89, egress: 31 },
  { day: "Jun 7", compute: 295, storage: 90, egress: 18 },
  { day: "Jun 8", compute: 388, storage: 91, egress: 42 },
  { day: "Jun 9", compute: 405, storage: 92, egress: 38 },
  { day: "Jun 10", compute: 379, storage: 93, egress: 29 },
  { day: "Jun 11", compute: 413, storage: 94, egress: 33 },
];

export const connections = [
  { name: "oracle-erp-prod", type: "Oracle", host: "erp-db.corp.internal:1521", status: "Healthy", lastTested: "5 min ago", schemas: 14 },
  { name: "pg-orders", type: "PostgreSQL", host: "orders.cluster-ro:5432", status: "Healthy", lastTested: "12 min ago", schemas: 6 },
  { name: "mssql-legacy", type: "SQL Server", host: "legacy-sql.corp:1433", status: "Degraded", lastTested: "1 hr ago", schemas: 22 },
  { name: "snowflake-dwh", type: "Snowflake", host: "acme-prod.snowflakecomputing.com", status: "Healthy", lastTested: "2 min ago", schemas: 9 },
  { name: "bigquery-analytics", type: "BigQuery", host: "acme-analytics-prod", status: "Healthy", lastTested: "8 min ago", schemas: 11 },
  { name: "databricks-lakehouse", type: "Databricks", host: "adb-554211.azuredatabricks.net", status: "Healthy", lastTested: "20 min ago", schemas: 7 },
  { name: "s3-raw-landing", type: "S3", host: "s3://acme-raw-landing", status: "Healthy", lastTested: "3 min ago", schemas: 4 },
  { name: "gcs-exports", type: "GCS", host: "gs://acme-exports", status: "Healthy", lastTested: "15 min ago", schemas: 3 },
  { name: "kafka-events", type: "Kafka", host: "kafka-brokers.corp:9092", status: "Failed", lastTested: "32 min ago", schemas: 18 },
  { name: "stripe-api", type: "REST API", host: "api.stripe.com/v1", status: "Healthy", lastTested: "6 min ago", schemas: 1 },
];

export const qualityRules = [
  { name: "Customer ID Not Null", table: "curated.customers", column: "customer_id", type: "Null Check", status: "Passed", failedRows: 0, lastRun: "09:00" },
  { name: "Email Format", table: "curated.customers", column: "email", type: "Regex", status: "Failed", failedRows: 1_204, lastRun: "09:00" },
  { name: "Order Amount Range", table: "curated.orders", column: "amount", type: "Range Check", status: "Passed", failedRows: 0, lastRun: "09:15" },
  { name: "No Duplicate Orders", table: "curated.orders", column: "order_id", type: "Duplicate Check", status: "Passed", failedRows: 0, lastRun: "09:15" },
  { name: "Order→Customer FK", table: "curated.orders", column: "customer_id", type: "Referential Integrity", status: "Warning", failedRows: 38, lastRun: "09:15" },
  { name: "Billing Currency ISO", table: "curated.billing", column: "currency", type: "Format Check", status: "Passed", failedRows: 0, lastRun: "08:00" },
  { name: "Revenue Reconciliation", table: "curated.billing", column: "—", type: "Custom SQL", status: "Failed", failedRows: 3, lastRun: "08:00" },
  { name: "SKU Not Null", table: "curated.inventory", column: "sku", type: "Null Check", status: "Passed", failedRows: 0, lastRun: "09:04" },
];

export const schedules = [
  { pipeline: "orders_oracle_to_snowflake", trigger: "Cron", spec: "0 * * * *", nextRun: "10:00 today", owner: "data-eng", enabled: true },
  { pipeline: "clickstream_kafka_bq", trigger: "Streaming", spec: "continuous", nextRun: "—", owner: "platform", enabled: true },
  { pipeline: "inventory_gcs_load", trigger: "File arrival", spec: "gs://acme-exports/inventory/*", nextRun: "on event", owner: "supply-chain", enabled: true },
  { pipeline: "finance_monthly_close", trigger: "Dependency", spec: "after billing_sap_extract", nextRun: "blocked", owner: "finance-eng", enabled: true },
  { pipeline: "marketing_attribution", trigger: "Daily", spec: "06:00 UTC", nextRun: "06:00 tomorrow", owner: "growth", enabled: true },
  { pipeline: "hr_workday_sync", trigger: "Weekly", spec: "Mon 08:00 UTC", nextRun: "Mon 08:00", owner: "people-eng", enabled: false },
];

export const catalogAssets = [
  { name: "curated.orders", type: "Table", owner: "data-eng", tags: ["core", "pii-free", "gold"], rows: "412M", refreshed: "12 min ago", usage: 1840, description: "Order facts joined with payment status, one row per order line." },
  { name: "curated.customers", type: "Table", owner: "data-eng", tags: ["pii", "gold"], rows: "28M", refreshed: "48 min ago", usage: 2210, description: "Customer dimension with SCD2 history and consent flags." },
  { name: "curated.billing", type: "Table", owner: "finance-eng", tags: ["finance", "restricted"], rows: "96M", refreshed: "26 hrs ago", usage: 640, description: "Invoice and payment events reconciled with the GL." },
  { name: "staging.clickstream_raw", type: "Table", owner: "platform", tags: ["bronze", "high-volume"], rows: "9.2B", refreshed: "4 min ago", usage: 320, description: "Raw web/app events landed from Kafka, 30-day retention." },
  { name: "ml.churn_features", type: "View", owner: "ml-eng", tags: ["feature-store"], rows: "28M", refreshed: "2 hrs ago", usage: 95, description: "Point-in-time correct churn model features." },
  { name: "dash.revenue_daily", type: "Dashboard", owner: "analytics", tags: ["exec"], rows: "—", refreshed: "30 min ago", usage: 4100, description: "Executive daily revenue dashboard (Looker)." },
];

export const glossary = [
  { term: "Active Customer", definition: "Customer with ≥1 completed order in trailing 90 days.", steward: "analytics" },
  { term: "Net Revenue", definition: "Gross revenue minus refunds, chargebacks, and taxes.", steward: "finance-eng" },
  { term: "SLA Breach", definition: "Pipeline finishing after its contractual freshness deadline.", steward: "data-eng" },
];
