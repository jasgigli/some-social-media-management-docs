import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_URL = "https://k2xtech.github.io/some-social-media-management-docs";
const APP_URL = "https://some.k2x.tech";
const TODAY = "2026-12-29";

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
const writeFile = (rel, content) => {
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
};
const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const product = readJson("schemas/some-product.json");
const platformsData = readJson("schemas/platforms.json");
const mcpData = readJson("schemas/mcp-tools.json");
const faqData = readJson("schemas/faq.json");
const seoData = readJson("schemas/seo-keywords.json");

const basePrefix = (route) => {
  if (route === "index.html") return "./";
  const depth = route.split("/").length - 1;
  return "../".repeat(depth);
};

const canonicalUrl = (route) => {
  if (route === "index.html") return `${SITE_URL}/`;
  return `${SITE_URL}/${route.replace(/index\.html$/, "")}`;
};

const NAV_GROUPS = [
  {
    title: "Getting Started",
    items: [
      { label: "Documentation Home", route: "index.html" },
      { label: "What is SOME?", route: "what-is-some/index.html" },
      { label: "Features A–Z", route: "features/index.html" },
      { label: "One-Pager Guideline", route: "one-pager/index.html" },
      { label: "Pricing ($0/Seat)", route: "pricing/index.html" },
    ],
  },
  {
    title: "8 Social Platforms",
    items: [
      { label: "All Platforms Hub", route: "platforms/index.html" },
      ...platformsData.platforms.map((p) => ({
        label: p.name.replace(" (Profiles & Company Pages)", "").replace(" (Meta Threads)", "").replace(" (AT Protocol)", "").replace(" (Federated ActivityPub)", ""),
        route: `platforms/${p.id}/index.html`,
      })),
    ],
  },
  {
    title: "Tutorials & Guides",
    items: [
      { label: "Tutorials Hub", route: "tutorials/index.html" },
      { label: "5-Minute Quickstart", route: "tutorials/quickstart/index.html" },
      { label: "Connect Facebook Pages", route: "tutorials/connect-facebook-pages/index.html" },
      { label: "Bulk Excel/CSV Scheduling", route: "tutorials/bulk-excel-csv-scheduling/index.html" },
      { label: "Connect Claude & ChatGPT (MCP)", route: "tutorials/connect-claude-chatgpt-mcp/index.html" },
      { label: "Client Approval Magic Links", route: "tutorials/client-approval-magic-links/index.html" },
      { label: "LinkedIn PDF Carousels", route: "tutorials/linkedin-pdf-carousel-guide/index.html" },
    ],
  },
  {
    title: "Technical & Developers",
    items: [
      { label: "Technical Docs Hub", route: "technical/index.html" },
      { label: "System Architecture", route: "technical/architecture/index.html" },
      { label: "REST API & Swagger", route: "technical/rest-api/index.html" },
      { label: "MCP Server (21 Tools)", route: "technical/mcp-server/index.html" },
      { label: "Security, Privacy & Encryption", route: "technical/security-privacy/index.html" },
      { label: "Roles, RBAC & Workflows", route: "technical/roles-rbac-workflows/index.html" },
      { label: "Deployment & Operations", route: "technical/deployment-guide/index.html" },
    ],
  },
  {
    title: "Reference & Downloads",
    items: [
      { label: "Competitor Alternatives", route: "alternatives/index.html" },
      { label: "Complete FAQ", route: "faq/index.html" },
      { label: "Glossary A–Z", route: "glossary/index.html" },
      { label: "Downloads (PDF/JSON/YAML)", route: "downloads/index.html" },
    ],
  },
];

const orgLd = {
  "@type": "Organization",
  name: "K2X Tech",
  url: "https://k2x.tech",
  email: "hello@k2x.tech",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 7B, 5th Floor, Mall of KPK, University Road",
    addressLocality: "Peshawar",
    postalCode: "25120",
    addressRegion: "Khyber Pakhtunkhwa",
    addressCountry: "PK",
  },
};

const pages = [];

const addPage = (p) => pages.push(p);

// --- 1. HOME ---
addPage({
  route: "index.html",
  category: "Overview",
  title: "SOME Documentation — AI Social Media Management & 21-Tool MCP Server",
  description:
    "Official A-to-Z public documentation for SOME (Social Orchestration & Marketing Engine) by K2X Tech. Guides, tutorials, 8 social platforms, 21-tool MCP server, REST API, PDFs, JSON/YAML specs, and FAQ.",
  keywords: [
    "SOME social media manager",
    "Social Orchestration and Marketing Engine",
    "AI social media management docs",
    "social media MCP server",
    "flat pricing social media scheduler",
    "K2X Tech",
  ],
  schemaType: "WebSite",
  body: `
<div class="hero">
  <span class="eyebrow">Official Public Documentation · K2X Tech</span>
  <h1>SOME — Social Orchestration &amp; Marketing Engine</h1>
  <p>Complete A-to-Z user guides, platform specs, step-by-step tutorials, REST API &amp; 21-tool MCP Server reference, PDFs, JSON/YAML schemas, and FAQ for managing 8 social networks with <strong>unlimited team members at $0/seat</strong>.</p>
  <div class="hero-actions">
    <a class="btn" href="what-is-some/index.html">Start Here: What is SOME?</a>
    <a class="btn btn-ghost" href="tutorials/quickstart/index.html">5-Minute Quickstart</a>
    <a class="btn btn-ghost" href="downloads/index.html">Download PDFs &amp; Schemas</a>
    <a class="btn btn-ghost" href="${APP_URL}" target="_blank" rel="noopener">Open App ↗</a>
  </div>
</div>

<div class="stats">
  <div class="stat"><strong>8</strong><span>Active Social Networks</span></div>
  <div class="stat"><strong>7</strong><span>Unified Inbox Networks</span></div>
  <div class="stat"><strong>21</strong><span>MCP AI-Agent Tools</span></div>
  <div class="stat"><strong>$0/seat</strong><span>Unlimited Team Members</span></div>
  <div class="stat"><strong>249</strong><span>REST &amp; MCP API Routes</span></div>
</div>

<h2>Explore the Documentation</h2>
<div class="grid">
  <a class="card" href="what-is-some/index.html"><h3>What is SOME?</h3><p>Plain-English overview, brand identity, who it is built for, and core differentiators.</p></a>
  <a class="card" href="features/index.html"><h3>Features A–Z</h3><p>Composer, Bulk Post Studio, Unified Inbox, Media Studio, PDF-to-Carousel, Kanban &amp; SOME Agent.</p></a>
  <a class="card" href="platforms/index.html"><h3>All 8 Social Platforms</h3><p>Dedicated indexable specs for Facebook, Instagram, LinkedIn, Threads, TikTok, YouTube, Bluesky &amp; Mastodon.</p></a>
  <a class="card" href="tutorials/index.html"><h3>Tutorials &amp; Playbooks</h3><p>Step-by-step setup guides for quickstart, Excel/CSV bulk scheduling, MCP, and client approvals.</p></a>
  <a class="card" href="technical/mcp-server/index.html"><h3>21-Tool MCP Server</h3><p>Connect Claude, ChatGPT, Cursor &amp; Antigravity with OAuth 2.1 + PKCE and Safety Guardrails.</p></a>
  <a class="card" href="technical/architecture/index.html"><h3>Technical Architecture</h3><p>Next.js 16 stack, 38 Prisma models, REST API, security, RBAC &amp; deployment operations.</p></a>
  <a class="card" href="pricing/index.html"><h3>Flat Space Pricing</h3><p>Free forever ($0), Premium ($19/mo), Pro ($49/mo), Enterprise — unlimited accounts &amp; seats.</p></a>
  <a class="card" href="alternatives/index.html"><h3>Alternatives &amp; Comparisons</h3><p>Compare SOME against Hootsuite, Sprout Social, Buffer, Later, Publer, Metricool, Loomly &amp; Agorapulse.</p></a>
  <a class="card" href="faq/index.html"><h3>Complete FAQ</h3><p>Authoritative answers optimized for users, Google featured snippets, and AI search engines.</p></a>
  <a class="card" href="one-pager/index.html"><h3>One-Pager Guideline</h3><p>Executive summary sheet with instant PDF download and print-ready layout.</p></a>
  <a class="card" href="downloads/index.html"><h3>Downloads Center</h3><p>All 5 PDFs, OpenAPI JSON/YAML, MCP catalog JSON/YAML, FAQ JSON, CSV template &amp; Markdown.</p></a>
  <a class="card" href="glossary/index.html"><h3>Glossary A–Z</h3><p>Clear definitions for social media, MCP, OAuth 2.1, AT Protocol, ActivityPub, AEO &amp; GEO.</p></a>
</div>

<h2>Free Public Social Media Tools</h2>
<div class="grid">
  ${product.freeTools
    .map(
      (t) =>
        `<a class="card" href="${esc(t.url)}" target="_blank" rel="noopener"><h3>${esc(t.name)} ↗</h3><p>${esc(t.summary)}</p></a>`
    )
    .join("\n")}
</div>
`,
});

