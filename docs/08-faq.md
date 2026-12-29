# Complete Frequently Asked Questions (FAQ)

## General
**Q: What does SOME stand for and who owns it?**
SOME stands for **Social Orchestration & Marketing Engine**. It is owned, built, and operated by **K2X Tech** (https://k2x.tech), headquartered at Office 7B, 5th Floor, Mall of KPK, University Road, Peshawar 25120, Khyber Pakhtunkhwa, Pakistan. Contact: `hello@k2x.tech`.

**Q: Who is SOME designed for?**
Solo creators, founders, social media managers, marketing teams, SMBs, digital agencies, and AI-native developer teams.

## Platforms & Features
**Q: Which social media platforms does SOME support?**
8 active platforms: Facebook Pages, Instagram Professional (Reels, Trial Reels, Stories, Carousels), LinkedIn (Profiles & Company Pages including native PDF Document Carousels), Meta Threads, TikTok (Video & 1–35 Photo Carousels), YouTube & YouTube Shorts, Bluesky (AT Protocol), and Mastodon (ActivityPub).

**Q: Which networks work in the Unified Inbox?**
7 networks: Facebook Pages, Instagram Professional, LinkedIn, Threads, YouTube, Bluesky, and Mastodon.

**Q: Does SOME support Excel/CSV bulk scheduling and evergreen reposting?**
Yes. Bulk Post Studio accepts `.xlsx` and `.csv` files with visual previews, inline Media Studio pickers, First-Comment, Auto-UTM, Publish Now, stagger scheduling, and Evergreen Auto-Reposting.

**Q: What happens if a post fails on one platform during multi-channel publish?**
SOME supports surgical **Failed-Only Channel Retry**, letting you fix and republish only the failed channel without duplicating already-live posts.

**Q: Does SOME support LinkedIn PDF carousels and Instagram image carousels?**
Yes. LinkedIn receives native PDF Document Carousels, while Instagram and Facebook automatically receive rendered multi-image carousel slides via Media Studio.

## Pricing & Teams
**Q: Is SOME free to use?**
Yes — **Free Forever ($0/month, no credit card required)** with 1 Space, all 8 networks, unlimited social accounts, unlimited team members ($0/seat), 10 scheduled posts/month, and 5 AI text credits/month.

**Q: Do you charge per user or per social account?**
No. Every plan uses **flat Space pricing** with **unlimited team members ($0/seat)** and **unlimited social account connections**.

## AI, MCP & Automation
**Q: Can I connect Claude, ChatGPT, Cursor, or Antigravity to SOME?**
Yes. Use SOME's built-in **21-tool Streamable HTTP MCP Server** (`https://some.k2x.tech/api/mcp`) with 1-click OAuth 2.1 + PKCE or Workspace API Bearer tokens.

**Q: Can I prevent AI agents from publishing directly?**
Yes. Set the workspace Safety Mode to `READ_ONLY` or `DRAFT_AND_REVIEW` (the default). Only `FULL_AUTONOMOUS` permits direct publishing.

**Q: Does SOME offer a REST API, Swagger docs, and Zapier/Make/n8n templates?**
Yes — see https://some.k2x.tech/swagger and https://some.k2x.tech/automations.

## Security & Agencies
**Q: How do Client Approval Magic Links work?**
Generate HMAC-SHA256 signed, expiring shareable review links (`/approve/[token]`) so clients can preview, comment, approve, or request changes without logging in.

**Q: How are OAuth tokens secured?**
All OAuth tokens are encrypted at rest with **AES-256** and permanently deleted upon disconnecting an account.
