# Technical Architecture & REST API Guide

## Technology Stack
- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript (strict mode)
- **Database:** MySQL 8.0+ / MariaDB via Prisma ORM 7 (`@prisma/adapter-mariadb`) — **38 models**
- **Styling & UI:** Tailwind CSS v4 + Radix UI primitives (**Nordic Pine & Slate Teal** palette)
- **Auth & RBAC:** NextAuth.js v4 + 5-tier RBAC hierarchy + 16 granular permissions
- **AI Providers:** OpenAI (copywriting & cost-guard routing), Stability AI (images), Canva integration — metered in `AiUsageLog`
- **Storage:** AWS S3 / Cloudflare R2 with presigned PUT uploads
- **Billing:** Stripe subscriptions, customer portal, webhooks, and `WorkspaceUsage` entitlements
- **Real-Time:** Server-Sent Events (SSE) via in-memory event bus

## Route Architecture
- **150 App Router pages** (`(public)`, `(auth)`, `(setup)`, `(dashboard)`, `oauth`)
- **249 REST & MCP API routes** grouped across `(account)`, `(workspace)`, `(publishing)`, `(media)`, `(integrations)`, `(analytics)`, `(advertising)`, `(platform)`, `(system)`, `(public)`, `health/`, and `mcp/`

## 38 Prisma Models by Domain
- **Identity & Tenancy:** `User`, `Account`, `Session`, `Workspace`, `WorkspaceMember`, `WorkspaceInvite`, `WorkspaceApiToken`
- **RBAC & Governance:** `Role`, `Permission`, `RolePermission`, `SystemConfig`, `ActivityLog`, `Notification`
- **Publishing & Ideation:** `SocialAccount`, `Collection`, `Post`, `PostIdea`, `Idea`, `IdeaTeamMember`, `IdeaChatMessage`, `Tag`
- **Analytics:** `Analytics`, `PlatformAnalytics`, `PlatformAnalyticsHistory`, `AnalyticsSyncJob`, `PlatformAnalyticsEvent`
- **Advertising:** `Campaign`, `AdSet`, `Creative`, `LeadForm`, `Ad`, `Lead`
- **Billing & AI Metering:** `SubscriptionPlan`, `WorkspaceSubscription`, `WorkspaceUsage`, `BillingInvoice`, `StripeWebhookEvent`, `AiUsageLog`

## REST API Contract & OpenAPI
- **Interactive Swagger UI:** https://some.k2x.tech/swagger
- **Postman Collection Export:** https://some.k2x.tech/api/doc/postman
- **OpenAPI Summaries:** [`schemas/openapi.yaml`](../schemas/openapi.yaml) · [`schemas/openapi.json`](../schemas/openapi.json)
- **Auth Header:** `Authorization: Bearer <WORKSPACE_API_TOKEN>` (or `x-api-key`)
- **Rate Limits:** `auth`: 12/min · `upload`: 25/min · `ai`: 30/min · `api`: 120/min
- **Health Probes:** `GET /api/health` (liveness) and `GET /api/health/ready` (DB readiness)

## Scheduled Background Jobs (Cron)
- `/api/cron/publish-scheduled` — every 1 minute (atomic job locking)
- `/api/cron/sync-analytics` — every 15 minutes
- `/api/cron/cleanup-database` — daily at 00:00 UTC
- Authenticated with `Authorization: Bearer <CRON_SECRET>` using constant-time verification.