// --- 2. WHAT IS SOME ---
addPage({
  route: "what-is-some/index.html",
  category: "Overview",
  title: "What is SOME? — Social Orchestration & Marketing Engine Explained",
  description:
    "Learn what SOME (Social Orchestration & Marketing Engine) is, who built it (K2X Tech), who it is designed for, and how it replaces expensive per-seat social media schedulers.",
  keywords: ["what is SOME", "Social Orchestration and Marketing Engine", "K2X Tech", "AI social media manager"],
  body: `
<article>
  <div class="meta-row"><span class="pill">Non-Technical Overview</span><span class="pill">Brand Identity</span></div>
  <h1>What is SOME? (Social Orchestration &amp; Marketing Engine)</h1>
  <p class="lead"><strong>SOME</strong> is an all-in-one, multi-tenant AI social media management, publishing, Unified Inbox, team approval, analytics, and MCP AI-agent orchestration platform owned, built, and operated by <a href="https://k2x.tech" target="_blank" rel="noopener">K2X Tech</a>.</p>

  <div class="callout"><strong>Canonical Fact:</strong> Brand: <strong>SOME</strong> (Social Orchestration &amp; Marketing Engine) · Owner: <strong>K2X Tech</strong> · Website: <a href="${APP_URL}">${APP_URL}</a> · Headquarters: Office 7B, 5th Floor, Mall of KPK, University Road, Peshawar 25120, Pakistan · Email: <a href="mailto:hello@k2x.tech">hello@k2x.tech</a>.</div>

  <h2>Who is SOME Built For?</h2>
  <div class="grid">
    <div class="card"><h3>Solo Creators &amp; Founders</h3><p>Publish across 8 networks from one composer, generate native captions with AI, and start free forever on 1 Space.</p></div>
    <div class="card"><h3>Social Media Managers</h3><p>Run calendars, bulk-schedule Excel/CSV campaigns, automate UTMs &amp; first comments, and reply across 7 networks in one Inbox.</p></div>
    <div class="card"><h3>Digital Agencies</h3><p>Isolate each client in its own Space, invite unlimited team members at <strong>$0/seat</strong>, and share no-login Client Approval Magic Links.</p></div>
    <div class="card"><h3>AI-Native Teams &amp; Developers</h3><p>Connect Claude, ChatGPT, Cursor, Claude Code, Google Antigravity, or n8n via the native <strong>21-tool OAuth 2.1 MCP Server</strong>.</p></div>
  </div>

  <h2>5 Reasons Teams Switch to SOME</h2>
  <ol>
    <li><strong>Flat Space Pricing ($0/Seat):</strong> Never pay per user or per social account.</li>
    <li><strong>8 Networks Including the Open Web:</strong> Facebook Pages, Instagram, LinkedIn, Threads, TikTok, YouTube &amp; Shorts, Bluesky, and Mastodon.</li>
    <li><strong>Native 21-Tool MCP Server:</strong> Connect AI agents with Safety Guardrails (<code>READ_ONLY</code>, <code>DRAFT_AND_REVIEW</code>, <code>FULL_AUTONOMOUS</code>).</li>
    <li><strong>Pre-Flight Diagnostics &amp; Failed-Only Retry:</strong> Fix failed channels without duplicating already-live posts.</li>
    <li><strong>Complete Workflow Suite:</strong> Bulk Post Studio, 7-network Unified Inbox, S3 Media Studio, PDF-to-Carousel, and Kanban Approvals.</li>
  </ol>
</article>
`,
});

// --- 3. FEATURES ---
addPage({
  route: "features/index.html",
  category: "Overview",
  title: "Features A–Z — Complete Capabilities of SOME",
  description:
    "Explore every feature in SOME: Master-to-Platform Composer, Bulk Excel/CSV Studio, 7-network Unified Inbox, Media Studio, PDF-to-Carousel, Kanban Approvals, Client Magic Links, SOME Agent & Analytics.",
  keywords: ["social media management features", "bulk post studio", "unified social inbox", "PDF to carousel", "client approval magic links"],
  body: `
<article>
  <h1>Features A–Z</h1>
  <p class="lead">Every capability required to plan, create, approve, publish, engage, automate, and measure across 8 social networks.</p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Feature</th><th>What It Does</th><th>Highlights</th></tr></thead>
      <tbody>
        <tr><td><strong>Master-to-Platform Composer</strong></td><td>Write once, tailor per network</td><td>TipTap rich editor, native-ready optimizer, hooks, alt-text, link lifting</td></tr>
        <tr><td><strong>Pre-Flight &amp; Auto-Trim</strong></td><td>Validate before publishing</td><td>Checks media requirements, char limits, mixed media; 1-click Auto-Trim</td></tr>
        <tr><td><strong>Failed-Only Channel Retry</strong></td><td>Zero duplicate posts</td><td>Edit &amp; retry only failed channels on partial multi-network publishes</td></tr>
        <tr><td><strong>Bulk Post Studio (.xlsx/.csv)</strong></td><td>High-volume spreadsheet publishing</td><td>2-column visual previews, Publish Now, stagger schedule, Media Studio picker</td></tr>
        <tr><td><strong>7-Network Unified Inbox</strong></td><td>Centralized comment management</td><td>Read &amp; reply natively on FB, IG, LinkedIn, Threads, YouTube, Bluesky, Mastodon</td></tr>
        <tr><td><strong>Media Studio &amp; PDF-to-Carousel</strong></td><td>S3/R2 asset library</td><td>Folders, favorites, trash, lightbox, native LinkedIn PDFs, IG slide conversion</td></tr>
        <tr><td><strong>Kanban &amp; Client Magic Links</strong></td><td>Frictionless approvals</td><td>Drafts → In Review → Needs Work → Ready to Post + HMAC-SHA256 no-login links</td></tr>
        <tr><td><strong>SOME Agent &amp; AI Vision</strong></td><td>In-app AI copilot</td><td>21-tool MCP backend, 4 playbooks, 7 templates, auto accessibility alt-text</td></tr>
        <tr><td><strong>First-Comment &amp; Auto-UTM</strong></td><td>Reach &amp; attribution</td><td>Native first comments (FB/IG/LinkedIn) + automatic UTM campaign tagging</td></tr>
        <tr><td><strong>Evergreen Auto-Reposting</strong></td><td>Maximize top content</td><td>Recurring schedules for evergreen posts</td></tr>
        <tr><td><strong>Analytics &amp; Meta Ads Sync</strong></td><td>Cross-platform measurement</td><td>Follower growth, reach, heatmap, interactions, single-post KPIs &amp; Meta Leads</td></tr>
      </tbody>
    </table>
  </div>
</article>
`,
});

// --- 4. PLATFORMS HUB + 8 INDIVIDUAL PLATFORM PAGES ---
addPage({
  route: "platforms/index.html",
  category: "Platforms",
  title: "All 8 Supported Social Media Platforms — Specs & Limits",
  description:
    "Compare character limits, supported media formats, Unified Inbox availability, and native publishing features for all 8 social networks supported by SOME.",
  keywords: ["supported social platforms", "social media character limits", "8 network scheduler", "Bluesky Mastodon Threads scheduler"],
  body: `
<article>
  <h1>All 8 Supported Social Media Platforms</h1>
  <p class="lead">Native publishing, analytics, and scheduling across mainstream and decentralized networks — all inside one Space.</p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Platform</th><th>Caption Limit</th><th>Unified Inbox</th><th>First Comment</th><th>API / Protocol</th></tr></thead>
      <tbody>
        ${platformsData.platforms
          .map(
            (p) =>
              `<tr><td><a href="${p.id}/index.html"><strong>${esc(p.name)}</strong></a></td><td>${p.captionLimit.toLocaleString()} chars</td><td>${p.unifiedInbox ? "Yes" : "—"}</td><td>${p.firstComment ? "Yes" : "—"}</td><td>${esc(p.api)}</td></tr>`
          )
          .join("\n")}
      </tbody>
    </table>
  </div>
  <div class="grid">
    ${platformsData.platforms
      .map(
        (p) =>
          `<a class="card" href="${p.id}/index.html"><h3>${esc(p.name)}</h3><p>Max ${p.captionLimit.toLocaleString()} chars · ${esc(p.mediaFormats.slice(0, 3).join(", "))}</p></a>`
      )
      .join("\n")}
  </div>
</article>
`,
});

