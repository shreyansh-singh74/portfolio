# Repository Structure

**Analysis date:** 2026-04-12  
**Repository root:** `/home/shreyansh/coding/Dev/Projects/portfolio`

## Directory Layout

Tree excludes `node_modules/`, `.git/`, and `.next/` as generated or external.

```
.
├── app/
│   ├── api/
│   │   └── visitors/
│   │       └── route.ts
│   ├── contact/
│   │   └── page.tsx
│   ├── experience/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── common/
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── VisitorCount.tsx
│   │   └── index.ts
│   ├── features/
│   │   ├── ExperienceSection.tsx
│   │   ├── GithubContribution.tsx
│   │   ├── HeroSection.tsx
│   │   └── index.ts
│   ├── layout/          (empty — reserved)
│   ├── theme/
│   │   ├── LenisProvider.tsx
│   │   ├── ThemeProvider.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── index.ts
│   ├── ui/
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Container.tsx
│   │   └── index.ts
│   └── index.ts
├── constants/
│   └── index.ts
├── lib/
│   ├── data/
│   │   ├── experience.ts
│   │   └── projects.ts
│   ├── hooks/           (empty — reserved)
│   ├── services/        (empty — reserved)
│   ├── utils/
│   │   └── index.ts
│   └── index.ts
├── public/
│   ├── languages/
│   ├── tools/
│   └── … (svg, jpg, favicon-adjacent assets)
├── types/
│   └── index.ts
├── .planning/
│   └── codebase/
├── eslint.config.mjs
├── fonts.ts
├── next.config.ts
├── next-env.d.ts
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── README.md
├── tsconfig.json
└── vercel.json
```

## Directory Purposes

| Path | Purpose |
|------|---------|
| `app/` | Next.js App Router: layouts, pages, global styles, route handlers |
| `app/api/` | REST-style route modules (`route.ts` per segment) |
| `components/common/` | Shared layout chrome: navbar, footer, visitor count |
| `components/features/` | Large, route-composable sections tied to portfolio content |
| `components/theme/` | Theme context, smooth scroll, theme toggle implementation |
| `components/ui/` | Small reusable UI primitives |
| `components/layout/` | Empty placeholder for future layout-only components |
| `constants/` | App-wide constants (nav, tech lists, site copy snippets) |
| `lib/data/` | Static portfolio data (experiences, projects) |
| `lib/utils/` | Pure utility functions |
| `lib/hooks/` | Empty placeholder for shared React hooks |
| `lib/services/` | Empty placeholder for API/client service modules |
| `public/` | Static files served at URL root (`/languages/...`, etc.) |
| `types/` | Shared TypeScript types |
| `.planning/codebase/` | Planning and codebase documentation (this tree) |

## Key File Locations

| Concern | File |
|---------|------|
| Root layout & metadata | `app/layout.tsx` |
| Home page composition | `app/page.tsx` |
| Global CSS & Tailwind theme tokens | `app/globals.css` |
| Visitor API | `app/api/visitors/route.ts` |
| Experience data | `lib/data/experience.ts` |
| Projects data | `lib/data/projects.ts` |
| Shared types | `types/index.ts` |
| Nav and site constants | `constants/index.ts` |
| Path alias config | `tsconfig.json` (`@/*` → `./*`) |
| Image remote allowlist | `next.config.ts` |
| Linting | `eslint.config.mjs` |

## Naming Conventions

- **Routes:** `app/<segment>/page.tsx` for pages; `app/api/<segment>/route.ts` for handlers.
- **React components:** PascalCase files (`HeroSection.tsx`); default export used for `Navbar` only, named exports elsewhere in `components/ui` and most features.
- **Barrel files:** `index.ts` per component group re-exports public API.
- **Data modules:** Lowercase descriptive names (`experience.ts`, `projects.ts`).
- **Types:** Central `types/index.ts` with exported `type` aliases; some modules define local interfaces (e.g. contact page).

## Where to Add New Code

Use this as the default decision guide:

| You are adding… | Put it in… |
|-----------------|------------|
| A new top-level page | `app/<route>/page.tsx` |
| Layout-only wrapper for a subtree | `app/<route>/layout.tsx` |
| API endpoint | `app/api/<name>/route.ts` |
| Reusable button/card/input-style primitive | `components/ui/` + export from `components/ui/index.ts` |
| Navbar, footer, or site-wide widget | `components/common/` |
| A homepage or multi-page section (hero, timeline, etc.) | `components/features/` |
| Theme-related provider or toggle | `components/theme/` |
| Static portfolio entries or similar lists | `lib/data/<name>.ts` and re-export from `lib/index.ts` if needed |
| Shared hook | `lib/hooks/` (create file, then import from `@/lib/hooks/...`) |
| API client or server-side service wrapper | `lib/services/` |
| Nav items, global constants | `constants/index.ts` |
| Shared TypeScript models | `types/index.ts` |
| Images, icons, static downloads | `public/` (reference as `/filename.ext`) |
| Env-specific behavior | `.env` (local only; not committed)—document vars in README if new |

When a page grows complex, **compose** from `components/features` rather than putting large JSX in `page.tsx`.

## Special Directories

- **`.planning/`** — Project planning outputs; safe to extend with more docs under `.planning/codebase/`.
- **`public/`** — Not imported as modules except where Next allows (e.g. SVG imports in `HeroSection.tsx` from `public`); most assets are referenced by string path.
- **Empty folders** — `components/layout/`, `lib/hooks/`, `lib/services/` exist with no files yet; use them to avoid sprouting new top-level folders ad hoc.
