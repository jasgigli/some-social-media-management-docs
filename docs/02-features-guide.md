# Features Guide (A–Z)

A complete overview of every capability built into **SOME (Social Orchestration & Marketing Engine)**.

## 1. Master-to-Platform Composer & Native-Ready Optimizer
- Write once in the TipTap rich-text editor with emoji support and customize per network.
- Automatic native optimization shapes hooks/paragraphs, fits character limits, moves overflow hashtags into first comments (Facebook, Instagram, LinkedIn), lifts caption links into first comments where clickable links perform better, fills empty alt-text/titles/YouTube tags from existing copy, and slices media to native platform limits.
- Applies public reach defaults automatically (e.g., TikTok `PUBLIC_TO_EVERYONE` post-audit, Instagram share-to-feed, LinkedIn public visibility).

## 2. Pre-Flight Diagnostics & Failed-Only Channel Retry
- Shared validator checks required media (Instagram, TikTok, YouTube), character limits, mixed-media rules, and connected accounts before publish.
- Includes **1-click Auto-Trim** to fit strict networks like Bluesky (300 chars) and Threads/Mastodon (500 chars).
- **Failed-Only Channel Retry:** If one network fails during multi-channel publish, edit and republish only that failed channel without duplicating already-live posts.

## 3. Dedicated Bulk Post Studio (`.xlsx` & `.csv`)
- Drag-and-drop Excel or CSV upload with downloadable template and sample rows (`schemas/bulk-post-template.csv`).
- 2-column visual social post preview cards with platform toggles, inline Media Studio/URL/local file pickers, First Comment, and UTM Campaign fields.
- Bulk actions: **Publish All Now**, **Stagger Schedule** (e.g., every 3 hours), or **Save All as Drafts**.

## 4. Evergreen Auto-Reposting, First-Comment & Auto-UTM
- **First-Comment Scheduling:** Automatically posts links/hashtags in the native first comment for Facebook Pages, Instagram Professional, and LinkedIn.
- **Auto-UTM Tagging:** Appends `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` parameters automatically before publishing.
- **Evergreen Auto-Reposting:** Recycles top-performing content on a recurring schedule.

## 5. 7-Network Unified Engagement Inbox
- Split-pane Inbox syncing comments and sending native replies across **Facebook Pages, Instagram Professional, LinkedIn, Meta Threads, YouTube, Bluesky, and Mastodon**.
- Includes per-network filter pills, brand icons, live counts, and inline sent-reply history.

## 6. Media Studio Asset Library & PDF-to-Carousel
- S3/R2-backed workspace asset library with Masonry Grid & List views, custom **Folders**, **Favorites**, soft **Trash**, storage breakdown (`images`, `videos`, `pdfs`), lightbox preview, and 1-click **Copy URL** / **Copy AI Prompt**.
- **PDF-to-Carousel:** Preserves native PDF document carousels for LinkedIn while rendering multi-image carousel slides for Instagram and Facebook.
- Built-in aspect-ratio image cropper and Canva design workflow.

## 7. Kanban Content Approvals & Client Approval Magic Links
- 4-stage Kanban board: **Drafts → In Review → Needs Work → Ready to Post**, plus a soft-delete **Discard Queue**.
- Threaded in-idea team chat and approval requests.
- **No-Login Client Approval Magic Links (`/approve/[token]`):** HMAC-SHA256 signed, expiring links so external clients can preview, comment, approve, or request changes without signing up.

## 8. SOME Agent & AI Vision
- In-app AI copilot powered by SOME's 21-tool MCP engine with a collapsible thinking stream.
- 4 one-click playbooks: `plan-weekly-campaign`, `repurpose-content-to-8-networks`, `recover-failed-posts`, and `triage-unified-inbox`.
- 7 structured post template categories and AI Vision automatic accessibility alt-text generation.

## 9. Cross-Platform Analytics & Meta Ads Sync
- Unified dashboards with KPI tiles, multi-network Follower Growth, Daily Reach, Interactions Breakdown, Likes vs. Comments, Posting Heatmap, Volume by Platform, and single-post metrics.
- Meta Ads & Leads dashboard inside the same workspace.

## 10. Visual Content Calendar & Collections
- Monthly and weekly editorial calendar with workspace timezone configuration, campaign collections, and tags.