for (const p of platformsData.platforms) {
  addPage({
    route: `platforms/${p.id}/index.html`,
    category: "Platforms",
    title: `${p.name} Scheduler & API Guide — SOME Documentation`,
    description: `How to schedule, publish, optimize, and analyze ${p.name} posts using SOME. Caption limit: ${p.captionLimit} chars, ${p.api}, formats: ${p.mediaFormats.join(", ")}.`,
    keywords: [`${p.name} scheduler`, `${p.id} automation`, `${p.name} API`, "SOME social media manager"],
    body: `
<article>
  <div class="meta-row">
    <span class="pill">${esc(p.api)}</span>
    <span class="pill">${p.captionLimit.toLocaleString()} char limit</span>
    ${p.unifiedInbox ? '<span class="pill">Unified Inbox</span>' : ""}
    ${p.firstComment ? '<span class="pill">First Comment</span>' : ""}
  </div>
  <h1>${esc(p.name)} Scheduler &amp; Integration Guide</h1>
  <p class="lead">Connect and publish natively to <strong>${esc(p.name)}</strong> from your SOME workspace using <strong>${esc(p.authMethod)}</strong>.</p>

  <h2>Supported Media Formats</h2>
  <ul>${p.mediaFormats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>

  <h2>Native Features &amp; Controls</h2>
  <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>

  <h2>Technical Integration Details</h2>
  <div class="table-wrap">
    <table>
      <tbody>
        <tr><th>API / Protocol</th><td>${esc(p.api)}</td></tr>
        <tr><th>Authentication</th><td>${esc(p.authMethod)}</td></tr>
        <tr><th>Caption Limit</th><td>${p.captionLimit.toLocaleString()} characters</td></tr>
        <tr><th>Media Required</th><td>${p.mediaRequired ? "Yes" : "No (text posts supported)"}</td></tr>
        <tr><th>Unified Inbox Replies</th><td>${p.unifiedInbox ? "Supported" : "Not currently enabled"}</td></tr>
        <tr><th>Native First Comment</th><td>${p.firstComment ? "Supported" : "—"}</td></tr>
        <tr><th>Auto-UTM Tagging</th><td>${p.autoUtm ? "Supported" : "—"}</td></tr>
        ${p.callbackPath ? `<tr><th>OAuth Callback URL</th><td><code>${APP_URL}${esc(p.callbackPath)}</code></td></tr>` : ""}
      </tbody>
    </table>
  </div>

  <p><a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener">Open ${esc(p.name)} Product Page ↗</a></p>
</article>
`,
  });
}

// --- 5. TUTORIALS HUB + 6 HOWTO PAGES ---
const tutorials = [
  {
    slug: "quickstart",
    title: "5-Minute Quickstart Guide",
    desc: "Create your free Space, connect your first social accounts, and publish your first multi-channel post in 5 minutes.",
    steps: [
      ["Create a Free Account", `Visit <a href="${APP_URL}" target="_blank" rel="noopener">${APP_URL}</a> and sign up with zero credit card required.`],
      ["Set Up Your Space", "Name your workspace (brand, creator profile, or client) and configure your local timezone."],
      ["Connect Social Accounts", "Open <strong>Integrations → Social Accounts</strong> and connect any of the 8 supported platforms."],
      ["Compose &amp; Run Pre-Flight", "Write your master caption, attach media from Media Studio, and inspect the Native Ready checklist."],
      ["Publish or Schedule", "Click <strong>Publish Now</strong>, pick a future slot, or submit to the Kanban approval board."],
    ],
  },
  {
    slug: "connect-facebook-pages",
    title: "How to Connect Facebook Pages & Meta Business",
    desc: "Step-by-step instructions to link Facebook Pages, grant Meta Graph v22.0 publishing permissions, and avoid common Business Portfolio issues.",
    steps: [
      ["Verify Page Admin Access", "Confirm your Facebook user has publishing task access to the target Page in Meta Business Suite."],
      ["Start OAuth in SOME", "Go to <strong>Integrations → Social Accounts → Connect Facebook</strong>."],
      ["Approve Requested Pages", "Select every Page and Business Portfolio you want accessible inside SOME."],
      ["Confirm Encrypted Storage", "Tokens are encrypted at rest using AES-256 and refreshed automatically."],
    ],
  },
  {
    slug: "bulk-excel-csv-scheduling",
    title: "Bulk Schedule Social Media from Excel (.xlsx) or CSV",
    desc: "Learn how to prepare, upload, preview, and stagger-schedule dozens of posts at once using SOME's Bulk Post Studio.",
    steps: [
      ["Download the CSV Template", 'Grab <a href="../../schemas/bulk-post-template.csv">schemas/bulk-post-template.csv</a> with ready-to-edit columns.'],
      ["Fill Campaign Rows", "Enter <code>content</code>, <code>platforms</code>, <code>scheduled_at</code>, optional <code>media_url</code>, <code>first_comment</code>, and <code>utm_campaign</code>."],
      ["Upload to Bulk Post Studio", "Drag and drop your <code>.xlsx</code> or <code>.csv</code> file into Bulk Post Studio."],
      ["Review Visual Cards", "Inspect 2-column preview cards, attach Media Studio assets, and clear any pre-flight warnings."],
      ["Launch or Stagger", "Choose <strong>Publish All Now</strong>, <strong>Stagger Schedule</strong> (e.g., every 3 hours), or <strong>All Drafts</strong>."],
    ],
  },
  {
    slug: "connect-claude-chatgpt-mcp",
    title: "Connect Claude, ChatGPT, Cursor & Antigravity via MCP",
    desc: "Configure SOME's native 21-tool OAuth 2.1 Streamable HTTP MCP Server for AI agents with safe workspace guardrails.",
    steps: [
      ["Enable MCP Access", "Open <strong>Workspace Settings → AI &amp; MCP</strong> and turn on MCP Access."],
      ["Pick a Safety Mode", "Start with <code>DRAFT_AND_REVIEW</code> (default) so AI creates drafts &amp; approval links without auto-publishing."],
      ["Connect via OAuth 2.1 or Bearer Token", "Use 1-click OAuth 2.1 (<em>Sign in with SOME</em>) on Claude.ai / ChatGPT Web, or paste a Workspace API Token in Cursor / Claude Desktop / Antigravity."],
      ["Run Your First Agent Prompt", 'Try: <em>"List my connected accounts and draft a 3-post launch campaign for LinkedIn, Instagram, and Bluesky."</em>'],
    ],
    extra: `<pre><code>{
  "mcpServers": {
    "some": {
      "url": "${APP_URL}/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_WORKSPACE_API_TOKEN"
      }
    }
  }
}</code></pre>`,
  },
  {
    slug: "client-approval-magic-links",
    title: "Agency Client Approval Magic Links Workflow",
    desc: "Run frictionless content approvals using SOME's 4-stage Kanban board and HMAC-SHA256 no-login Client Approval Magic Links.",
    steps: [
      ["Draft on the Kanban Board", "Create ideas in <strong>Drafts</strong> and move them through <strong>In Review → Needs Work → Ready to Post</strong>."],
      ["Collaborate Internally", "Use threaded in-idea chat to gather copy/design feedback from team members ($0/seat)."],
      ["Generate Magic Link", "Click <strong>Generate Client Approval Link</strong> to produce an expiring HMAC-SHA256 URL (<code>/approve/[token]</code>)."],
      ["Share Without Logins", "Send the link to your client — they preview, comment, approve, or request changes with zero signup."],
    ],
  },
  {
    slug: "linkedin-pdf-carousel-guide",
    title: "LinkedIn PDF Carousel & Instagram Slide Guide",
    desc: "Specs and workflow for publishing native LinkedIn PDF Document Carousels and auto-converting PDFs into Instagram carousel images.",
    steps: [
      ["Design Portrait or Square Slides", "Use <code>1080×1350</code> (4:5 portrait) or <code>1080×1080</code> (1:1 square) for maximum mobile feed footprint."],
      ["Export as High-Quality PDF", "Keep text large and legible; avoid tiny footnotes."],
      ["Upload to Media Studio", "Upload once — LinkedIn publishes a native PDF Document Carousel while Instagram &amp; Facebook receive rendered image slides."],
      ["Preview Before Posting", `Test how slides look with the free <a href="${APP_URL}/tools/linkedin-pdf-carousel-previewer" target="_blank" rel="noopener">LinkedIn PDF Carousel Previewer ↗</a>.`],
    ],
  },
];

