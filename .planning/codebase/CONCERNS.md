# Codebase concerns

**Analysis date:** 2026-04-12  
**Repository:** portfolio (Next.js 16, React 19)  
**Scope:** Technical debt, security, reliability, accessibility, and product gaps.

---

## Tech debt

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Duplicate `ThemeToggle` implementations (`default` vs named export) with the same `Eclipse` + `as any` workaround | `components/common/ThemeToggle.tsx`, `components/theme/ThemeToggle.tsx` | Two copies drift; `components/common/ThemeToggle.tsx` is unused by `Navbar` (which imports `components/theme/ThemeToggle.tsx`). | Delete `components/common/ThemeToggle.tsx` or re-export a single implementation from `components/theme/ThemeToggle.tsx`; replace `{...({} as any)}` with proper `@theme-toggles/react` typings or a typed wrapper. |
| `@theme-toggles/react` props forced through `{...({} as any)}` | `components/theme/ThemeToggle.tsx`, `components/common/ThemeToggle.tsx` | Hides type errors; breaks under library upgrades. | Extend component props, use module augmentation, or pin compatible types; remove `as any`. |
| `debounce` / `throttle` use `any[]` / `any` return | `lib/utils/index.ts` | Weaker guarantees at call sites. | Use generic function signatures: `T extends (...args: never[]) => unknown` or overloads matching project `strict` settings. |
| Social links defined twice: placeholder `SOCIAL_LINKS` in constants vs real URLs in contact page | `constants/index.ts`, `app/contact/page.tsx` | Drift risk; `constants` entries are misleading stubs. | Single source of truth in `constants` or `lib/data/contact.ts`; import in `app/contact/page.tsx`. |
| `lib/data/projects.ts` duplicates `Project` type and ships placeholder GitHub/demo URLs (`yourusername`, generic demos) | `lib/data/projects.ts`, `types/index.ts` | Dead/confusing data if ever wired up; not aligned with `types/index.ts` `Project`. | Use one `Project` type from `types`; replace placeholders with real repos or remove unused entries. |
| Package name remains generic | `package.json` (`"name": "my-app"`) | Confusing in monorepos, logs, and tooling. | Rename to `portfolio` or similar. |
| Unused font module | `fonts.ts` | Dead file; no imports found. | Remove or wire into `app/layout.tsx` if intended. |
| `THEME_COLORS`, `SITE_URL`, and stub `SOCIAL_LINKS` in `constants` appear unused | `constants/index.ts` | Noise and false documentation. | Use in layout/metadata (`SITE_URL` for `metadataBase`) or delete unused exports. |

---

## Known bugs

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Experience tech tags ignore `icon` on `TechItem` | `components/features/ExperienceSection.tsx` (`TechTag`), `lib/data/experience.ts` | Entries that only set `icon` (e.g. Redux, AWS, PostgreSQL) show text only—icons never render. | Render `tech.icon` when `!tech.image`, same pattern as `app/contact/page.tsx` icons. |
| `VisitorCount` treats failed GET as “loaded” with `count` still `null`, then shows `0` | `components/common/VisitorCount.tsx` | Users see “0 visitors” on error—misleading. | Track `error` state; show “—” or hide count; avoid defaulting to `0` on failure. |
| `IncrementCount` does not check `res.ok` before `res.json()` | `components/common/VisitorCount.tsx` | May parse error HTML/JSON oddly; silent failures. | Check `res.ok`; align with GET error handling. |
| Hero “Settings” control is non-functional | `components/features/HeroSection.tsx` | Decorative button with no behavior—looks broken. | Remove or implement (e.g. link to contact/preferences). |

---

## Security considerations

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| API errors return internal `details` (messages, stack-adjacent strings) to clients | `app/api/visitors/route.ts` (GET/POST branches) | Information disclosure (Redis URL hints, infra errors). | Return generic `{ error: "..." }` to clients; log full errors server-side only. |
| Visitor `POST` is unauthenticated and not rate-limited | `app/api/visitors/route.ts` | Abuse: clear cookies or parallel clients to inflate counts; DoS against Redis. | Add rate limiting (edge middleware, Vercel KV/ratelimit, or Upstash); optional `INCR` with IP-based bucket; consider CAPTCHA only if abuse observed. |
| Global counter increment is non-atomic (read → write) | `app/api/visitors/route.ts` | Race conditions can lose increments under concurrency. | Use Redis `INCR` / `INCRBY` inside a transaction or Lua script; optionally keep cookie logic separate. |
| `REDIS_URL` required at runtime; failures surface to client if `details` leaked | `app/api/visitors/route.ts` | Already mitigated if `details` removed; misconfig still breaks feature. | Health check at deploy; graceful degradation without leaking config. |
| No `middleware.ts` for security headers or auth | (none) | Relies on platform defaults only. | Add `middleware` or `next.config` headers (CSP, HSTS on prod, etc.) as needed. |

**Cookie note:** `last_visit` is `httpOnly`, `sameSite: 'lax'`, `secure` in production—reasonable. Cookie `maxAge` (30 days) vs 24h increment window is intentional (rolling visits); document if confusing.

