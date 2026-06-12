# Migration — DataForge, a Modern Data Engineering Platform UI

A dark-themed, single-page web app for managing data pipelines end to end: connections, visual pipeline building, transformations, data quality, scheduling, monitoring, catalog, lineage, cost, and governance.

## Stack

- **React 19 + TypeScript** on **Vite 6**
- **Tailwind CSS 4** for styling
- **React Router 7** for navigation
- **Recharts** for dashboards and cost charts
- **React Flow (@xyflow/react)** for the drag-and-drop Pipeline Builder and Lineage graph
- **lucide-react** icons

All data is currently mock data in `src/data/mock.ts` — swap it for real API calls when a backend is ready.

## Modules

| Route | Module |
|---|---|
| `/` | Dashboard — KPI cards, runs/hour, cost trend, recent runs, slow pipelines, freshness |
| `/connections` | Source connections (Oracle, Postgres, Snowflake, BigQuery, Kafka, S3, GCS, APIs…) with add/test modal |
| `/pipelines` | Drag-and-drop Pipeline Builder (source → transform → quality → load → notify) |
| `/transformations` | SQL workspace with query preview, schema mapping, version history, dialect conversion |
| `/quality` | Data quality rules (null, duplicate, range, referential, regex, custom SQL) |
| `/scheduler` | Cron, daily/weekly, file-arrival, dependency, and streaming triggers |
| `/monitoring` | Run logs with status filters, retries, cost, and errors |
| `/catalog` | Searchable data catalog with tags, owners, usage, and business glossary |
| `/lineage` | Interactive lineage graph: source → staging → transformation → curated → consumers |
| `/cost` | Spend trends, cost by pipeline, warehouse utilization |
| `/governance` | Policies, RBAC roles, audit trail |
| `/settings` | Platform-wide admin configuration |

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```