addPage({
  route: "tutorials/index.html",
  category: "Tutorials",
  title: "Tutorials & Step-by-Step Guides — SOME Documentation",
  description: "Follow step-by-step tutorials for quickstart, Facebook Pages, Excel/CSV bulk scheduling, Claude/ChatGPT MCP setup, client approvals, and LinkedIn PDF carousels.",
  keywords: ["SOME tutorials", "social media scheduler guide", "MCP setup tutorial", "bulk scheduling tutorial"],
  body: `
<article>
  <h1>Tutorials &amp; Step-by-Step Guides</h1>
  <p class="lead">Actionable walkthroughs for both non-technical marketers and technical AI-agent builders.</p>
  <div class="grid">
    ${tutorials.map((t) => `<a class="card" href="${t.slug}/index.html"><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p></a>`).join("\n")}
  </div>
</article>
`,
});

for (const t of tutorials) {
  addPage({
    route: `tutorials/${t.slug}/index.html`,
    category: "Tutorials",
    title: `${t.title} — SOME Documentation`,
    description: t.desc,
    keywords: [t.title, "SOME tutorial", "step-by-step guide", "social media automation"],
    schemaType: "HowTo",
    howToSteps: t.steps.map(([name, text]) => ({ name, text: text.replace(/<[^>]+>/g, "") })),
    body: `
<article>
  <div class="meta-row"><span class="pill">Step-by-Step Tutorial</span><span class="pill">HowTo</span></div>
  <h1>${esc(t.title)}</h1>
  <p class="lead">${esc(t.desc)}</p>
  <ol>
    ${t.steps.map(([name, text]) => `<li><strong>${esc(name)}:</strong> ${text}</li>`).join("\n")}
  </ol>
  ${t.extra || ""}
</article>
`,
  });
}

// --- 6. TECHNICAL HUB & 6 DEEP DIVES ---
addPage({
  route: "technical/index.html",
  category: "Technical",
  title: "Technical Documentation Hub — Architecture, API, MCP & Security",
  description: "Deep technical documentation for SOME: Next.js 16 architecture, 38 Prisma models, 249 REST/MCP API routes, 21-tool MCP server, AES-256 security, RBAC, and deployment.",
  keywords: ["SOME technical docs", "Next.js 16 SaaS architecture", "MCP server docs", "OpenAPI Swagger"],
  body: `
<article>
  <h1>Technical Documentation Hub</h1>
  <p class="lead">Architecture, REST APIs, MCP Server specifications, security controls, RBAC matrix, and production deployment.</p>
  <div class="grid">
    <a class="card" href="architecture/index.html"><h3>System Architecture</h3><p>Next.js 16, React 19, Prisma 7, 38 models, SSE event bus, AI metering &amp; S3/R2.</p></a>
    <a class="card" href="rest-api/index.html"><h3>REST API &amp; Swagger</h3><p>249 route handlers, auth guards, rate limits, health checks &amp; OpenAPI specs.</p></a>
    <a class="card" href="mcp-server/index.html"><h3>MCP Server (21 Tools)</h3><p>OAuth 2.1 + PKCE, Bearer tokens, Safety Modes, tool catalog &amp; playbooks.</p></a>
    <a class="card" href="security-privacy/index.html"><h3>Security &amp; Privacy</h3><p>AES-256 encryption, HMAC links, CSRF, reCAPTCHA, security headers &amp; audits.</p></a>
    <a class="card" href="roles-rbac-workflows/index.html"><h3>Roles, RBAC &amp; Workflows</h3><p>5 roles, 16 granular permissions, cron queues, Stripe billing &amp; AI budgets.</p></a>
    <a class="card" href="deployment-guide/index.html"><h3>Deployment &amp; Operations</h3><p>Env vars, Node 22 + Prisma 7, PM2, Vercel Cron, Nginx &amp; OAuth callbacks.</p></a>
  </div>
</article>
`,
});

addPage({
  route: "technical/architecture/index.html",
  category: "Technical",
  title: "System Architecture — SOME Technical Documentation",
  description: "Overview of SOME's multi-tenant Next.js 16 App Router architecture, 38 Prisma 7 database models, domain services, AI cost-guard, and MCP subsystem.",
  keywords: ["SOME architecture", "multi-tenant SaaS", "Prisma 7 schema", "Next.js 16"],
  body: `
<article>
  <h1>System Architecture</h1>
  <p class="lead">Multi-tenant Next.js 16 (App Router) + React 19 SaaS backed by MySQL 8.0+ / MariaDB via Prisma 7 (<code>@prisma/adapter-mariadb</code>).</p>
  <div class="stats">
    <div class="stat"><strong>150</strong><span>App Router Pages</span></div>
    <div class="stat"><strong>249</strong><span>API Route Handlers</span></div>
    <div class="stat"><strong>38</strong><span>Prisma Data Models</span></div>
    <div class="stat"><strong>21</strong><span>MCP Server Tools</span></div>
  </div>
  <h2>Data Model Domains (38 Models)</h2>
  <ul>
    <li><strong>Identity &amp; Tenancy:</strong> <code>User</code>, <code>Account</code>, <code>Session</code>, <code>Workspace</code>, <code>WorkspaceMember</code>, <code>WorkspaceInvite</code>, <code>WorkspaceApiToken</code></li>
    <li><strong>RBAC &amp; Governance:</strong> <code>Role</code>, <code>Permission</code>, <code>RolePermission</code>, <code>SystemConfig</code>, <code>ActivityLog</code>, <code>Notification</code></li>
    <li><strong>Publishing &amp; Ideation:</strong> <code>SocialAccount</code>, <code>Collection</code>, <code>Post</code>, <code>PostIdea</code>, <code>Idea</code>, <code>IdeaTeamMember</code>, <code>IdeaChatMessage</code>, <code>Tag</code></li>
    <li><strong>Analytics:</strong> <code>Analytics</code>, <code>PlatformAnalytics</code>, <code>PlatformAnalyticsHistory</code>, <code>AnalyticsSyncJob</code>, <code>PlatformAnalyticsEvent</code></li>
    <li><strong>Advertising:</strong> <code>Campaign</code>, <code>AdSet</code>, <code>Creative</code>, <code>LeadForm</code>, <code>Ad</code>, <code>Lead</code></li>
    <li><strong>Billing &amp; AI Metering:</strong> <code>SubscriptionPlan</code>, <code>WorkspaceSubscription</code>, <code>WorkspaceUsage</code>, <code>BillingInvoice</code>, <code>StripeWebhookEvent</code>, <code>AiUsageLog</code></li>
  </ul>
  <h2>Core Subsystems</h2>
  <p>Domain services handle publishing, scheduling, analytics sync, Stripe billing, and notifications. Real-time updates flow through an in-memory event bus over SSE. AI calls (OpenAI, Stability AI, Canva) are routed through cost guards and metered in <code>AiUsageLog</code>.</p>
</article>
`,
});

addPage({
  route: "technical/rest-api/index.html",
  category: "Technical",
  title: "REST API & OpenAPI / Swagger Reference — SOME",
  description: "Explore SOME's 249 REST API routes, authentication contract, rate limits, health checks, and downloadable OpenAPI 3.0.3 JSON/YAML specifications.",
  keywords: ["SOME REST API", "OpenAPI YAML", "Swagger UI", "Postman collection"],
  body: `
<article>
  <h1>REST API &amp; OpenAPI Reference</h1>
  <p class="lead">249 route handlers organized across 10 functional groups, backed by Zod validation, tenant isolation, and tiered rate limits.</p>
  <div class="meta-row">
    <a class="pill" href="${APP_URL}/swagger" target="_blank" rel="noopener">Live Swagger UI ↗</a>
    <a class="pill" href="../../schemas/openapi.yaml">openapi.yaml</a>
    <a class="pill" href="../../schemas/openapi.json">openapi.json</a>
    <a class="pill" href="${APP_URL}/api/doc/postman" target="_blank" rel="noopener">Postman Export ↗</a>
  </div>
  <h2>Route Groups</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Group</th><th>Scope</th></tr></thead>
      <tbody>
        <tr><td><code>(account)</code></td><td>Profile, password, sessions, notifications, preferences</td></tr>
        <tr><td><code>(workspace)</code></td><td>Spaces, members, invites, billing, timezone, API tokens, activity logs</td></tr>
        <tr><td><code>(publishing)</code></td><td>Posts, drafts, scheduling, bulk scheduling, collections, ideas, client approvals</td></tr>
        <tr><td><code>(media)</code></td><td>S3/R2 presigned uploads, Media Studio, PDF/image conversion, AI copy/chat</td></tr>
        <tr><td><code>(integrations)</code></td><td>Social OAuth connect/callback, webhooks, Canva</td></tr>
        <tr><td><code>(analytics)</code></td><td>Workspace &amp; platform KPIs, history, sync jobs, best posting slots</td></tr>
        <tr><td><code>(advertising)</code></td><td>Campaigns, ad sets, creatives, lead forms, ads, leads</td></tr>
        <tr><td><code>(platform)</code></td><td>Super-admin governance, plans, role permissions, system config</td></tr>
        <tr><td><code>(system)</code></td><td>Cron jobs (<code>/api/cron/*</code>), SSE streams, telemetry</td></tr>
        <tr><td><code>mcp/</code> &amp; <code>health/</code></td><td>MCP Server, OAuth 2.1, liveness &amp; readiness probes</td></tr>
      </tbody>
    </table>
  </div>
  <h2>Rate Limits</h2>
  <p><code>auth</code>: 12 req/min · <code>upload</code>: 25 req/min · <code>ai</code>: 30 req/min · <code>api</code>: 120 req/min. Health probes: <code>GET /api/health</code> and <code>GET /api/health/ready</code>.</p>
</article>
`,
});

