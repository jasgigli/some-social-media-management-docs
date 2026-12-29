# Contributing to SOME Documentation

Thank you for helping improve the official public documentation for **SOME (Social Orchestration & Marketing Engine)** by **K2X Tech**.

## How to Contribute

1. Fork this repository and create a descriptive branch (`docs/update-mcp-guide`).
2. Keep facts grounded in the live product at [some.k2x.tech](https://some.k2x.tech).
3. Update the source data/Markdown files (`docs/`, `schemas/`, or `scripts/data/`).
4. Regenerate the static SEO site and PDFs (zero npm dependencies required, Node.js 18+):
   ```bash
   node scripts/generate-pdfs.mjs
   node scripts/build-site.mjs
   ```
5. Open a pull request summarizing what changed and why.

## Editorial Standards

- Use clear, accessible language for non-technical guides and exact technical terms for API/MCP docs.
- Maintain factual accuracy for pricing, platform limits, OAuth callbacks, and security guarantees.
- Never commit secrets, tokens, `.env` files, or private customer data.
- Preserve semantic HTML, canonical URLs, and JSON-LD structured data on all public pages.

## Contact

- Product: https://some.k2x.tech
- Company: https://k2x.tech
- Email: hello@k2x.tech
