import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "pdf");
fs.mkdirSync(OUT_DIR, { recursive: true });

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
const platforms = readJson("schemas/platforms.json").platforms;
const mcp = readJson("schemas/mcp-tools.json");
const faq = readJson("schemas/faq.json").mainEntity;
const product = readJson("schemas/some-product.json");

// Escape PDF text strings (ASCII-safe Latin-1)
function sanitize(text) {
  return String(text || "")
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, "*")
    .replace(/\u2192/g, "->")
    .replace(/\u2197/g, "")
    .replace(/\u00D7/g, "x")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length <= maxChars) {
      line = (line + " " + w).trim();
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Minimal valid PDF 1.4 writer with standard Helvetica & Helvetica-Bold fonts
function createPdf({ title, subtitle, blocks }) {
  const PAGE_W = 595.28; // A4
  const PAGE_H = 841.89;
  const MARGIN_X = 48;
  const FOOTER_Y = 34;

  const pages = [];
  let cmds = [];
  let y = 0;

  const drawHeader = (isFirst) => {
    // Top Nordic Pine / Slate Teal banner
    const h = isFirst ? 92 : 42;
    cmds.push("0.059 0.463 0.431 rg"); // #0f766e
    cmds.push(`0 ${PAGE_H - h} ${PAGE_W} ${h} re f`);
    cmds.push("0.043 0.231 0.212 rg"); // #0b3b36 accent strip
    cmds.push(`0 ${PAGE_H - h - 4} ${PAGE_W} 4 re f`);

    cmds.push("1 1 1 rg");
    if (isFirst) {
      cmds.push(`BT /F2 20 Tf ${MARGIN_X} ${PAGE_H - 42} Td (${sanitize(title)}) Tj ET`);
      cmds.push(`BT /F1 10.5 Tf ${MARGIN_X} ${PAGE_H - 64} Td (${sanitize(subtitle)}) Tj ET`);
      cmds.push(`BT /F1 8.5 Tf ${MARGIN_X} ${PAGE_H - 80} Td (SOME by K2X Tech  |  https://some.k2x.tech  |  hello@k2x.tech  |  Updated: 2026-12-29) Tj ET`);
      y = PAGE_H - 122;
    } else {
      cmds.push(`BT /F2 11 Tf ${MARGIN_X} ${PAGE_H - 27} Td (${sanitize(title)}) Tj ET`);
      cmds.push(`BT /F1 8.5 Tf ${PAGE_W - 150} ${PAGE_H - 27} Td (some.k2x.tech) Tj ET`);
      y = PAGE_H - 72;
    }
    cmds.push("0.059 0.125 0.114 rg");
  };

  const newPage = (isFirst = false) => {
    if (cmds.length) pages.push(cmds.join("\n"));
    cmds = [];
    drawHeader(isFirst);
  };

  const ensureSpace = (needed) => {
    if (y - needed < FOOTER_Y + 24) {
      newPage(false);
    }
  };

  newPage(true);

  for (const b of blocks) {
    if (b.type === "h2") {
      ensureSpace(34);
      y -= 8;
      cmds.push("0.059 0.463 0.431 rg");
      cmds.push(`BT /F2 12.5 Tf ${MARGIN_X} ${y} Td (${sanitize(b.text)}) Tj ET`);
      y -= 5;
      cmds.push("0.835 0.886 0.871 RG 0.8 w");
      cmds.push(`${MARGIN_X} ${y} m ${PAGE_W - MARGIN_X} ${y} l S`);
      y -= 15;
      cmds.push("0.059 0.125 0.114 rg");
    } else if (b.type === "p") {
      const lines = wrapText(b.text, 92);
      ensureSpace(lines.length * 13.5 + 8);
      for (const ln of lines) {
        cmds.push(`BT /F1 9.8 Tf ${MARGIN_X} ${y} Td (${sanitize(ln)}) Tj ET`);
        y -= 13.5;
      }
      y -= 5;
    } else if (b.type === "bullet") {
      const lines = wrapText(b.text, 87);
      ensureSpace(lines.length * 13 + 3);
      cmds.push("0.059 0.463 0.431 rg");
      cmds.push(`BT /F2 9.8 Tf ${MARGIN_X + 4} ${y} Td (-) Tj ET`);
      cmds.push("0.059 0.125 0.114 rg");
      for (const ln of lines) {
        cmds.push(`BT /F1 9.6 Tf ${MARGIN_X + 16} ${y} Td (${sanitize(ln)}) Tj ET`);
        y -= 13;
      }
      y -= 2;
    } else if (b.type === "kv") {
      const lines = wrapText(`${b.k}: ${b.v}`, 90);
      ensureSpace(lines.length * 13 + 3);
      const firstLine = lines[0] || "";
      const rest = lines.slice(1);
      cmds.push(`BT /F2 9.5 Tf ${MARGIN_X} ${y} Td (${sanitize(firstLine)}) Tj ET`);
      y -= 13;
      for (const ln of rest) {
        cmds.push(`BT /F1 9.5 Tf ${MARGIN_X + 10} ${y} Td (${sanitize(ln)}) Tj ET`);
        y -= 13;
      }
      y -= 3;
    } else if (b.type === "callout") {
      const lines = wrapText(b.text, 86);
      const boxH = lines.length * 13 + 16;
      ensureSpace(boxH + 10);
      cmds.push("0.902 0.957 0.945 rg");
      cmds.push(`${MARGIN_X} ${y - boxH + 10} ${PAGE_W - MARGIN_X * 2} ${boxH} re f`);
      cmds.push("0.059 0.463 0.431 rg");
      cmds.push(`${MARGIN_X} ${y - boxH + 10} 3.5 ${boxH} re f`);
      cmds.push("0.043 0.231 0.212 rg");
      let cy = y - 6;
      for (const ln of lines) {
        cmds.push(`BT /F2 9.3 Tf ${MARGIN_X + 12} ${cy} Td (${sanitize(ln)}) Tj ET`);
        cy -= 13;
      }
      y -= boxH + 8;
    }
  }

  if (cmds.length) pages.push(cmds.join("\n"));

  // Append footers with total page count
  const total = pages.length;
  const finalPages = pages.map((content, idx) => {
    const footer = [
      "0.835 0.886 0.871 RG 0.5 w",
      `${MARGIN_X} ${FOOTER_Y + 12} m ${PAGE_W - MARGIN_X} ${FOOTER_Y + 12} l S`,
      "0.294 0.380 0.365 rg",
      `BT /F1 8 Tf ${MARGIN_X} ${FOOTER_Y} Td (SOME - Social Orchestration & Marketing Engine  |  K2X Tech  |  https://some.k2x.tech) Tj ET`,
      `BT /F1 8 Tf ${PAGE_W - MARGIN_X - 52} ${FOOTER_Y} Td (Page ${idx + 1} of ${total}) Tj ET`,
    ].join("\n");
    return content + "\n" + footer;
  });

  // Assemble PDF objects
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  const fontRegularId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const fontBoldId = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  const pageIds = [];
  const pagesNodePlaceholderId = addObj(""); // placeholder

  for (const stream of finalPages) {
    const contentId = addObj(
      `<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`
    );
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesNodePlaceholderId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesNodePlaceholderId - 1] =
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesNodePlaceholderId} 0 R >>`);

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj, i) => {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}

function savePdf(filename, spec) {
  const buf = createPdf(spec);
  fs.writeFileSync(path.join(OUT_DIR, filename), buf);
  console.log(`Generated pdf/${filename} (${(buf.length / 1024).toFixed(1)} KB)`);
}

// 1. One-Pager Guideline
savePdf("SOME-One-Pager-Guideline.pdf", {
  title: "SOME - Executive One-Pager Guideline",
  subtitle: "Social Orchestration & Marketing Engine by K2X Tech",
  blocks: [
    {
      type: "callout",
      text: "One AI-native workspace ('Space') unifying 8 social networks, 7-network Unified Inbox, Excel/CSV Bulk Post Studio, Client Approval Magic Links, and a 21-tool OAuth 2.1 MCP Server - with unlimited team members at $0/seat.",
    },
    { type: "h2", text: "1. What is SOME?" },
    {
      type: "p",
      text: "SOME (Social Orchestration & Marketing Engine) is an all-in-one AI social media management platform built and operated by K2X Tech (https://k2x.tech), headquartered at Office 7B, 5th Floor, Mall of KPK, University Road, Peshawar 25120, Pakistan. Contact: hello@k2x.tech.",
    },
    { type: "h2", text: "2. Core Product Pillars" },
    { type: "bullet", text: "8 Active Social Networks: Facebook Pages, Instagram (Reels, Trial Reels, Stories, Carousels), LinkedIn (Profiles, Company Pages, PDF Carousels), Threads, TikTok, YouTube & Shorts, Bluesky, and Mastodon." },
    { type: "bullet", text: "Scale Faster: Bulk Post Studio (.xlsx / .csv), Pre-Flight Diagnostics + 1-click Auto-Trim, First-Comment Scheduling, Auto-UTM tagging, Evergreen Auto-Reposting, and Failed-Only Channel Retry." },
    { type: "bullet", text: "Collaborate at $0/Seat: 5-tier RBAC, 4-stage Kanban Approvals, in-idea chat, and HMAC-SHA256 no-login Client Approval Magic Links." },
    { type: "bullet", text: "7-Network Unified Inbox: Sync comments and send native replies across Facebook, Instagram, LinkedIn, Threads, YouTube, Bluesky, and Mastodon." },
    { type: "bullet", text: "21-Tool MCP Server (/api/mcp): Connect Claude, ChatGPT, Cursor, Claude Code, Google Antigravity, and n8n with OAuth 2.1 + PKCE and Safety Guardrails." },
    { type: "h2", text: "3. Flat Space Pricing (USD - $0/Seat Unlimited Teams)" },
    { type: "bullet", text: "Free ($0 forever): 1 Space, all 8 networks, unlimited accounts & seats, 10 posts/mo, 5 AI credits/mo. No credit card required." },
    { type: "bullet", text: "Premium ($19/mo or $190/yr): Up to 3 Spaces, unlimited posts, Bulk Studio, SOME Agent, PDF-to-Carousel, Kanban, Magic Links, 150 AI credits/mo." },
    { type: "bullet", text: "Pro ($49/mo or $490/yr): Up to 10 Spaces, unlimited posts, Evergreen, 21-Tool MCP Server, REST API/Webhooks, 800 AI credits/mo." },
    { type: "bullet", text: "Enterprise (Custom): Custom Spaces & quotas, Granular RBAC, Microsoft Azure AD SSO, Dedicated Onboarding & Support." },
    { type: "h2", text: "4. Security & Official Links" },
    { type: "p", text: "AES-256 OAuth token encryption at rest, row-level tenant isolation, CSRF origin checks, reCAPTCHA Enterprise, Stripe verified billing, and ActivityLog auditing." },
    { type: "kv", k: "Web App", v: "https://some.k2x.tech" },
    { type: "kv", k: "Interactive API", v: "https://some.k2x.tech/swagger" },
    { type: "kv", k: "MCP Endpoint", v: "https://some.k2x.tech/api/mcp" },
  ],
});

// 2. Complete User Guide
savePdf("SOME-Complete-User-Guide.pdf", {
  title: "SOME - Complete User Guide",
  subtitle: "Non-Technical Overview, Features A-Z & Step-by-Step Tutorials",
  blocks: [
    { type: "h2", text: "1. Getting Started in 5 Minutes" },
    { type: "bullet", text: "Step 1: Sign up free at https://some.k2x.tech (no credit card required)." },
    { type: "bullet", text: "Step 2: Create your first Space (brand, creator profile, or client) and set your timezone." },
    { type: "bullet", text: "Step 3: Go to Integrations -> Social Accounts and connect any of the 8 supported networks." },
    { type: "bullet", text: "Step 4: Open Create Post, write your master caption, attach media, and review the Native Ready checklist." },
    { type: "bullet", text: "Step 5: Publish immediately, schedule for a future slot, or send to Kanban approvals." },
    { type: "h2", text: "2. Bulk Post Studio (.xlsx & .csv)" },
    { type: "p", text: "Prepare columns: content, platforms, scheduled_at (ISO UTC), media_url, first_comment, and utm_campaign. Drag-and-drop into Bulk Post Studio to inspect 2-column visual previews, fix pre-flight warnings, and click Publish All Now, Stagger Schedule (e.g. every 3 hours), or save as Drafts." },
    { type: "h2", text: "3. Unified Engagement Inbox (7 Networks)" },
    { type: "p", text: "Read and reply natively to comments across Facebook Pages, Instagram Professional, LinkedIn, Meta Threads, YouTube, Bluesky, and Mastodon from one split-pane inbox with per-network filters and inline reply history." },
    { type: "h2", text: "4. Media Studio & PDF-to-Carousel" },
    { type: "p", text: "Organize assets with folders, favorites, trash, and lightbox preview. Upload any PDF deck once: LinkedIn receives a native PDF Document Carousel while Instagram and Facebook automatically receive rendered multi-image carousel slides." },
    { type: "h2", text: "5. Agency Kanban & Client Approval Magic Links" },
    { type: "p", text: "Move ideas across Drafts -> In Review -> Needs Work -> Ready to Post. Generate expiring HMAC-SHA256 Client Approval Magic Links (/approve/[token]) so clients can review, comment, approve, or request changes with zero login or paid seats." },
    { type: "h2", text: "6. Free Public Tools" },
    ...product.freeTools.map((t) => ({ type: "bullet", text: `${t.name}: ${t.summary} (${t.url})` })),
  ],
});

// 3. Technical & MCP Guide
savePdf("SOME-Technical-and-MCP-Guide.pdf", {
  title: "SOME - Technical & MCP Server Guide",
  subtitle: "Architecture, REST API, Security, RBAC & 21-Tool MCP Catalog",
  blocks: [
    { type: "h2", text: "1. System Architecture" },
    { type: "p", text: "SOME is a multi-tenant Next.js 16 (App Router) + React 19 SaaS application written in strict TypeScript, backed by MySQL 8.0+ / MariaDB via Prisma ORM 7 (@prisma/adapter-mariadb). It includes 150 App Router pages, 249 API route handlers, and 38 Prisma models isolated by workspaceId." },
    { type: "h2", text: "2. Security & Encryption" },
    { type: "bullet", text: "AES-256 encryption at rest for all social OAuth access/refresh tokens; erased permanently upon disconnect." },
    { type: "bullet", text: "HMAC-SHA256 signatures for Client Approval Magic Links, Magic Upload Dropzones, and Meta appsecret_proof." },
    { type: "bullet", text: "5-tier RBAC (SUPER_ADMIN, ADMIN, OWNER, MANAGER, CREATOR) with 16 granular permissions." },
    { type: "bullet", text: "Tiered rate limits (auth 12/min, upload 25/min, ai 30/min, api 120/min), CSRF exact-origin checks, and reCAPTCHA Enterprise." },
    { type: "h2", text: "3. Built-In MCP Server (/api/mcp)" },
    { type: "kv", k: "Endpoint", v: mcp.server.endpoint },
    { type: "kv", k: "Transport", v: mcp.server.transport },
    { type: "kv", k: "Rate Limit", v: mcp.server.rateLimit },
    { type: "p", text: "Supports OAuth 2.1 + PKCE (S256) + RFC 7591 Dynamic Client Registration for Claude.ai Web & ChatGPT Web, plus Workspace API Bearer tokens for Cursor, Claude Desktop, Google Antigravity, and n8n." },
    { type: "h2", text: "4. Safety Guardrails" },
    ...mcp.safetyModes.map((m) => ({ type: "bullet", text: `${m.mode}${m.default ? " (default)" : ""}: ${m.description}` })),
    { type: "h2", text: "5. All 21 MCP Tools" },
    ...mcp.tools.map((t) => ({ type: "bullet", text: `${t.name} [${t.group}, ${t.access}]: ${t.description}` })),
  ],
});

// 4. Platform Specs Cheat Sheet
savePdf("SOME-Platform-Specs-Cheat-Sheet.pdf", {
  title: "SOME - 8-Platform Specs Cheat Sheet",
  subtitle: "Character Limits, Media Formats, APIs & Native Capabilities",
  blocks: [
    {
      type: "callout",
      text: "Quick reference for creators, social media managers, and developers publishing across all 8 active social media networks in SOME.",
    },
    ...platforms.flatMap((p) => [
      { type: "h2", text: p.name },
      { type: "kv", k: "API / Auth", v: `${p.api} | ${p.authMethod}` },
      { type: "kv", k: "Caption Limit", v: `${p.captionLimit.toLocaleString()} characters | Unified Inbox: ${p.unifiedInbox ? "Yes" : "No"} | First Comment: ${p.firstComment ? "Yes" : "No"}` },
      { type: "kv", k: "Media Formats", v: p.mediaFormats.join(", ") },
      { type: "kv", k: "Key Features", v: p.features.join(", ") },
    ]),
  ],
});

// 5. FAQ & Pricing Sheet
savePdf("SOME-FAQ-and-Pricing-Sheet.pdf", {
  title: "SOME - Complete FAQ & Pricing Sheet",
  subtitle: "Authoritative Q&A and Flat Space Pricing ($0/Seat Unlimited Teams)",
  blocks: [
    { type: "h2", text: "Flat Space Pricing (USD)" },
    ...product.plans.map((pl) => ({
      type: "bullet",
      text: `${pl.name}: ${pl.priceMonthlyUsd === null ? "Custom" : `$${pl.priceMonthlyUsd}/mo ($${pl.priceYearlyUsd}/yr)`} | Spaces: ${pl.quotas?.maxWorkspaces ?? "Custom"} | Posts: ${pl.quotas?.postsPerMonth ?? "Unlimited"} | AI Credits: ${pl.quotas?.aiTextCreditsPerMonth ?? "Custom"} | Seats: Unlimited ($0)`,
    })),
    { type: "h2", text: "Frequently Asked Questions" },
    ...faq.flatMap((q) => [
      { type: "kv", k: "Q", v: q.name },
      { type: "p", text: `A: ${q.acceptedAnswer.text}` },
    ]),
  ],
});