addPage({
  route: "technical/mcp-server/index.html",
  category: "Technical",
  title: "MCP Server Reference (21 Tools & OAuth 2.1) — SOME",
  description: "Complete reference for SOME's built-in Streamable HTTP JSON-RPC 2.0 MCP Server at /api/mcp with OAuth 2.1 + PKCE, Safety Modes, and all 21 tools.",
  keywords: ["MCP server", "Model Context Protocol", "21 MCP tools", "OAuth 2.1 PKCE", "Claude MCP", "ChatGPT MCP"],
  body: `
<article>
  <h1>MCP Server Reference (21 Tools)</h1>
  <p class="lead">Endpoint: <code>${esc(mcpData.server.endpoint)}</code> · Transport: <strong>${esc(mcpData.server.transport)}</strong> · Limit: <strong>${esc(mcpData.server.rateLimit)}</strong></p>
  <div class="meta-row">
    <a class="pill" href="../../schemas/mcp-tools.json">mcp-tools.json</a>
    <a class="pill" href="../../schemas/mcp-tools.yaml">mcp-tools.yaml</a>
    <a class="pill" href="../../tutorials/connect-claude-chatgpt-mcp/index.html">Setup Tutorial</a>
  </div>
  <h2>Safety Guardrails</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Mode</th><th>Description</th><th>Recommended For</th></tr></thead>
      <tbody>
        ${mcpData.safetyModes.map((m) => `<tr><td><code>${m.mode}</code>${m.default ? " (default)" : ""}</td><td>${esc(m.description)}</td><td>${esc(m.recommendedFor)}</td></tr>`).join("\n")}
      </tbody>
    </table>
  </div>
  <h2>All 21 Tools</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Tool Name</th><th>Group</th><th>Access</th><th>Description</th></tr></thead>
      <tbody>
        ${mcpData.tools.map((t) => `<tr><td><code>${esc(t.name)}</code></td><td>${esc(t.group)}</td><td>${esc(t.access)}</td><td>${esc(t.description)}</td></tr>`).join("\n")}
      </tbody>
    </table>
  </div>
  <h2>Built-In Playbooks (4)</h2>
  <p>${mcpData.playbooks.map((p) => `<code>${esc(p)}</code>`).join(" · ")}</p>
</article>
`,
});

addPage({
  route: "technical/security-privacy/index.html",
  category: "Technical",
  title: "Security, Encryption & Privacy — SOME Documentation",
  description: "How SOME protects workspace data and social OAuth tokens with AES-256 encryption, HMAC-SHA256 signatures, row-level tenant isolation, CSRF checks, and audit logs.",
  keywords: ["AES-256 social media security", "OAuth token encryption", "multi-tenant isolation", "GDPR data deletion"],
  body: `
<article>
  <h1>Security, Encryption &amp; Privacy</h1>
  <p class="lead">Defense-in-depth security across authentication, authorization, token encryption, transport headers, and audit logging.</p>
  <ul>
    <li><strong>AES-256 Token Encryption at Rest:</strong> All social OAuth tokens are encrypted before persistence and permanently deleted upon disconnect.</li>
    <li><strong>HMAC-SHA256 Signed Links:</strong> Client Approval Magic Links (<code>/approve/[token]</code>), Magic Upload Dropzones (<code>/upload/[token]</code>), and Meta <code>appsecret_proof</code>.</li>
    <li><strong>Strict Tenant Isolation:</strong> Every workspace query filters explicitly by <code>workspaceId</code>.</li>
    <li><strong>CSRF &amp; Bot Protection:</strong> Exact-origin checks on mutations plus Google reCAPTCHA Enterprise verification.</li>
    <li><strong>HTTP Headers:</strong> HSTS, <code>X-Content-Type-Options: nosniff</code>, <code>X-Frame-Options: SAMEORIGIN</code>, <code>Referrer-Policy</code>, and <code>Permissions-Policy</code>.</li>
    <li><strong>Webhook &amp; Cron Security:</strong> Stripe raw-body signature verification + deduplication, and constant-time <code>CRON_SECRET</code> checks.</li>
  </ul>
  <p>Compliance: <a href="${APP_URL}/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> · <a href="${APP_URL}/terms-of-service" target="_blank" rel="noopener">Terms of Service</a> · <a href="${APP_URL}/data-deletion-status" target="_blank" rel="noopener">Data Deletion Status</a></p>
</article>
`,
});

addPage({
  route: "technical/roles-rbac-workflows/index.html",
  category: "Technical",
  title: "Roles, RBAC Matrix & Background Workflows — SOME",
  description: "5-tier RBAC hierarchy, 16 granular permissions, cron publishing/analytics queues, Stripe billing, and AI usage metering in SOME.",
  keywords: ["RBAC roles", "social media team permissions", "cron publishing", "Stripe billing"],
  body: `
<article>
  <h1>Roles, RBAC &amp; Background Workflows</h1>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Role</th><th>Scope</th><th>Capabilities</th></tr></thead>
      <tbody>
        <tr><td><code>SUPER_ADMIN</code></td><td>Platform-wide</td><td>Full platform governance, plans, system config, all Spaces</td></tr>
        <tr><td><code>ADMIN</code></td><td>Platform / Org</td><td>Administrative governance across assigned Spaces</td></tr>
        <tr><td><code>OWNER</code></td><td>Workspace</td><td>Full Space control, billing, members, roles, API tokens</td></tr>
        <tr><td><code>MANAGER</code></td><td>Workspace</td><td>Publishing, scheduling, approvals, analytics, connections, ads</td></tr>
        <tr><td><code>CREATOR</code></td><td>Workspace</td><td>Drafts, content ideas, media uploads, submit for approval</td></tr>
      </tbody>
    </table>
  </div>
  <h2>Automated Cron Jobs</h2>
  <ul>
    <li><code>/api/cron/publish-scheduled</code> — every 1 minute (atomic job locking)</li>
    <li><code>/api/cron/sync-analytics</code> — every 15 minutes</li>
    <li><code>/api/cron/cleanup-database</code> — daily at 00:00 UTC</li>
  </ul>
</article>
`,
});

addPage({
  route: "technical/deployment-guide/index.html",
  category: "Technical",
  title: "Deployment & Operations Guide — SOME",
  description: "Production deployment checklist for SOME: Node.js 22+, Prisma 7, environment variables, OAuth callbacks, PM2, Vercel Cron, Nginx headers, and health checks.",
  keywords: ["SOME deployment", "PM2 Next.js", "Vercel Cron", "OAuth callback URLs"],
  body: `
<article>
  <h1>Deployment &amp; Operations Guide</h1>
  <p class="lead">Production runtime requirements: <strong>Node.js 22+</strong>, <strong>Prisma 7</strong>, and <strong>MySQL 8.0+ / MariaDB</strong>.</p>
  <h2>Essential Environment Groups</h2>
  <ul>
    <li><strong>Core:</strong> <code>DATABASE_URL</code>, <code>NEXTAUTH_SECRET</code>, <code>NEXTAUTH_URL</code>, <code>CRON_SECRET</code></li>
    <li><strong>Encryption:</strong> <code>ENCRYPTION_KEY</code>, <code>CONFIG_ENCRYPTION_KEY</code> (back up securely)</li>
    <li><strong>Storage:</strong> <code>AWS_ACCESS_KEY_ID</code>, <code>AWS_SECRET_ACCESS_KEY</code>, <code>AWS_REGION</code>, <code>AWS_S3_BUCKET</code> / <code>S3_ENDPOINT</code></li>
    <li><strong>AI &amp; Billing:</strong> <code>OPENAI_API_KEY</code>, <code>STABILITY_AI_API_KEY</code>, <code>CANVA_CLIENT_ID</code>, <code>STRIPE_SECRET_KEY</code>, <code>STRIPE_WEBHOOK_SECRET</code></li>
    <li><strong>Social OAuth:</strong> <code>META_GRAPH_API_VERSION</code> (<code>v22.0</code>), Facebook, Instagram, LinkedIn, Threads, TikTok, YouTube</li>
  </ul>
  <h2>Health Probes</h2>
  <p><code>GET /api/health</code> (liveness) · <code>GET /api/health/ready</code> (database readiness).</p>
</article>
`,
});

