# factor317

The marketing site and web presence for **factor317** — a boutique studio building pragmatic, well-architected productivity tools for individuals.

> **Live:** [factor317.com](https://factor317.com)

---

## What is factor317?

factor317 is an umbrella project that ships small, focused applications with FAANG-grade engineering discipline. We build for the individual, at scale — solving real friction points without the startup hype cycle.

**Published apps:**
- [Momentum](https://momentum.factor317.app) — meaningful habit tracking
- [Wisdom Loop](https://wisdomloop.app) — capture, organize, and revisit ideas worth keeping
- [Subscription Scope](https://subscope.factor317.app) — subscription management

**In the pipeline:** OuttaMyMind, Pocket Ranger, The Transcript-Gatherer.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) + [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| UI Primitives | [Radix UI](https://www.radix-ui.com) (via shadcn/ui patterns) |
| Icons | [Lucide React](https://lucide.dev) |
| Forms | [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) |
| Data | [TanStack Query](https://tanstack.com/query) |
| Charts | [Recharts](https://recharts.org) |
| Build Tool | [Vite](https://vitejs.dev) |
| Deployment | [Cloudflare Workers](https://workers.cloudflare.com) via [Wrangler](https://developers.cloudflare.com/workers/wrangler) |

---

## Project Structure

```
├── public/              # Static assets
│   ├── index.html       # factor317.com landing page (static HTML, no React)
│   ├── factor317.html   # Additional static pages
│   ├── faq.html
│   ├── terms.html          # redirects to /legal/terms/
│   ├── legal/              # Legal Center (hub, terms, privacy)
│   │   ├── index.html
│   │   ├── legal.css
│   │   ├── terms/index.html
│   │   └── privacy/index.html
│   └── logo.png
├── src/
│   ├── components/      # Reusable UI components
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utilities, helpers, schema definitions
│   ├── routes/          # TanStack Router file-based routes
│   ├── router.tsx       # Router configuration
│   └── styles.css       # Global styles
├── vite.config.ts       # Vite configuration (via @lovable.dev/vite-tanstack-config)
├── wrangler.jsonc       # Cloudflare Workers deploy config
└── tsconfig.json        # TypeScript configuration
```

### Note on `public/index.html`

The root landing page at [factor317.com](https://factor317.com) is a **self-contained static HTML file** with inline CSS and SVG. It intentionally uses no JavaScript or external assets for maximum portability and performance. The TanStack app's own routes (e.g. `src/routes/index.tsx`) remain available for in-app previews and dynamic features.

### Legal Center

Public legal documents live at [factor317.com/legal](https://www.factor317.com/legal/). See [docs/legal-integration.md](docs/legal-integration.md) for how to update dates, add policies, and keep footers in sync.

---

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or Node.js 20+

### Install dependencies

```bash
bun install
```

### Run the dev server

```bash
bun run dev
```

The app will be available at `http://localhost:3000` (or the next open port).

### Build for production

```bash
bun run build
```

### Preview the production build

```bash
bun run preview
```

### Deploy to Cloudflare

```bash
bunx wrangler deploy
```

---

## Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start the Vite dev server |
| `build` | Build for production |
| `build:dev` | Build for development |
| `preview` | Preview the production build locally |
| `lint` | Run ESLint |
| `format` | Format code with Prettier |

---

## License

© factor317. All rights reserved.

Questions? Reach out at [info@factor317.com](mailto:info@factor317.com).
