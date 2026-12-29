# MCP Server Reference (21 Tools)

Connect external AI agents (**Claude.ai Web, Claude Desktop, ChatGPT Web, Cursor, Claude Code, Google Antigravity, n8n**) directly to your SOME workspace over the built-in **Model Context Protocol (MCP)** server.

- **Endpoint:** `https://some.k2x.tech/api/mcp`
- **Transport:** Streamable HTTP (JSON-RPC 2.0)
- **Authentication:** OAuth 2.1 + PKCE (`S256`) + RFC 7591 Dynamic Client Registration, OR `Authorization: Bearer <WORKSPACE_API_TOKEN>` (also `x-api-key`)
- **Rate Limit:** 120 requests/minute per API token
- **Audit Log:** Every tool call is recorded in `ActivityLog` (`source: "mcp"`)

## OAuth 2.1 Endpoints
- Authorize: `https://some.k2x.tech/api/mcp/oauth/authorize`
- Register: `https://some.k2x.tech/api/mcp/oauth/register`
- Token: `https://some.k2x.tech/api/mcp/oauth/token`
- Revoke: `https://some.k2x.tech/api/mcp/oauth/revoke`

## Safety Guardrails
| Mode | Allowed Actions | Best For |
| :--- | :--- | :--- |
| `READ_ONLY` | Analytics, workspace overview, connected accounts, posts, ideas, inbox reads | Reporting bots & dashboards |
| `DRAFT_AND_REVIEW` *(default)* | All reads + creating drafts, ideas, media uploads, Client Approval Magic Links | Teams reviewing AI content first |
| `FULL_AUTONOMOUS` | All drafts + scheduling, publishing, inbox replies, failed-channel retries | Trusted automated workflows |

## Complete 21-Tool Catalog

### Workspace (2)
- `get_workspace_overview` — Space summary, connected networks, scheduled count, KPIs
- `list_connected_accounts` — Connected accounts and token health

### Publishing (6)
- `create_post` — Draft, schedule, or publish multi-channel post with native overrides
- `list_posts` — Filter posts by status, platform, collection, or date
- `get_post_details` — Inspect post content, media, and per-channel results/errors
- `update_or_reschedule_post` — Edit copy/media or reschedule
- `retry_failed_channels` — Retry only failed channels without duplicating live posts
- `bulk_schedule_posts` — Batch create and stagger schedule multiple posts

### Media (4)
- `request_media_upload_url` — AWS SigV4 presigned S3 PUT URL for fast zero-token upload
- `create_media_upload_link` — Signed no-login Magic Upload Dropzone link (`/upload/[token]`, up to 200 MB)
- `list_workspace_media` — Search/browse images, videos, and PDFs in Media Studio
- `upload_media` — Direct upload to workspace S3 Media Studio

### Ideas & Approval (4)
- `create_content_idea` — Add an idea to the 4-stage Kanban board
- `list_content_ideas` — List ideas by stage or tag
- `update_idea_status` — Move idea between stages
- `generate_client_approval_link` — HMAC-SHA256 signed Client Approval Magic Link (`/approve/[token]`)

### Inbox & Analytics (5)
- `list_inbox_comments` — Read Unified Inbox comments across 7 networks
- `reply_to_inbox_comment` — Send native replies via Unified Inbox
- `get_analytics_summary` — Follower growth, reach, engagement, top posts
- `get_best_posting_slots` — Optimal posting times from historical data
- `adapt_content_for_platforms` — Adapt master copy into native-ready variants for all 8 networks

Machine-readable catalogs: [`schemas/mcp-tools.json`](../schemas/mcp-tools.json) · [`schemas/mcp-tools.yaml`](../schemas/mcp-tools.yaml).
