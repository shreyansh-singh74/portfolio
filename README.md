# Shreyansh Singh — Portfolio

A minimalist portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. Unified monochrome design, dark/light mode, Redis-backed visitor tracking, and GitHub contribution calendar.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, experience preview, featured projects, GitHub contributions |
| `/experience` | Full work history with accordion cards |
| `/projects` | All projects with browser-mockup layout |
| `/contact` | Social links (GitHub, LeetCode, LinkedIn, X) |

## Getting started

```bash
pnpm install
pnpm dev        # → http://localhost:3000
```

See `.env.example` for required environment variables.

## Tech stack

- **Next.js 16** (App Router, RSC) + **React 19** + **TypeScript 5**
- **Tailwind CSS 4** — CSS-first configuration, no tailwind.config.ts
- **next-themes** — dark/light mode (`class` strategy)
- **Lenis** — smooth scroll (gated behind `prefers-reduced-motion`)
- **Redis** — atomic visitor counter with IP rate limiting
- **Geist** (sans + mono) + **Poppins** (Devanagari nav logo)

## Project structure

```
app/                  # App Router pages, layouts, API routes, globals.css
components/
  ui/                 # Primitives: Button, Card, Badge, Container
  features/           # HeroSection, ExperienceSection, FeaturedProjects, GithubContribution
  common/             # Navbar, Footer, PageHeader, VisitorCount
  theme/              # ThemeProvider, LenisProvider, ThemeToggle
constants/            # NAV_LINKS, TECH_STACK, SOCIAL_LINKS, SITE_NAME
lib/
  data/               # Static experience & project content (TypeScript)
  utils/              # cn, formatDate, truncate, etc.
types/                # Single source of truth for all TypeScript types
```

## Design principles

- **Unified aesthetic** — one quiet monochrome system across all pages
- **Maximum restraint** — no accent color, solid borders, whitespace-led
- **Typography scale** — Geist for everything, mono for labels/counters
- **Accessible** — focus-visible rings, aria attributes, reduced-motion support

## License

MIT
