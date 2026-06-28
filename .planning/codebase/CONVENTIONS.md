# Codebase conventions (quality)

**Analysis date:** 2026-04-12  
**Scope:** TypeScript / React / Next.js app at repository root.

## Naming patterns

- Use **PascalCase** for React components and their files (e.g. `HeroSection.tsx`, `Button`, `VisitorCount`).
- Use **camelCase** for functions, variables, and hooks (e.g. `getRedisClient`, `fetchCount`, `displayCount`).
- Use **UPPER_SNAKE_CASE** for module-level constants that are fixed configuration (e.g. `COUNT_KEY` in `app/api/visitors/route.ts`, `NAV_LINKS` in `constants/index.ts`).
- Use **camelCase** for exported data collections (e.g. `projects`, `experiences`, `featuredProjects` in `lib/data/`).
- Name one-off props interfaces as **`ComponentName` + `Props`** (e.g. `VisitorCountProps` in `components/common/VisitorCount.tsx`). Prefer importing shared prop types from `types/index.ts` when the type is shared across the app (as in `components/ui/Button.tsx`).
- Use descriptive **string `id` fields** on domain objects (`ExperienceItem`, project entries) for stable React `key` values.
- Align asset import names with usage when importing static assets (e.g. `Img_Shreyansh_Light` in `components/features/HeroSection.tsx`); prefer consistent casing within each file.

## Code style

- Keep **`"use client"`** as the first statement in client components that need it (see `components/ui/Button.tsx`, `components/common/Navbar.tsx`).
- Enable and maintain **TypeScript strict mode** as defined in `tsconfig.json` (`"strict": true`); do not relax strictness without a documented reason.
- Use **Tailwind CSS v4** utility classes for layout and styling; global tokens and theme wiring live in `app/globals.css` (`@theme inline`, CSS variables for light/dark).
- Prefer **`React.forwardRef`** for interactive primitives that must support ref forwarding (see `components/ui/Button.tsx`), and set **`displayName`** on the forwarded component.
- Use **`cn()`** from `lib/utils/index.ts` to merge Tailwind class strings conditionally.
- Prefer **`type` aliases** for object shapes in shared `types/index.ts`; use **`interface`** in data modules only when you intentionally extend or mirror external patterns—but **avoid duplicating** the same shape in two places (see `Project` in `lib/data/projects.ts` vs `types/index.ts`; consolidate on `types/index.ts` for the canonical `Project` type).

## Import organization

- Order imports as follows: **Next.js / framework** first, then **third-party packages**, then **`@/` alias** imports, then **relative** imports (parent `../` last among relatives). Example baseline: `app/layout.tsx`, `components/features/HeroSection.tsx`, `components/ui/Button.tsx`.
- Use the **`@/*` path alias** (`tsconfig.json` maps `@/*` to the repo root) for all internal imports from `components/`, `lib/`, `constants/`, and `types/` (e.g. `@/lib/utils`, `@/components/ui`, `@/constants`).
- Use **`import type`** for type-only imports when importing from modules that also export values (see `lib/data/experience.ts` importing `ExperienceItem` and `TechItem` from `@/types`).
- For static files under `public/`, use **string paths** in data (`constants/index.ts`) or **imports** for bundled assets as needed (`HeroSection.tsx` imports SVGs from `../../public/`).

## Error handling

- In **Route Handlers**, wrap handler bodies in **`try/catch`**, log failures, and return **`NextResponse.json`** with an appropriate **HTTP status** and a **safe client-facing `error` message**; include `details` using `error instanceof Error ? error.message : String(error)` when useful (pattern in `app/api/visitors/route.ts`).
- Throw **`Error`** with a clear message when required configuration is missing (e.g. missing `REDIS_URL` in `getRedisClient()` in `app/api/visitors/route.ts`).
- In **client fetch code**, check **`res.ok`** before treating JSON as success; **`throw new Error(...)`** with server message when available (see `components/common/VisitorCount.tsx`).
- Do not leak stack traces or secrets in JSON responses; keep **`details`** limited to non-sensitive diagnostic strings.

## Logging

- Use **`console.error`** for operational and failure paths in server and client code (see `app/api/visitors/route.ts`, `components/common/VisitorCount.tsx`, Redis client `redis.on("error", ...)`).
- Avoid **`console.log`** in production paths unless behind a debug flag; the codebase currently does not standardize structured logging—when adding observability, prefer a single approach (e.g. Next.js logging or a small logger wrapper) and use it consistently.

## Comments

- Use **short section comments** inside large JSX blocks to orient readers (e.g. `{/* ── Hero Profile Card ── */}` in `components/features/HeroSection.tsx`).
- Use **end-of-line or block comments** above utility groups in `lib/utils/index.ts` to label purpose (`// Debounce function`).
- Do **not** comment obvious code; reserve comments for **non-obvious layout sections**, **domain context**, or **API contracts**.

## Function design

- Prefer **small, focused async functions** inside modules (`getRedisClient`, inner `fetchCount` / `IncrementCount` in `VisitorCount.tsx`).
- Use **generic constraints** for reusable utilities (`debounce`, `throttle` in `lib/utils/index.ts` with `T extends (...args: any[]) => any`).
- Name **local async helpers** with verbs (`fetchCount`, `IncrementCount`); fix inconsistent casing by using **camelCase** for nested functions (`incrementCount`, not `IncrementCount`).
- Use **`useMemo`** for stable object literals passed to third-party components when they depend on theme or other inputs (`GithubContribution.tsx`).

## Module design

- **Barrel files:** Use `index.ts` to re-export public surface area:
  - `components/index.ts` re-exports feature areas.
  - `components/ui/index.ts` exports components and re-exports prop types from `@/types`.
  - `components/common/index.ts` re-exports `Navbar` as a **named** export from default (`export { default as Navbar } from "./Navbar"`).
  - `lib/index.ts` re-exports data and utils.
- **Data modules** under `lib/data/` export typed arrays; **`experience.ts`** should import domain types from **`types/index.ts`** (already done); **`projects.ts`** should align with the same pattern to avoid duplicate `Project` definitions.
- **Constants** live in `constants/index.ts` with `as const` for readonly tuples/objects where immutability matters.
- **API routes** live under `app/api/*/route.ts` and export named **`GET`**, **`POST`**, etc., following the Next.js App Router convention.

## Tooling alignment

- Run **`eslint`** via `package.json` script `"lint": "eslint"`; configuration is flat config in `eslint.config.mjs` using **`eslint-config-next`** (`core-web-vitals` + `typescript` presets). Obey rules enforced by that stack (React hooks, Next.js imports, etc.).
- There is **no Prettier config** in the repo; rely on ESLint + editor defaults until Prettier (or another formatter) is added—if added, document it here and match existing quote style (**double quotes** in TS/TSX files sampled).