// --- 7. PRICING ---
addPage({
  route: "pricing/index.html",
  category: "Pricing",
  title: "Pricing — Flat Space Plans with $0/Seat Unlimited Teams",
  description: "SOME pricing in USD: Free forever ($0), Premium ($19/mo or $190/yr), Pro ($49/mo or $490/yr), and custom Enterprise. Unlimited team members and social accounts on every plan.",
  keywords: ["SOME pricing", "$0 per seat social media scheduler", "unlimited team members social media", "free social media scheduler"],
  body: `
<article>
  <h1>Flat Space Pricing ($0/Seat Unlimited Teams)</h1>
  <p class="lead">Pay flat per workspace ("Space") — never pay per user seat or per social media account.</p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Plan</th><th>Monthly</th><th>Yearly (~17% off)</th><th>Spaces</th><th>Posts / mo</th><th>AI Credits / mo</th><th>Team Seats</th></tr></thead>
      <tbody>
        ${product.plans
          .map(
            (pl) =>
              `<tr><td><strong>${esc(pl.name)}</strong>${pl.badge ? ` <span class="pill">${esc(pl.badge)}</span>` : ""}</td><td>${pl.priceMonthlyUsd === null ? "Custom" : `$${pl.priceMonthlyUsd}`}</td><td>${pl.priceYearlyUsd === null ? "Custom" : `$${pl.priceYearlyUsd}`}</td><td>${esc(pl.quotas?.maxWorkspaces ?? "Custom")}</td><td>${esc(pl.quotas?.postsPerMonth ?? "Unlimited")}</td><td>${esc(pl.quotas?.aiTextCreditsPerMonth ?? "Custom")}</td><td>Unlimited ($0)</td></tr>`
          )
          .join("\n")}
      </tbody>
    </table>
  </div>
  <p><a class="btn btn-primary" href="${APP_URL}/pricing" target="_blank" rel="noopener">View Live Pricing ↗</a> <a class="btn" href="${APP_URL}/tools/savings-calculator" target="_blank" rel="noopener">ROI Savings Calculator ↗</a></p>
</article>
`,
});

// --- 8. ALTERNATIVES ---
addPage({
  route: "alternatives/index.html",
  category: "Comparisons",
  title: "SOME Alternatives Comparison — vs Hootsuite, Sprout Social, Buffer & More",
  description: "Compare SOME against Hootsuite, Sprout Social, Buffer, Later, Publer, Metricool, Loomly, and Agorapulse on pricing, seats, AI MCP server, and 8-network support.",
  keywords: ["Hootsuite alternative", "Sprout Social alternative", "Buffer alternative", "Later alternative", "Publer alternative", "Metricool alternative", "Loomly alternative", "Agorapulse alternative"],
  body: `
<article>
  <h1>Compare SOME Against Top Alternatives</h1>
  <p class="lead">See why teams switch from per-seat legacy schedulers to SOME's flat Space pricing and AI-agent MCP architecture.</p>
  <div class="grid">
    ${product.alternatives
      .map(
        (alt) =>
          `<a class="card" href="${APP_URL}/alternatives/${alt.toLowerCase().replace(/\s+/g, "-")}" target="_blank" rel="noopener"><h3>SOME vs ${esc(alt)} ↗</h3><p>Compare flat $0/seat pricing, 8 networks, MCP server &amp; agency approvals.</p></a>`
      )
      .join("\n")}
  </div>
</article>
`,
});

// --- 9. FAQ ---
addPage({
  route: "faq/index.html",
  category: "FAQ",
  title: "Complete FAQ — SOME (Social Orchestration & Marketing Engine)",
  description: "Frequently asked questions about SOME: pricing, $0/seat teams, 8 platforms, Claude/ChatGPT MCP server, Excel/CSV bulk scheduling, client approvals, and AES-256 security.",
  keywords: ["SOME FAQ", "social media scheduler FAQ", "MCP server FAQ", "flat pricing FAQ"],
  schemaType: "FAQPage",
  faqItems: faqData.mainEntity,
  body: `
<article>
  <h1>Frequently Asked Questions</h1>
  <p class="lead">Authoritative Q&amp;A covering product basics, platforms, pricing, AI &amp; MCP, agencies, and security.</p>
  ${faqData.mainEntity
    .map(
      (q, i) =>
        `<details class="faq-item"${i < 3 ? " open" : ""}><summary>${esc(q.name)}</summary><p>${esc(q.acceptedAnswer.text)}</p></details>`
    )
    .join("\n")}
</article>
`,
});

// --- 10. GLOSSARY ---
addPage({
  route: "glossary/index.html",
  category: "Reference",
  title: "Glossary A–Z — Social Media, MCP, OAuth & AI Marketing Terms",
  description: "Clear definitions for ActivityPub, AEO, AES-256, AT Protocol, Auto-UTM, Bulk Post Studio, Client Approval Magic Links, GEO, MCP, OAuth 2.1, PDF-to-Carousel, and RBAC.",
  keywords: ["social media glossary", "MCP glossary", "AEO GEO definitions"],
  body: `
<article>
  <h1>Glossary (A–Z)</h1>
  <p class="lead">Plain-English definitions of key terms used across SOME documentation.</p>
  <div class="table-wrap">
    <table>
      <thead><tr><th>Term</th><th>Definition</th></tr></thead>
      <tbody>
        <tr><td><strong>ActivityPub</strong></td><td>Open decentralized social protocol powering Mastodon and the Fediverse.</td></tr>
        <tr><td><strong>AEO</strong></td><td>Answer Engine Optimization — structuring direct Q&amp;A for featured snippets &amp; voice/AI answers.</td></tr>
        <tr><td><strong>AES-256</strong></td><td>256-bit encryption used to protect all stored social OAuth tokens at rest.</td></tr>
        <tr><td><strong>AT Protocol</strong></td><td>Open decentralized protocol powering Bluesky.</td></tr>
        <tr><td><strong>Auto-UTM</strong></td><td>Automatic appending of UTM campaign tracking parameters before publishing.</td></tr>
        <tr><td><strong>Client Approval Magic Link</strong></td><td>HMAC-SHA256 signed URL (<code>/approve/[token]</code>) for no-login client review &amp; approval.</td></tr>
        <tr><td><strong>Failed-Only Channel Retry</strong></td><td>Retrying only failed channels without duplicating already-live posts.</td></tr>
        <tr><td><strong>GEO</strong></td><td>Generative Engine Optimization — authoritative, cited content for ChatGPT, Gemini, Perplexity &amp; Claude.</td></tr>
        <tr><td><strong>MCP</strong></td><td>Model Context Protocol — open JSON-RPC 2.0 standard connecting AI agents to SOME's 21 tools.</td></tr>
        <tr><td><strong>OAuth 2.1 + PKCE</strong></td><td>Secure authorization flow enabling 1-click "Sign in with SOME" in Claude &amp; ChatGPT.</td></tr>
        <tr><td><strong>Safety Mode</strong></td><td>Workspace MCP guardrail: <code>READ_ONLY</code>, <code>DRAFT_AND_REVIEW</code>, or <code>FULL_AUTONOMOUS</code>.</td></tr>
        <tr><td><strong>Space</strong></td><td>Isolated tenant workspace for a brand, creator, or agency client.</td></tr>
      </tbody>
    </table>
  </div>
</article>
`,
});