---

## Performance bottlenecks

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| `VisitorCount` runs GET and POST on every mount (e.g. footer on all pages) | `components/common/VisitorCount.tsx`, `components/common/Footer.tsx` | Extra network and Redis traffic per navigation. | Debounce POST; or increment once per session via layout; cache GET with SWR/React Query or server component fetch. |
| `GitHubCalendar` loads contribution data client-side | `components/features/GithubContribution.tsx` | Extra client bundle and waterfall; depends on third-party/GitHub availability. | Optional: server fetch + static embed or ISR if API allows. |
| Global `*` transition in CSS | `app/globals.css` | Transitions on all elements can increase paint cost on large DOMs. | Scope transitions to `body` or specific selectors. |

---

## Fragile areas

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Singleton Redis client in module scope | `app/api/visitors/route.ts` | In serverless, connections may stale or exhaust; behavior varies by runtime. | Use connection pattern recommended for Vercel + Redis (per-invocation connect, or serverless Redis client); avoid long-lived global unless documented. |
| `lenis` pinned to `1.3.18-dev.1` (dev prerelease) | `package.json` | Unexpected breaking changes; non-semver stability. | Move to stable `lenis` release when compatible. |
| No TODO/FIXME markers in source | (none found) | Undocumented sharp edges live only in behavior. | Add targeted comments only where hacks remain (e.g. `as any`). |

---

## Scaling limits

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Single Redis key `visitor_count` | `app/api/visitors/route.ts` | One global counter—fine for portfolio; not multi-tenant. | Document; shard keys if multiple sites share Redis. |
| Visitor metric is cookie-based per browser | `app/api/visitors/route.ts` | Undercounts shared devices; overcounts cookie clears. | Accept as product definition or add server-side fingerprinting (privacy tradeoff). |

---

## Dependencies at risk

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| `lenis` dev build | `package.json` | See fragile areas. | Upgrade to stable. |
| `@theme-toggles/react` + `as any` escape hatch | `components/theme/ThemeToggle.tsx` | Upgrade may break silently. | Fix typings before bumping major. |
| `next` 16 / `react` 19 stack | `package.json` | Bleeding edge; ecosystem lag possible. | Track patch releases; run `pnpm audit` periodically. |

---

## Missing critical features

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Projects page is a placeholder | `app/projects/page.tsx` | Nav advertises Projects but content is “coming soon.” | Implement grid/detail using `lib/data/projects.ts` after sanitizing data, or remove nav link until ready. |
| Rich `projects` dataset unused | `lib/data/projects.ts` | Wasted maintenance; confuses contributors. | Wire to UI or trim to real projects only. |
| Metadata minimal vs `constants` (`SITE_DESCRIPTION`, `SITE_URL`) | `app/layout.tsx`, `constants/index.ts` | SEO/social previews under-specified. | Set `metadataBase`, `openGraph`, `description` from constants. |

---

## Test coverage gaps

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| No `*.test.*` / `*.spec.*` files | (repository root) | Regressions in API, visitor flow, and sections go undetected. | Add Vitest or Playwright: API route tests (mock Redis), smoke tests for main routes, a11y checks for `ExperienceSection` disclosure. |
| No CI script beyond `lint` | `package.json` | Build/type errors may slip. | Add `pnpm build` (and tests) to CI. |

---

## Accessibility concerns

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Experience accordion button lacks `aria-expanded` (and optional `aria-controls`) | `components/features/ExperienceSection.tsx` | Screen readers don’t hear expanded/collapsed state. | Set `aria-expanded={isOpen}`; pair panel `id` with `aria-controls`. |
| Mobile nav menu not announced as dialog / no focus trap | `components/common/Navbar.tsx` | Keyboard/AT users may lose context when menu opens. | Use `role="dialog"` or disclosure pattern with focus management; close on Escape. |
| `VisitorCount` loading state uses “...” without live region | `components/common/VisitorCount.tsx` | Minor: loading may be unclear for some AT users. | Use `aria-busy` or concise visually hidden text. |
| Footer visitor badge is decorative for some users if count wrong | `components/common/VisitorCount.tsx` | Tie to error state fix above. | Same as Known bugs row for `VisitorCount`. |

---

## Duplicate code patterns

| Issue | Files | Impact | Fix approach |
| --- | --- | --- | --- |
| Two `ThemeToggle` files (near-identical) | `components/common/ThemeToggle.tsx`, `components/theme/ThemeToggle.tsx` | Duplication. | Single module (see Tech debt). |
| Social link card pattern could be shared | `app/contact/page.tsx` vs future project links | Low priority at current size. | Extract small `SocialCard` when a third use appears. |

---

## Summary

Highest priority: **visitor API hardening** (no client `details` leakage, atomic Redis increments, rate limiting), **projects page vs `lib/data/projects.ts` alignment**, **`VisitorCount` error semantics**, and **experience `TechTag` icon rendering**. Secondary: remove dead/duplicate files, stabilize `lenis`, and add minimal tests + CI build.
