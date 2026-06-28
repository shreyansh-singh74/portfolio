# Architecture

**Analysis date:** 2026-04-12  
**Repository:** `/home/shreyansh/coding/Dev/Projects/portfolio`  
**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Vercel-oriented deployment (`vercel.json`).

## Pattern Overview

The app follows the **Next.js App Router** pattern: file-system routing under `app/`, a single **root layout** that wraps all pages with global chrome (navigation, footer, theme, smooth scroll), and **colocated route handlers** for API endpoints. UI is composed from **layered React components** (`components/ui`, `components/common`, `components/features`, `components/theme`) with **static content** in `lib/data/*` and **shared configuration** in `constants/index.ts`. Styling is **utility-first** via Tailwind with **CSS variables** for light/dark tokens in `app/globals.css`, toggled by `next-themes` through `components/theme/ThemeProvider.tsx`.

There is **no global state library**; local state lives in client components (`useState`, `useEffect`). **Server/client split** follows Next defaults: Server Components unless `"use client"` is needed (interactivity, hooks, browser APIs).

## Layers

| Layer | Role | Typical imports from |
|-------|------|----------------------|
| **Routes** (`app/**/page.tsx`) | Compose sections; minimal logic | `@/components/*`, occasionally `@/lib` |
| **API** (`app/api/**/route.ts`) | HTTP handlers, secrets, external I/O | `next/server`, `redis`, `next/headers` |
| **Features** (`components/features/`) | Page sections (hero, experience list, GitHub calendar) | `@/components/ui`, `@/lib/data/*`, `@/types`, `@/constants` |
| **Common** (`components/common/`) | Site chrome shared across routes | `@/components/ui`, `@/components/theme`, `@/constants` |
| **UI** (`components/ui/`) | Reusable primitives (Button, Card, Container, Badge) | `@/lib/utils` (`cn`), `@/types` |
| **Theme** (`components/theme/`) | Theme context, Lenis smooth scroll, theme toggle | `next-themes`, `lenis`, `@theme-toggles/react` |
| **Data** (`lib/data/`) | Static arrays/objects for portfolio content | `@/types`, icon/image assets under `public/` |
| **Utils** (`lib/utils/index.ts`) | Pure helpers (classnames, dates, debounce) | None of app layers (stdlib only) |
| **Types** (`types/index.ts`) | Shared TypeScript shapes | React types where needed |
| **Constants** (`constants/index.ts`) | Nav links, theme palette metadata, tech lists, site strings | None of lower layers |

**Dependency direction (intended):** `app` → `components` → (`lib`, `constants`, `types`). `lib/data` should not import from `components`. `app/api` is isolated from UI.

**Note:** `lib/hooks/`, `lib/services/`, and `components/layout/` exist as **empty directories**—reserved for future hooks, server/client services, and layout wrappers.

## Data Flow

1. **Static portfolio data:** `lib/data/experience.ts` and `lib/data/projects.ts` export typed arrays. Feature components (e.g. `components/features/ExperienceSection.tsx`) import directly from `@/lib/data/experience` (or via `lib/index.ts` re-exports). Data is **bundled at build time**; there is no CMS or runtime fetch for experience/projects in the current UI.

2. **Visitor counter:** `components/common/VisitorCount.tsx` (client) calls `fetch("/api/visitors")` on mount: **GET** reads count; **POST** may increment once per cookie window. `app/api/visitors/route.ts` uses **Redis** (`REDIS_URL`) for a single key (`visitor_count`), `cookies()` for `last_visit`, and returns JSON. On failure, GET may return 500 with `count: 0`; the client logs errors and falls back to display behavior.

3. **GitHub contributions:** `components/features/GithubContribution.tsx` uses `react-github-calendar` with `useTheme()` from `next-themes` to pick color themes—**client-side fetch** to GitHub’s contribution data (library behavior), not a first-party API route.

4. **Theming:** `app/layout.tsx` wraps children with `LenisProvider` → `ThemeProvider` (`class` strategy, `defaultTheme="system"`). `components/theme/ThemeToggle.tsx` calls `setTheme`. `globals.css` maps `.dark` and `:root` to `--background` / `--foreground` consumed by Tailwind `@theme inline`.

## Key Abstractions

- **`ThemeProvider`:** Thin re-export of `next-themes` `ThemeProvider` (`components/theme/ThemeProvider.tsx`).
- **`LenisProvider`:** Instantiates Lenis with `autoRaf` for smooth scrolling (`components/theme/LenisProvider.tsx`).
- **`cn`:** Class name merging in `lib/utils/index.ts`, used across UI components.
- **`Container`:** Max-width + horizontal padding primitive with `size` variants (`components/ui/Container.tsx`).
- **Experience / project models:** `ExperienceItem`, `TechItem` in `types/index.ts`; `Project` is defined both in `types/index.ts` and again in `lib/data/projects.ts` (interface colocated with data)—worth aligning on a single source if the types diverge.
- **Barrel files:** `components/index.ts`, `components/ui/index.ts`, `components/common/index.ts`, `components/features/index.ts`, `lib/index.ts` centralize exports.

## Entry Points

| Path | Purpose |
|------|---------|
| `app/layout.tsx` | Root HTML/body, fonts (Geist, Geist Mono, Poppins), `globals.css`, shell: `LenisProvider`, `ThemeProvider`, `Navbar`, `main`, `Footer` |
| `app/page.tsx` | Home: `HeroSection`, `ExperienceSection` (limited + CTA), `GithubContribution` |
| `app/experience/page.tsx` | Full experience list via `ExperienceSection` |
| `app/projects/page.tsx` | Placeholder projects page |
| `app/contact/page.tsx` | Social links grid (local `SOCIAL_LINKS`, not `constants`) |
| `app/api/visitors/route.ts` | Visitor count GET/POST |
| `next.config.ts` | `images.remotePatterns` for `images.unsplash.com` |
| `package.json` | Scripts: `dev`, `build`, `start`, `lint` |

## Error Handling

- **API route (`app/api/visitors/route.ts`):** `try/catch` around Redis operations; JSON error payloads with optional `details`; appropriate HTTP status (500). Missing `REDIS_URL` throws when the client is first created.
- **Client (`components/common/VisitorCount.tsx`):** Non-OK responses throw in fetch handler path; errors logged to console; loading state cleared without a user-visible error banner.
- **No global error boundary files** (`error.tsx` / `global-error.tsx`) were present at analysis time—Next.js defaults apply.

## Cross-Cutting Concerns

- **Theming:** `next-themes` + `globals.css` CSS variables + Tailwind v4 `@theme inline`; `@theme-toggles/react` + Classic CSS import in `globals.css`.
- **Accessibility:** Semantic landmarks implied by `main` in layout; some interactive elements use `aria-label` (e.g. navbar menu, theme toggle).
- **Internationalization:** Single locale (`lang="en"`); Devanagari font subset on Poppins for branding text in navbar.
- **Performance:** App Router Server Components where possible; client boundaries on interactive widgets; Next `Image` for optimized images where used.
- **Configuration:** Path alias `@/*` → project root (`tsconfig.json`). Deployment hints in `vercel.json` (pnpm install/build).
- **Duplication note:** `components/common/ThemeToggle.tsx` and `components/theme/ThemeToggle.tsx` are near-duplicates; `Navbar` imports from `../theme/ThemeToggle`, while `components/common/index.ts` re-exports the theme folder’s toggle—consolidation would reduce drift risk.
