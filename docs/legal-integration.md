# Legal Center — Integration Guide

The factor317 Legal Center lives under `public/legal/` as static HTML (no login required). Primary URL: **https://www.factor317.com/legal/**

## File map

| Path | URL | Purpose |
|------|-----|---------|
| `public/legal/index.html` | `/legal/` | Hub — links to all documents with last-updated dates |
| `public/legal/terms/index.html` | `/legal/terms/` | Terms of Service |
| `public/legal/privacy/index.html` | `/legal/privacy/` | Privacy Policy |
| `public/legal/legal.css` | `/legal/legal.css` | Shared styles for all legal pages |
| `public/terms.html` | `/terms.html` | Redirect → `/legal/terms/` (legacy URL) |
| `src/components/LegalFooter.tsx` | — | Reusable footer for future React/TanStack routes |

## Updating dates and versions

When you revise a document, update the **Last updated** line in that file and the matching date on the hub:

1. **Terms** — `public/legal/terms/index.html` → `<p class="updated">Last updated: …</p>`
2. **Privacy** — `public/legal/privacy/index.html` → same pattern
3. **Hub** — `public/legal/index.html` → each `.doc-meta` under the doc cards + optional “Hub last reviewed” line

Use a single calendar date (e.g. `May 21, 2026`) everywhere for a given release so the hub and documents stay aligned.

## Site-wide footer (static HTML)

Main pages should include:

```html
<footer class="site-footer">
  <div class="container">
    <span>© factor317</span>
    <span class="footer-links">
      <a href="/legal/terms/">Terms</a>
      <a href="/legal/privacy/">Privacy</a>
      <!-- optional: FAQ, Legal hub, email, etc. -->
    </span>
  </div>
</footer>
```

Already updated: `public/index.html`, `public/factor317.html`, `public/faq.html`, and all `public/legal/**` pages.

## React / TanStack routes

Import the shared footer component:

```tsx
import { LegalFooter, LEGAL_LINKS } from "@/components/LegalFooter";

// In a route layout or page:
<LegalFooter showHub showEmail />
```

Keep `LEGAL_LINKS` paths in sync with `public/legal/`.

## SEO and canonical URLs

Each legal page sets:

- `<title>` and `<meta name="description">`
- `<link rel="canonical" href="https://www.factor317.com/legal/...">`
- Open Graph `og:title`, `og:description`, `og:url`

Canonical host uses `www.factor317.com` as specified in the project brief.

## Adding a Cookie Policy later

1. Create `public/legal/cookies/index.html` (copy structure from `privacy/index.html`).
2. Link it from `public/legal/index.html` — replace the muted placeholder card with a live link.
3. Add a footer link if desired.
4. Cross-reference from the Privacy Policy § Cookies section.

## Local preview

```bash
bun run dev
```

Open:

- http://localhost:3000/legal/
- http://localhost:3000/legal/terms/
- http://localhost:3000/legal/privacy/

## Deploy

Legal pages deploy with the rest of `public/` on Cloudflare (no separate build step). After deploy, verify:

- [ ] `/legal/` loads the hub
- [ ] `/legal/terms/` and `/legal/privacy/` render with shared CSS
- [ ] `/terms.html` redirects to `/legal/terms/`
- [ ] Home and FAQ footers link to Terms and Privacy

## Contact emails referenced in documents

| Address | Use |
|---------|-----|
| `info@factor317.com` | General |
| `legal@factor317.com` | Terms questions |
| `privacy@factor317.com` | Privacy requests |

Ensure these inboxes exist or forward to your operational mailbox before publishing substantive policy changes.
