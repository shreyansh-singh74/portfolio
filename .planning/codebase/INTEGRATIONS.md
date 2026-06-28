# External integrations

**Analysis date:** 2026-04-12  
**Repository:** `/home/shreyansh/coding/Dev/Projects/portfolio`

## APIs and external services

- **GitHub (contributions)** — `react-github-calendar` in `components/features/GithubContribution.tsx` renders a calendar for username `shreyansh-singh74`. The library fetches public contribution data from GitHub’s APIs from the **client** (no custom server proxy in this repo).
- **Google Fonts** — `next/font/google` loads **Geist**, **Geist Mono**, **Poppins** (`app/layout.tsx`), and **Dancing Script** (`fonts.ts`). Fonts are served/optimized by Next.js, not hardcoded `<link>` tags in the scanned files.
- **Unsplash** — Project card images in `lib/data/projects.ts` use `https://images.unsplash.com/...` URLs; `next.config.ts` allows `images.unsplash.com` for `next/image`.
- **Social / marketing links** — Static outbound URLs in `app/contact/page.tsx` and `constants/index.ts` (e.g. GitHub, LinkedIn, LeetCode, X/Twitter). These are normal anchors, not SDK integrations.

## Data storage

- **Redis** — Single key `visitor_count` read/written in `app/api/visitors/route.ts` via `redis` package `createClient({ url: process.env.REDIS_URL })`. Connection is cached in a module-level variable after first use.
- **No application database** — Experience and project content are static TypeScript modules (`lib/data/experience.ts`, `lib/data/projects.ts`).

## Authentication and identity

- **None for end users** — Portfolio is public; no login, OAuth, or session store.
- **Cookie-based visit deduplication** — `httpOnly` cookie `last_visit` set by `POST` handler in `app/api/visitors/route.ts` to limit increments to once per 24 hours per browser (`sameSite: 'lax'`, `secure` when `NODE_ENV === 'production'`).

## Monitoring

- **No dedicated APM or error reporting** — Errors go to `console.error` in `app/api/visitors/route.ts` and client `console.error` in `components/common/VisitorCount.tsx`.
- **No analytics SDK** — Not present in dependency list or scanned source paths.

## CI/CD and deployment

- **Vercel** — `vercel.json` sets `pnpm install` and `pnpm run build`. No `.github/workflows` or other CI configs were found in the repository; deployment is assumed to be Vercel-hosted or equivalent Next-compatible host with the same install/build commands.
- **Scripts** — `package.json`: `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`).

## Environment configuration

| Variable | Where used | Notes |
|----------|------------|--------|
| `REDIS_URL` | `app/api/visitors/route.ts` | Required for Redis client; missing value throws when client is created |
| `NODE_ENV` | `app/api/visitors/route.ts` | Drives `secure` flag on `last_visit` cookie in production |

No `.env`, `.env.example`, or `.env.local` files are committed in the repo; operators must configure `REDIS_URL` in the hosting provider’s environment.

## Webhooks

- **None** — No inbound webhook routes or signature verification in `app/api/`.
