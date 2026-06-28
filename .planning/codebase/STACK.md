# Technology stack

**Analysis date:** 2026-04-12  
**Repository:** `/home/shreyansh/coding/Dev/Projects/portfolio`

## Languages

- **TypeScript** — primary language for application and config (`tsconfig.json`, `**/*.ts`, `**/*.tsx`).
- **CSS** — global styles and Tailwind v4 entry in `app/globals.css`.
- **JavaScript (ESM)** — tooling configs where applicable (`postcss.config.mjs`, `eslint.config.mjs`).

## Runtime

- **Node.js** — Next.js build and dev server; pin implied by ``.nvmrc`` (**20**).
- **Browsers** — client components (`"use client"`) for theme, Lenis, visitor UI, GitHub calendar widget.

## Frameworks

- **Next.js** `16.0.10` — App Router (`app/`), React Server Components by default, API routes (`app/api/`), `next/font/google` for Geist, Geist Mono, Poppins (`app/layout.tsx`, `fonts.ts`).
- **React** `19.2.1` / **React DOM** `19.2.1` — UI layer.

## Key dependencies

Versions below are from `package.json` unless a resolved version from `pnpm-lock.yaml` is noted for caret ranges.

| Package | Version (declared) | Resolved (lock) | Role |
|--------|--------------------|-----------------|------|
| `next` | `16.0.10` | `16.0.10` | Framework, routing, images, fonts |
| `react` | `19.2.1` | `19.2.1` | UI |
| `react-dom` | `19.2.1` | `19.2.1` | DOM rendering |
| `redis` | `^5.10.0` | `5.10.0` | Server-side Redis client (`app/api/visitors/route.ts`) |
| `next-themes` | `^0.4.6` | `0.4.6` | Dark/light theme (`components/theme/ThemeProvider.tsx`) |
| `lenis` | `1.3.18-dev.1` | `1.3.18-dev.1` | Smooth scroll (`components/theme/LenisProvider.tsx`) |
| `@theme-toggles/react` | `^4.1.0` | `4.1.0` | Theme toggle UI + CSS import in `app/globals.css` |
| `lucide-react` | `^0.562.0` | `0.562.0` | Icons (e.g. `VisitorCount`, `ExperienceSection`) |
| `react-icons` | `^5.5.0` | `5.5.0` | Brand/simple icons (`app/contact/page.tsx`, `lib/data/experience.ts`, `HeroSection`) |
| `react-github-calendar` | `^5.0.4` | `5.0.4` | Contribution heatmap (depends on `react-activity-calendar` `3.1.1` per lock) |

## Dev dependencies

| Package | Declared | Resolved (lock) | Role |
|---------|----------|-----------------|------|
| `typescript` | `^5` | `5.9.3` | Type-checking |
| `tailwindcss` | `^4` | `4.1.18` | Utility CSS |
| `@tailwindcss/postcss` | `^4` | `4.1.18` | PostCSS plugin for Tailwind v4 |
| `postcss` | `^8.5.6` | `8.5.6` | CSS pipeline |
| `autoprefixer` | `^10.4.23` | `10.4.23` | Vendor prefixes |
| `eslint` | `^9` | `9.39.2` | Linting |
| `eslint-config-next` | `16.0.10` | `16.0.10` | Next + TypeScript + Core Web Vitals presets |
| `@types/node` | `^20` | `20.19.27` | Node typings |
| `@types/react` | `^19` | `19.2.7` | React typings |
| `@types/react-dom` | `^19` | `19.2.3` | React DOM typings |

**Package manager:** `pnpm` (evidenced by `pnpm-lock.yaml` and `vercel.json` install command).

## Configuration

| File | Purpose |
|------|---------|
| `package.json` | Scripts (`dev`, `build`, `start`, `lint`), dependencies |
| `pnpm-lock.yaml` | Locked dependency graph (lockfileVersion `9.0`) |
| `tsconfig.json` | `strict`, `moduleResolution: "bundler"`, path alias `@/*` → repo root, Next plugin |
| `next.config.ts` | `images.remotePatterns` for `images.unsplash.com` |
| `postcss.config.mjs` | `@tailwindcss/postcss` plugin |
| `eslint.config.mjs` | Flat config: `eslint-config-next` vitals + TypeScript, ignores `.next/`, etc. |
| `vercel.json` | `buildCommand`: `pnpm run build`, `installCommand`: `pnpm install` |
| `.nvmrc` | Node **20** |

No `next.config` experimental flags or custom webpack surfaced in the repo root config.

## Platform requirements

- **Node:** **20** per ``.nvmrc`` (align local/Vercel with this for consistency).
- **pnpm:** Used for install/build on Vercel per `vercel.json`.
- **Redis:** Required at runtime for visitor API when `REDIS_URL` is set (see `INTEGRATIONS.md`); app degrades with errors logged if Redis is unavailable.
- **Network:** Browser clients load GitHub contribution data via `react-github-calendar`; images may load from `images.unsplash.com` per `next.config.ts` and `lib/data/projects.ts`.