// --- 11. ONE-PAGER ---
addPage({
  route: "one-pager/index.html",
  category: "Overview",
  title: "One-Pager Guideline — SOME Executive Summary",
  description: "Printable one-page executive guideline for SOME (Social Orchestration & Marketing Engine) by K2X Tech. Download as PDF.",
  keywords: ["SOME one pager", "executive summary PDF", "social media platform fact sheet"],
  body: `
<article>
  <div class="meta-row">
    <a class="pill" href="../pdf/SOME-One-Pager-Guideline.pdf">Download PDF ↓</a>
    <button class="pill" style="cursor:pointer" onclick="window.print()">Print One-Pager</button>
  </div>
  <h1>SOME — Executive One-Pager Guideline</h1>
  <p class="lead"><strong>Social Orchestration &amp; Marketing Engine</strong> by K2X Tech · <a href="${APP_URL}">some.k2x.tech</a> · <a href="mailto:hello@k2x.tech">hello@k2x.tech</a></p>
  <div class="callout">One AI-native workspace ("Space") unifying <strong>8 social networks</strong>, <strong>7-network Unified Inbox</strong>, <strong>Excel/CSV Bulk Post Studio</strong>, <strong>Client Approval Magic Links</strong>, and a <strong>21-tool OAuth 2.1 MCP Server</strong> — with <strong>unlimited team members at $0/seat</strong>.</div>
  <div class="grid">
    <div class="card"><h3>Publish Everywhere</h3><p>Facebook, Instagram, LinkedIn PDF Carousels, Threads, TikTok, YouTube &amp; Shorts, Bluesky &amp; Mastodon.</p></div>
    <div class="card"><h3>Scale Without Errors</h3><p>Pre-flight checks, 1-click Auto-Trim, First-Comment, Auto-UTM, Evergreen &amp; Failed-Only Retry.</p></div>
    <div class="card"><h3>Flat Space Pricing</h3><p>Free $0 · Premium $19/mo · Pro $49/mo · Enterprise Custom. Unlimited seats &amp; accounts.</p></div>
    <div class="card"><h3>Enterprise Security</h3><p>AES-256 tokens, 5-tier RBAC, tenant isolation, HMAC links, CSRF &amp; ActivityLog audits.</p></div>
  </div>
</article>
`,
});

// --- 12. DOWNLOADS CENTER ---
addPage({
  route: "downloads/index.html",
  category: "Reference",
  title: "Downloads Center — PDFs, JSON, YAML, CSV & Markdown Specs",
  description: "Download all SOME documentation assets: 5 print-ready PDFs, OpenAPI JSON/YAML, MCP 21-tool JSON/YAML, FAQ JSON, SEO keyword JSON, CSV bulk template, and Markdown guides.",
  keywords: ["SOME PDF download", "OpenAPI JSON YAML", "MCP tools JSON", "bulk post CSV template"],
  body: `
<article>
  <h1>Downloads Center</h1>
  <p class="lead">Every human-readable PDF guide and machine-readable JSON, YAML, CSV, and AI discovery file in one place.</p>
  <h2>PDF Guides (Print-Ready)</h2>
  <div class="grid">
    <a class="card" href="../pdf/SOME-One-Pager-Guideline.pdf"><h3>SOME One-Pager Guideline</h3><p>Executive summary &amp; feature sheet (PDF).</p></a>
    <a class="card" href="../pdf/SOME-Complete-User-Guide.pdf"><h3>Complete User Guide</h3><p>Non-technical overview, features &amp; tutorials (PDF).</p></a>
    <a class="card" href="../pdf/SOME-Technical-and-MCP-Guide.pdf"><h3>Technical &amp; MCP Guide</h3><p>Architecture, REST API, Security &amp; 21 MCP tools (PDF).</p></a>
    <a class="card" href="../pdf/SOME-Platform-Specs-Cheat-Sheet.pdf"><h3>Platform Specs Cheat Sheet</h3><p>All 8 networks limits &amp; media rules (PDF).</p></a>
    <a class="card" href="../pdf/SOME-FAQ-and-Pricing-Sheet.pdf"><h3>FAQ &amp; Pricing Sheet</h3><p>Complete Q&amp;A &amp; flat $0/seat pricing (PDF).</p></a>
  </div>
  <h2>JSON, YAML &amp; CSV Schemas</h2>
  <div class="table-wrap">
    <table>
      <thead><tr><th>File</th><th>Format</th><th>Purpose</th></tr></thead>
      <tbody>
        <tr><td><a href="../schemas/some-product.json"><code>some-product.json</code></a></td><td>JSON</td><td>Canonical product, plans, quotas, endpoints &amp; ownership</td></tr>
        <tr><td><a href="../schemas/some-product.yaml"><code>some-product.yaml</code></a></td><td>YAML</td><td>YAML version of product specification</td></tr>
        <tr><td><a href="../schemas/platforms.json"><code>platforms.json</code></a></td><td>JSON</td><td>All 8 platform specs, char limits &amp; capabilities</td></tr>
        <tr><td><a href="../schemas/mcp-tools.json"><code>mcp-tools.json</code></a></td><td>JSON</td><td>All 21 MCP tools, OAuth 2.1, Safety Modes &amp; playbooks</td></tr>
        <tr><td><a href="../schemas/mcp-tools.yaml"><code>mcp-tools.yaml</code></a></td><td>YAML</td><td>YAML version of MCP Server catalog</td></tr>
        <tr><td><a href="../schemas/openapi.json"><code>openapi.json</code></a></td><td>JSON</td><td>OpenAPI 3.0.3 core API specification</td></tr>
        <tr><td><a href="../schemas/openapi.yaml"><code>openapi.yaml</code></a></td><td>YAML</td><td>OpenAPI 3.0.3 YAML specification</td></tr>
        <tr><td><a href="../schemas/faq.json"><code>faq.json</code></a></td><td>JSON-LD</td><td>Schema.org <code>FAQPage</code> dataset</td></tr>
        <tr><td><a href="../schemas/seo-keywords.json"><code>seo-keywords.json</code></a></td><td>JSON</td><td>SEO / AEO / GEO keyword clusters</td></tr>
        <tr><td><a href="../schemas/docs-index.json"><code>docs-index.json</code></a></td><td>JSON</td><td>Full searchable index of all documentation pages</td></tr>
        <tr><td><a href="../schemas/bulk-post-template.csv"><code>bulk-post-template.csv</code></a></td><td>CSV</td><td>Sample Bulk Post Studio import file</td></tr>
      </tbody>
    </table>
  </div>
  <h2>SEO &amp; AI Crawler Manifests</h2>
  <p><a href="../llms.txt"><code>llms.txt</code></a> · <a href="../llms-full.txt"><code>llms-full.txt</code></a> · <a href="../sitemap.xml"><code>sitemap.xml</code></a> · <a href="../robots.txt"><code>robots.txt</code></a> · <a href="../feed.xml"><code>feed.xml</code></a></p>
</article>
`,
});

