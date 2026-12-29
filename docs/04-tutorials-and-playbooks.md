# Tutorials & Step-by-Step Guides

## Guide 1: Quickstart (Launch in 5 Minutes)
1. Sign up free at [some.k2x.tech](https://some.k2x.tech) (no credit card required).
2. Create your first **Space** (e.g., your brand, personal creator profile, or agency client) and set its timezone.
3. Open **Integrations → Social Accounts** and connect any of the 8 supported platforms.
4. Click **Create Post**, write your master caption, attach media from **Media Studio**, and review the **Native Ready** pre-flight panel.
5. Choose **Publish Now**, **Schedule**, or **Save Draft / Send to Approval**.

## Guide 2: Connect Facebook Pages & Meta Business Portfolios
1. Ensure your Facebook account has Admin/Task access to the target **Facebook Page** inside Meta Business Suite.
2. In SOME, go to **Integrations → Social Accounts → Connect Facebook**.
3. Complete the Meta OAuth dialog and grant Page publishing and insights permissions.
4. Select the Facebook Pages to link to this Space.
5. Your OAuth token is immediately encrypted at rest with **AES-256** and refreshed automatically.

## Guide 3: Bulk Schedule from Excel (`.xlsx`) or CSV (`.csv`)
1. Download the sample template: [`schemas/bulk-post-template.csv`](../schemas/bulk-post-template.csv).
2. Fill in `content`, `platforms` (comma-separated), `scheduled_at` (ISO 8601 UTC), optional `media_url`, `first_comment`, and `utm_campaign`.
3. Open **Bulk Post Studio** in SOME and drag-and-drop your spreadsheet.
4. Inspect the 2-column visual preview cards, attach Media Studio assets if needed, and verify pre-flight checks.
5. Click **Publish All Now**, **Stagger Schedule** (e.g., every 3 hours), or **All Drafts**.

## Guide 4: Connect Claude, ChatGPT, Cursor, or Antigravity via MCP
1. Open **Workspace Settings → AI & MCP** and enable **MCP Access**.
2. Choose a **Safety Mode**:
   - `READ_ONLY` (reporting & analytics only)
   - `DRAFT_AND_REVIEW` *(default — safe drafts, ideas, media, approval links)*
   - `FULL_AUTONOMOUS` (includes scheduling, publishing, inbox replies)
3. **For Claude.ai Web / ChatGPT Web:** Use 1-click **OAuth 2.1 + PKCE ("Sign in with SOME")** pointing to `https://some.k2x.tech/api/mcp`.
4. **For Claude Desktop / Cursor / Antigravity:** Generate a **Workspace API Token** and configure:
   ```json
   {
     "mcpServers": {
       "some": {
         "url": "https://some.k2x.tech/api/mcp",
         "headers": {
           "Authorization": "Bearer YOUR_WORKSPACE_API_TOKEN"
         }
       }
     }
   }
   ```
5. Test with a prompt such as: *"Use SOME to list my connected accounts and draft a 3-post launch campaign for LinkedIn, Bluesky, and Instagram."*

## Guide 5: Run Agency Client Approvals with Magic Links
1. Create a content idea on the **Kanban Board** (`Drafts → In Review → Needs Work → Ready to Post`).
2. Collaborate internally using threaded in-idea chat.
3. Click **Generate Client Approval Link** to create an HMAC-SHA256 signed expiring URL (`/approve/[token]`).
4. Share the link with your client — no account or seat required.
5. Client reviews, leaves comments, and clicks **Approve** or **Request Changes**.

## Guide 6: LinkedIn PDF Carousels & Instagram Multi-Slide Conversion
1. Design slides in portrait (`1080×1350`, 4:5) or square (`1080×1080`, 1:1) and export as PDF.
2. Upload the PDF to **Media Studio**.
3. For **LinkedIn**, SOME publishes it as a native **PDF Document Carousel** with swipeable slides.
4. For **Instagram & Facebook**, SOME's **PDF-to-Carousel** engine renders individual images automatically.
5. Preview before posting with the free [LinkedIn PDF Carousel Previewer](https://some.k2x.tech/tools/linkedin-pdf-carousel-previewer).
