# SkillGapApp

Next.js + TailwindCSS one‑page marketing site for a next‑generation learning platform.

## Tech Stack
- Next.js 14 (App Router)
- React 18
- TailwindCSS 3

## Quick Start
1) Install dependencies
```
npm install
```
2) Run the dev server
```
npm run dev
```
3) Open http://localhost:3000

Note: Older static files (`index.html`, `styles/`, `src/`) may exist from the initial scaffold but are not used by Next.js.

## App Structure
- `app/` – App Router pages and global styles
  - `page.tsx` – One‑pager with sections
  - `skills-gap-analysis/page.tsx` – Industry-specific download page
  - `globals.css` – Tailwind base/styles
- `components/` – UI components (Navbar, Hero, Industries, Features, ForCompanies, Footer)
- `public/` – Static assets (favicon, etc.)

## One‑Pager Sections (MVP)
- Home (Hero with CTA)
- User Dashboard (4 cards: Healthcare, Finance, Construction, CRE — Employee/Admin buttons)
- Industries (4 cards with external "Download Skills Gap Analysis" links)
- Features (Personalized paths, Dashboards, Gamification)
- For Companies (Enterprise vs. SMB)
- Footer

## Skills Gap Analysis Route
- Path: `/skills-gap-analysis?industry=healthcare|finance|real-estate|construction`
- Provides a temporary client-side “Download PDF” (placeholder). We can connect real PDF generation later.

## Scripts
- `npm run dev` – Start dev server
- `npm run build` – Production build
- `npm start` – Run production build
- `npm run lint` – Lint

## Next Steps
- Hook up real PDF generation (server action or API route) and brand assets.
- Add auth (Login/Get Started), dashboards, survey, and onboarding flows.

## Dashboards
- Employee Dashboard: `/dashboard/employee`
  - Purpose-driven healthcare view with progress, recommended next step, badges, modules, assessments, resources, and suggested APIs.
- HR/Admin Dashboard: `/dashboard/admin`
  - Org-wide control center with skills gap heatmap, compliance tracker, assignments, reports, settings, and suggested integrations.
- Finance Employee Dashboard: `/dashboard/finance/employee`
  - Personalized fintech learning (payments, blockchain, AI fraud, cloud, RegTech) with progress, badges, modules, assessments, and resources.
- Finance HR/Admin Dashboard: `/dashboard/finance/admin`
  - Finance-focused heatmaps, compliance tracker (KYC/AML, SEC Digital Assets, Cybersecurity), assignments, reports, settings, and suggested APIs.
- Construction Employee Dashboard: `/dashboard/construction/employee`
  - Upskilling journey with BIM, AR/VR, drones, robotics, and safety modules; progress, badges, assessments, resources, and API suggestions.
- Construction HR/Admin Dashboard: `/dashboard/construction/admin`
  - Workforce gap heatmaps, OSHA/BIM/AR compliance tracker, assignments by role, reports, settings, and integrations.
- Commercial Real Estate Employee Dashboard: `/dashboard/real-estate/employee`
  - PropTech & Compliance upskilling (Digital Twins, Smart Buildings, Tokenization, AI Insights) with progress, badges, modules, assessments, and resources.
- Commercial Real Estate HR/Admin Dashboard: `/dashboard/real-estate/admin`
  - Portfolio skills heatmaps, compliance tracker, assignments, reports (PDF/CSV), settings, and suggested integrations.

---

## Enterprise Architecture Overview (target end‑state)

- **Multi‑tenant SaaS**
  - Tenant isolation via org ID (row‑level security) and RBAC (Employee, Manager, Admin, SuperAdmin).
  - SSO/SAML/OIDC for enterprise identity (Okta, Entra ID), SCIM for user provisioning.

- **Core services**
  - Learning Catalog & Paths: modules, lessons, assessments, prerequisites, SCORM/xAPI support.
  - User Progress & Skills: completions, scores, badges, skill evidence, competency levels.
  - Assignments & Compliance: role/department/location scoped assignments, due dates, attestations, audit trails.
  - Reporting & Analytics: skills heatmaps, compliance status, trends, exports (CSV/PDF) and webhook callbacks.

- **Data & Storage**
  - Primary DB (e.g., Postgres) for users, orgs, enrollments, assignments, skills, evidence.
  - Object storage (S3/GCS) for content, certificates, exports.
  - Caching (Redis) for sessions, feature flags, leaderboard, recent analytics.

- **Integrations (by vertical)**
  - Healthcare: EHR (FHIR), HIPAA controls, PHI redaction; device data via IoT hubs.
  - Finance: HRIS (Workday/BambooHR), KYC/AML data, policy attestations.
  - Construction: Procore, OSHA APIs, BIM (Autodesk), device telemetry.
  - CRE: BMS/BACnet, IoT hubs, digital twins, ESG reporting (EnergyStar/GRESB/LEED).

- **APIs & Events**
  - REST/GraphQL for CRUD and reporting; webhook events for completions, expirations, infra alerts.
  - Audit logging service with immutable store for compliance.

- **Security & Compliance**
  - Encryption in transit (TLS) and at rest; secrets via KMS/HashiCorp Vault.
  - SOC 2 controls, data retention, right‑to‑be‑forgotten, DLP for uploads.
  - PII/PHI segregation and data residency options.

- **Frontend**
  - Next.js App Router with route groups for `employee`, `manager`, `admin`.
  - Feature flagging for beta modules; design system built on Tailwind.

- **Deployments & Environments**
  - Vercel for frontend + edge functions; backend services on managed PaaS (or serverless) with CI/CD.
  - Envs: Dev, Staging, Prod; blue/green or canary rollouts.

## Current MVP (what you can click today)

- Homepage with: User Dashboard (4 industries, 8 links), Industries (download analysis), Features, For Companies.
- Employee/Admin dashboards for Healthcare, Finance, Construction, CRE with sample UI and content.
- Light‑blue styling for training modules; IoT-focused content for Construction and CRE.

## Roadmap

- Add auth (NextAuth/OIDC) and basic RBAC.
- Connect assessments, badges, and exports; add API routes for reports.
- Integrations per industry (Procore, BACnet/IoT hubs, FHIR/HL7, HRIS).
- Add server actions, caching, and telemetry; observability (logs/metrics/traces).

---

## Publish to Vercel

1) Push this repo to GitHub (see commands below).
2) In Vercel, "Import Project" and select the GitHub repo.
3) Framework preset: Next.js; default build.
4) Set env vars if needed; deploy. Vercel will build on every push to `main`.

### Git commands

```
git init
git add .
git commit -m "docs: add enterprise architecture overview and MVP details"
git branch -M main
git remote add origin https://github.com/Abel7888/Skillgap
git push -u origin main