// --- RENDER ALL HTML PAGES ---
const renderLayout = (page, idx) => {
  const base = basePrefix(page.route);
  const canon = canonicalUrl(page.route);
  const prev = idx > 0 ? pages[idx - 1] : null;
  const next = idx < pages.length - 1 ? pages[idx + 1] : null;

  const jsonLdGraph = [
    orgLd,
    {
      "@type": "SoftwareApplication",
      name: "SOME — Social Orchestration & Marketing Engine",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: APP_URL,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Docs Home", item: `${SITE_URL}/` },
        ...(page.route === "index.html"
          ? []
          : [{ "@type": "ListItem", position: 2, name: page.title.split(" — ")[0], item: canon }]),
      ],
    },
  ];

  if (page.schemaType === "FAQPage" && page.faqItems) {
    jsonLdGraph.push({ "@type": "FAQPage", mainEntity: page.faqItems });
  } else if (page.schemaType === "HowTo" && page.howToSteps) {
    jsonLdGraph.push({
      "@type": "HowTo",
      name: page.title,
      description: page.description,
      step: page.howToSteps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  } else if (page.schemaType === "WebSite") {
    jsonLdGraph.push({
      "@type": "WebSite",
      name: "SOME Documentation",
      url: `${SITE_URL}/`,
      description: page.description,
    });
  } else {
    jsonLdGraph.push({
      "@type": "TechArticle",
      headline: page.title,
      description: page.description,
      dateModified: TODAY,
      author: { "@type": "Organization", name: "K2X Tech", url: "https://k2x.tech" },
      mainEntityOfPage: canon,
    });
  }

  const sidebarHtml = NAV_GROUPS.map(
    (g) => `<div class="nav-group">
      <div class="nav-title">${esc(g.title)}</div>
      ${g.items
        .map(
          (it) =>
            `<a class="nav-link${it.route === page.route ? " active" : ""}" href="${base}${it.route}">${esc(it.label)}</a>`
        )
        .join("\n      ")}
    </div>`
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}" />
  <meta name="keywords" content="${esc((page.keywords || []).join(", "))}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
  <meta name="author" content="K2X Tech" />
  <link rel="canonical" href="${esc(canon)}" />
  <link rel="manifest" href="${base}manifest.json" />
  <link rel="alternate" type="application/rss+xml" title="SOME Documentation RSS Feed" href="${base}feed.xml" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="SOME Documentation" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.description)}" />
  <meta property="og:url" content="${esc(canon)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(page.title)}" />
  <meta name="twitter:description" content="${esc(page.description)}" />
  <link rel="stylesheet" href="${base}assets/styles.css" />
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLdGraph })}</script>
</head>
<body>
  <header class="topbar">
    <div style="display:flex;align-items:center;gap:10px;">
      <button id="menu-toggle" class="menu-toggle" aria-label="Toggle Navigation">☰</button>
      <a class="brand" href="${base}index.html">
        <span class="brand-badge">SOME</span>
        <span>Docs</span>
        <span class="brand-sub">Social Orchestration &amp; Marketing Engine</span>
      </a>
    </div>
    <div class="topbar-actions">
      <div class="search-wrap">
        <span class="search-icon">⌕</span>
        <input id="docs-search" class="search-input" type="search" placeholder="Search docs, platforms, MCP, FAQ…" data-base="${base}" autocomplete="off" />
        <div id="search-results" class="search-results"></div>
      </div>
      <a class="btn btn-primary" href="${APP_URL}" target="_blank" rel="noopener">Launch SOME</a>
    </div>
  </header>

  <div class="layout">
    <aside id="sidebar" class="sidebar" aria-label="Documentation Navigation">
      ${sidebarHtml}
    </aside>
    <main class="content">
      ${page.route === "index.html" ? "" : `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${base}index.html">Docs Home</a> <span>›</span> <span>${esc(page.category)}</span> <span>›</span> <span>${esc(page.title.split(" — ")[0])}</span></nav>`}
      ${page.body}
      <nav class="pager" aria-label="Page Navigation">
        <div>${prev ? `<a href="${base}${prev.route}"><small>← Previous</small><strong>${esc(prev.title.split(" — ")[0])}</strong></a>` : ""}</div>
        <div class="next">${next ? `<a href="${base}${next.route}"><small>Next →</small><strong>${esc(next.title.split(" — ")[0])}</strong></a>` : ""}</div>
      </nav>
      <footer class="site-footer">
        <span>© 2026 <a href="https://k2x.tech" target="_blank" rel="noopener">K2X Tech</a> · SOME (Social Orchestration &amp; Marketing Engine)</span>
        <span><a href="${base}llms.txt">llms.txt</a> · <a href="${base}sitemap.xml">sitemap.xml</a> · <a href="${base}downloads/index.html">PDFs &amp; Schemas</a> · <a href="mailto:hello@k2x.tech">hello@k2x.tech</a></span>
      </footer>
    </main>
  </div>
  <script src="${base}assets/search.js" defer></script>
</body>
</html>`;
};

pages.forEach((p, idx) => writeFile(p.route, renderLayout(p, idx)));

// --- DOCS SEARCH INDEX ---
writeFile(
  "schemas/docs-index.json",
  JSON.stringify(
    {
      generatedAt: TODAY,
      siteUrl: SITE_URL,
      pageCount: pages.length,
      pages: pages.map((p) => ({
        path: p.route,
        url: canonicalUrl(p.route),
        category: p.category,
        title: p.title,
        description: p.description,
        keywords: p.keywords || [],
      })),
    },
    null,
    2
  )
);

// --- ROBOTS.TXT (SEO + AEO + GEO + AI Crawlers) ---
writeFile(
  "robots.txt",
  `User-agent: *
Allow: /

# Explicitly welcome AI & Answer Engine crawlers
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Bingbot
Allow: /
User-agent: Applebot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`
);

// --- SITEMAP.XML ---
const extraSitemapAssets = [
  "pdf/SOME-One-Pager-Guideline.pdf",
  "pdf/SOME-Complete-User-Guide.pdf",
  "pdf/SOME-Technical-and-MCP-Guide.pdf",
  "pdf/SOME-Platform-Specs-Cheat-Sheet.pdf",
  "pdf/SOME-FAQ-and-Pricing-Sheet.pdf",
  "schemas/some-product.json",
  "schemas/some-product.yaml",
  "schemas/platforms.json",
  "schemas/mcp-tools.json",
  "schemas/mcp-tools.yaml",
  "schemas/openapi.json",
  "schemas/openapi.yaml",
  "schemas/faq.json",
  "schemas/seo-keywords.json",
  "llms.txt",
  "llms-full.txt",
];

writeFile(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url><loc>${canonicalUrl(p.route)}</loc><lastmod>${TODAY}</lastmod><changefreq>${p.route === "index.html" ? "weekly" : "monthly"}</changefreq><priority>${p.route === "index.html" ? "1.0" : p.category === "Platforms" || p.category === "Tutorials" ? "0.9" : "0.8"}</priority></url>`
  )
  .join("\n")}
${extraSitemapAssets
  .map((a) => `  <url><loc>${SITE_URL}/${a}</loc><lastmod>${TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>`)
  .join("\n")}
</urlset>
`
);

// --- MANIFEST.JSON ---
writeFile(
  "manifest.json",
  JSON.stringify(
    {
      name: "SOME — Public Documentation",
      short_name: "SOME Docs",
      description: "Complete A-to-Z public documentation for SOME (Social Orchestration & Marketing Engine) by K2X Tech.",
      start_url: "./index.html",
      display: "standalone",
      background_color: "#f6f9f8",
      theme_color: "#0f766e",
    },
    null,
    2
  )
);

// --- FEED.XML (RSS 2.0) ---
writeFile(
  "feed.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>SOME Documentation — Social Orchestration &amp; Marketing Engine</title>
    <link>${SITE_URL}/</link>
    <description>Official guides, tutorials, platform specs, and MCP documentation for SOME by K2X Tech.</description>
    <language>en-us</language>
${pages
  .map(
    (p) => `    <item><title>${esc(p.title)}</title><link>${canonicalUrl(p.route)}</link><guid>${canonicalUrl(p.route)}</guid><description>${esc(p.description)}</description></item>`
  )
  .join("\n")}
  </channel>
</rss>
`
);

// --- LLMS.TXT & LLMS-FULL.TXT ---
writeFile(
  "llms.txt",
  `# SOME — Social Orchestration & Marketing Engine (Public Documentation)

> Authoritative A-to-Z documentation for **SOME** (**S**ocial **O**rchestration & **M**arketing **E**ngine) by **K2X Tech** (${APP_URL}). All-in-one AI social media management across 8 networks, 7-network Unified Inbox, Bulk Excel/CSV Studio, Client Approval Magic Links, and a native 21-tool OAuth 2.1 MCP Server — with unlimited team members at $0/seat.

## Key Documentation Pages
${pages.map((p) => `- [${p.title.split(" — ")[0]}](${canonicalUrl(p.route)}): ${p.description}`).join("\n")}

## Machine-Readable Files
- [Full Reference (llms-full.txt)](${SITE_URL}/llms-full.txt)
- [Product Spec JSON](${SITE_URL}/schemas/some-product.json)
- [MCP 21-Tool Catalog JSON](${SITE_URL}/schemas/mcp-tools.json)
- [8 Platform Specs JSON](${SITE_URL}/schemas/platforms.json)
- [FAQ JSON-LD](${SITE_URL}/schemas/faq.json)
- [OpenAPI 3.0.3 YAML](${SITE_URL}/schemas/openapi.yaml)
- [Executive One-Pager PDF](${SITE_URL}/pdf/SOME-One-Pager-Guideline.pdf)
`
);

const fullMd = [
  "# SOME — Social Orchestration & Marketing Engine (Full Documentation — llms-full.txt)",
  `> Official documentation compiled for AI search engines, RAG pipelines, and technical evaluators. Website: ${APP_URL} | Owner: K2X Tech (https://k2x.tech) | Contact: hello@k2x.tech`,
  "",
  ...fs
    .readdirSync(path.join(ROOT, "docs"))
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => fs.readFileSync(path.join(ROOT, "docs", f), "utf8")),
].join("\n\n---\n\n");
writeFile("llms-full.txt", fullMd);

console.log(`Built ${pages.length} indexable HTML pages + sitemap.xml, robots.txt, llms.txt, llms-full.txt, feed.xml, manifest.json, docs-index.json`);
