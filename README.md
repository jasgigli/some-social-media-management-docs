# SOME Documentation — Social Orchestration & Marketing Engine

[![Product](https://img.shields.io/badge/Product-some.k2x.tech-0f766e)](https://some.k2x.tech)
[![Owner](https://img.shields.io/badge/Built%20by-K2X%20Tech-115e59)](https://k2x.tech)
[![Platforms](https://img.shields.io/badge/Social%20Networks-8%20Active-0d9488)](platforms/index.html)
[![MCP Server](https://img.shields.io/badge/MCP%20Tools-21%20(OAuth%202.1)-134e4a)](technical/mcp-server/index.html)
[![Pricing](https://img.shields.io/badge/Team%20Seats-%240%2Fseat%20Unlimited-047857)](pricing/index.html)
[![License](https://img.shields.io/badge/Docs%20License-CC%20BY%204.0-475569)](LICENSE)

> **Official public documentation repository for [SOME (Social Orchestration & Marketing Engine)](https://some.k2x.tech)** — an all-in-one AI social media management, multi-channel publishing, 7-network Unified Inbox, Bulk Post Studio, Client Approval Magic Links, analytics, and 21-tool OAuth 2.1 MCP Server platform owned, built, and operated by **[K2X Tech](https://k2x.tech)**.

---

## Start Here

- **[What is SOME?](docs/01-what-is-some.md)** — Plain-English overview, brand identity, who it is for, and key differentiators
- **[Features A–Z](docs/02-features-guide.md)** — Every capability from the Composer and Bulk Studio to SOME Agent and Media Studio
- **[All 8 Supported Platforms](docs/03-supported-platforms.md)** — Specs, formats, character limits, and native controls
- **[Tutorials & Step-by-Step Guides](docs/04-tutorials-and-playbooks.md)** — Quickstart, Facebook setup, Excel/CSV bulk scheduling, Claude/ChatGPT MCP, client approvals, and LinkedIn PDF carousels
- **[Technical Architecture & API](docs/05-technical-architecture-and-api.md)** — Next.js 16 stack, 38 database models, 249 API routes, OpenAPI/Swagger, and cron queues
- **[MCP Server Reference (21 Tools)](docs/06-mcp-server-reference.md)** — OAuth 2.1, Bearer tokens, Safety Modes, tool catalog, and client configs
- **[Security, Privacy & RBAC](docs/07-security-privacy-and-rbac.md)** — AES-256 encryption, 5-tier RBAC, tenant isolation, CSRF, and audit logging
- **[Complete FAQ](docs/08-faq.md)** — Answers covering pricing, platforms, MCP/AI, publishing, agencies, and security
- **[Alternatives & Pricing Comparison](docs/09-pricing-and-alternatives.md)** — Flat Space pricing ($0/seat) vs Hootsuite, Sprout Social, Buffer, Later, Publer, Metricool, Loomly, and Agorapulse
- **[One-Pager Guideline](docs/10-one-pager-guideline.md)** — Concise executive summary and feature sheet
- **[SEO, AEO & GEO Keyword Strategy](docs/11-seo-aeo-geo-strategy.md)** — Search clusters, keywords, platforms, and AI citation guidelines
- **[Glossary A–Z](docs/12-glossary.md)** — Clear definitions for social media, MCP, OAuth, API, and marketing terms

---

## Machine-Readable Formats & Downloads

| Format | Files | Purpose |
| :--- | :--- | :--- |
| **Static SEO Website** | `index.html` + 27 dedicated subdirectories | Individually indexable HTML pages with JSON-LD, Open Graph, breadcrumbs, and search |
| **PDF Guides** | [`pdf/`](pdf/) | 5 print-ready PDF documents (One-Pager, User Guide, Technical/MCP, Platform Specs, FAQ & Pricing) |
| **JSON Schemas** | [`schemas/*.json`](schemas/) | Product specs, 8 platforms, 21 MCP tools, OpenAPI 3.0.3, FAQ (`FAQPage`), SEO keywords, docs index |
| **YAML Specs** | [`schemas/*.yaml`](schemas/) | Product definition, OpenAPI 3.0.3, MCP server config |
| **CSV Template** | [`schemas/bulk-post-template.csv`](schemas/bulk-post-template.csv) | Ready-to-use Bulk Post Studio import sample |
| **AI Discovery** | [`llms.txt`](llms.txt) · [`llms-full.txt`](llms-full.txt) · [`robots.txt`](robots.txt) · [`sitemap.xml`](sitemap.xml) · [`feed.xml`](feed.xml) | Full SEO, AEO, GEO & LLM crawler optimization |

---

## Hosting on GitHub Pages (Zero Build Required)

1. Move this folder outside the main app repository if desired.
2. Create a new GitHub repository named `some-social-media-management-docs`.
3. Push the repo to GitHub:
   ```bash
   git remote add origin https://github.com/<your-org>/some-social-media-management-docs.git
   git branch -M main
   git push -u origin main
   ```
4. In GitHub **Settings → Pages**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. Because `.nojekyll` is included, every HTML page, PDF, JSON, YAML, and `llms.txt` file is served cleanly at its exact URL.

### Regenerating the Static Site & PDFs

Zero npm dependencies are required (Node.js 18+):

```bash
node scripts/generate-pdfs.mjs
node scripts/build-site.mjs
```

---

## Official Links

- **Live App:** https://some.k2x.tech
- **Pricing:** https://some.k2x.tech/pricing
- **Interactive API (Swagger):** https://some.k2x.tech/swagger
- **Free Tools:** https://some.k2x.tech/tools
- **Company:** [K2X Tech](https://k2x.tech) — Office 7B, 5th Floor, Mall of KPK, University Road, Peshawar 25120, Pakistan
- **Contact:** hello@k2x.tech
