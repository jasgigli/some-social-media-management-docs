# Security, Privacy & RBAC

SOME is engineered with defense-in-depth for multi-tenant agencies, teams, and automated AI agents.

## 1. Encryption & Secret Protection
- **AES-256 Token Encryption at Rest:** All social media OAuth access/refresh tokens and sensitive configs are encrypted before saving to the database and decrypted only at publish/sync time. Disconnecting an account permanently erases its stored token.
- **HMAC-SHA256 Signatures:** Used for Client Approval Magic Links (`/approve/[token]`), Magic Upload Dropzone links (`/upload/[token]`), and Meta `appsecret_proof`.
- **Stripe Webhook Verification:** Cryptographic signature verification on raw payloads with `StripeWebhookEvent` deduplication.

## 2. Multi-Tenant Isolation & RBAC
- **Row-Level Isolation:** Every workspace resource (`Post`, `SocialAccount`, `Idea`, `Campaign`, `AiUsageLog`, etc.) is strictly scoped by `workspaceId`.
- **5-Tier Role Hierarchy & 16 Granular Permissions:**
  | Role | Scope | Summary |
  | :--- | :--- | :--- |
  | `SUPER_ADMIN` | Platform-wide | Full governance, plans, system config, all Spaces |
  | `ADMIN` | Platform / Org | Administrative governance across assigned Spaces |
  | `OWNER` | Workspace | Full Space control, billing, members, roles, API tokens |
  | `MANAGER` | Workspace | Publishing, scheduling, approvals, analytics, connections, ads |
  | `CREATOR` | Workspace | Drafts, content ideas, media uploads, submit for approval |

## 3. Application & Network Security
- **Authentication:** NextAuth.js v4 (Credentials with bcrypt, Google OAuth, Microsoft Azure AD SSO), Workspace API Tokens, Mobile JWTs, and MCP OAuth 2.1 + PKCE.
- **Bot Protection:** Google reCAPTCHA Enterprise verification.
- **CSRF Protection:** Strict mutation origin validation against `X-Forwarded-Host` / `Host`.
- **HTTP Security Headers:** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, and `Permissions-Policy`.
- **Audit Trail:** Significant administrative and MCP actions are recorded in `ActivityLog`.
- **Rate Limits:** Tiered per-route limits with `X-RateLimit-Limit` and `X-RateLimit-Remaining` headers.

## 4. Legal & Compliance
- Privacy Policy: https://some.k2x.tech/privacy-policy
- Terms of Service: https://some.k2x.tech/terms-of-service
- Data Deletion Status: https://some.k2x.tech/data-deletion-status
