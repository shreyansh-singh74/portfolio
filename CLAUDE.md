# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm** (enforced by `vercel.json`), Node **20** (`.nvmrc`).

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # also the only type-check gate
pnpm start        # serve production build
pnpm lint         # eslint (flat config, eslint-config-next)
```

**There is no test framework** — no `test` script, no Vitest/Jest, no test files. The only verification gates are `pnpm lint` and `pnpm build`. Don't claim tests pass; for a type-check without a full build use `npx tsc --noEmit`.

`REDIS_URL` is required by the visitor-counter route (see `.env.example`). Without it, `/api/visitors` returns `{ count: 0 }` rather than crashing the page.

## Stale documentation — do not trust

`STRUCTURE.md`, `README.md`, and `.planning/codebase/*.md` (dated 2026-04-12) have drifted from the code. Verify against source before relying on them. Known-wrong claims:

- A `tailwind.config.ts` — **does not exist**; Tailwind v4 is configured CSS-first in `app/globals.css`.
- `Card`, `Badge`, and `components/common/ThemeToggle.tsx` components — **deleted**. `components/ui/` holds only `Button`, `Container`, `animated-theme-toggler`.
- Utils `formatDate`, `truncate`, `debounce`, `throttle` — **do not exist**. `lib/utils/index.ts` exports only `cn`.
- `cn()` uses "tailwind merge" — **it does not**. It is `classes.filter(Boolean).join(" ")`, so conflicting utilities are *not* deduped and later classes do not override earlier ones. Use conditionals, not class-order overrides.
- README says the type stack is Geist sans — the app actually loads **Fraunces + Lora + Inter** (+ Geist Mono, Poppins).

Root `fonts.ts` (exporting `editorial`) is **dead code, imported nowhere**. Fonts are loaded in `app/layout.tsx`; edit there.

## Architecture

Next.js 16 App Router + React 19, TypeScript strict, Tailwind v4. No state library — local `useState`/`useEffect` only. Pages are Server Components; `"use client"` is confined to the providers, the theme toggler, and the interactive/fetching feature sections.

`app/layout.tsx` nests `LenisProvider > ThemeProvider > Navbar / main / Footer`, and is where site metadata and all five `next/font` families are declared.

### Styling: one CSS file owns the design system

`app/globals.css` is the single point of theme control. Adding a color or font is a **three-place edit** in that file: define the var in `:root`, mirror it in `:root.dark`, then expose it to Tailwind under `@theme inline` (`--color-*` / `--font-*`). That mapping is what makes `bg-background`, `text-muted`, `text-accent-primary`, `bg-tag`, `border-border` resolve at all.

Dark mode requires two things to agree: the `@custom-variant dark (&:where(.dark, .dark *))` declaration in `globals.css` and `attribute="class"` on `ThemeProvider`.

**Typography is semantic and element-driven — read this before styling text.** `body` defaults to **Lora serif**; `h1`–`h3` are **Fraunces**; and `a, button, small, .font-ui` are **Inter**. So arbitrary text (`p`, `div`, `span`) renders as *serif* by default, and `.font-ui` is the established idiom for opting a non-interactive element into the Inter UI face. Fluid sizing is done with inline `clamp()` utilities in components, not global scale classes. Poppins exists solely for the Devanagari nav logo.

### CSP is a hard constraint on external resources

`next.config.ts` sets a strict `Content-Security-Policy`. Any new external host must be allowlisted there or it works in dev and **breaks only in production**:

- External images → `img-src` **and** `images.remotePatterns` (two separate edits). Project images are currently `images.unsplash.com` URLs.
- External API calls → `connect-src` (currently allows only the GitHub contributions API).
- Fonts → `font-src` (`fonts.gstatic.com`).

### Visitor counter: three independent dedup layers

Understanding a count that "doesn't increment" means reading both sides:

1. `components/common/VisitorCount.tsx` — always `GET`s, but only `POST`s when `sessionStorage["visitor_counted"]` is unset (once per tab session; the Footer mounts on every page).
2. `app/api/visitors/route.ts` — httpOnly `last_visit` cookie suppresses increments within 24h, returning `incremented: false`.
3. Same route — in-memory per-IP rate limit (10/min) that resets on serverless cold start.

Redis is a module-level singleton client; the count is an atomic `INCR` on key `visitor_count`. Every failure path deliberately returns `{ count: 0 }` and logs server-side rather than leaking internals.

### GitHub contribution calendar

`components/features/GithubContribution.tsx` fetches an **unauthenticated third-party API** (`github-contributions-api.jogruber.de`) with a hardcoded username, retries twice at 2s, and then **renders `null`** — hiding the section entirely is intentional, not a bug. Its two palettes are hardcoded hex arrays that duplicate the `globals.css` accent tokens, so a theme color change must be applied in both places.

### Theme toggle is a two-component split with CSS coupling

`Navbar` → `components/theme/ThemeToggle.tsx` (owns `next-themes` state) → `components/ui/animated-theme-toggler.tsx` (presentational; drives the View Transitions API). The toggler writes `data-magicui-theme-vt` and `--magicui-theme-toggle-vt-duration` onto `<html>`, which the `::view-transition-group(root)` rule in `globals.css` reads. Changing either side requires the other.

### Data and types

`types/index.ts` is the single source of truth for domain and prop types. `lib/data/{experience,projects}.ts` export typed arrays (`experiences`, `projects`, plus `featuredProjects` derived via `.filter(p => p.featured)` — that derived export is what the home page renders). `constants/index.ts` holds `NAV_LINKS`, `TECH_STACK`, `SOCIAL_LINKS`, `SITE_NAME`.

Content edits are pure data edits in these files — no CMS.

## Conventions

- Import via the `@/*` alias (mapped to repo root) and prefer barrels: `@/components/ui`, `@/components/features`, `@/lib`, `@/constants`, `@/types`. Each folder's `index.ts` must be updated when adding a component. `Navbar` is a default export re-exported as named (`export { default as Navbar }`).
- `import type` for type-only imports; `type` aliases over `interface` for shared shapes in `types/index.ts` (local `*Props` interfaces in component files are the existing exception).
- Tech/social entries support **either** `icon` (a `react-icons` component) **or** `image` (a path under `public/`) — both are optional on `TechItem`, and `{ name: "SQL" }` with neither is valid.
- Accessibility is already wired: a global `:focus-visible` outline using `--accent-primary`, `aria-hidden` on decorative glyphs, and `LenisProvider` skipping smooth scroll entirely under `prefers-reduced-motion`. Preserve these when editing.
- Double quotes in TS/TSX; no Prettier config in the repo.
