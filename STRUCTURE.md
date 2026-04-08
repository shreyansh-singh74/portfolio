# Project Structure Documentation

## Overview

This portfolio project has been restructured for better maintainability, scalability, and clarity. The new structure follows modern Next.js best practices with clear separation of concerns.

## Directory Structure

```
portfolio/
├── app/                           # Next.js App Router
│   ├── api/
│   │   └── visitors/             # API routes (visitor counter)
│   │       └── route.ts
│   ├── contact/
│   │   └── page.tsx              # Contact page with social links
│   ├── experience/
│   │   └── page.tsx              # Full experience listing
│   ├── projects/
│   │   └── page.tsx              # Projects showcase (expandable)
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
│
├── components/                    # Reusable React components
│   ├── common/                   # Layout & shared components
│   │   ├── Navbar.tsx           # Navigation bar
│   │   ├── Footer.tsx           # Footer with visitor count
│   │   ├── ThemeToggle.tsx      # Theme switcher (duplicate for common)
│   │   ├── VisitorCount.tsx     # Visitor counter component
│   │   └── index.ts             # Barrel export
│   │
│   ├── features/                # Feature/page components
│   │   ├── HeroSection.tsx      # Hero profile section
│   │   ├── ExperienceSection.tsx # Experience showcase
│   │   ├── GithubContribution.tsx # GitHub calendar
│   │   └── index.ts             # Barrel export
│   │
│   ├── theme/                   # Theme-related providers
│   │   ├── ThemeProvider.tsx    # next-themes wrapper
│   │   ├── LenisProvider.tsx    # Smooth scroll provider
│   │   ├── ThemeToggle.tsx      # Dark/light mode toggle
│   │   └── index.ts             # Barrel export
│   │
│   ├── ui/                      # Reusable UI components library
│   │   ├── Button.tsx           # Button with variants & sizes
│   │   ├── Card.tsx             # Card component & subcomponents
│   │   ├── Badge.tsx            # Badge component
│   │   ├── Container.tsx        # Layout container
│   │   └── index.ts             # Barrel export
│   │
│   └── index.ts                 # Main barrel export
│
├── lib/                         # Utilities and data
│   ├── data/                    # Static data
│   │   ├── experience.ts        # Experience data & types
│   │   └── projects.ts          # Projects data
│   │
│   ├── utils/                   # Utility functions
│   │   └── index.ts             # cn(), formatDate, debounce, etc.
│   │
│   └── index.ts                 # Barrel export
│
├── types/                       # TypeScript type definitions
│   └── index.ts                 # Central types file
│       ├── TechItem
│       ├── ExperienceItem
│       ├── Project
│       ├── ButtonProps
│       ├── CardProps
│       └── BadgeProps
│
├── constants/                   # App-wide constants
│   └── index.ts                 # Centralized constants
│       ├── NAV_LINKS
│       ├── THEME_COLORS
│       ├── HIGHLIGHTED_TECHS
│       ├── TECH_STACK
│       ├── SITE_NAME
│       └── ANIMATION_DURATION
│
├── public/                      # Static assets
│   ├── languages/              # Tech stack icons
│   ├── tools/                  # Tool icons
│   └── *.svg                   # Profile images
│
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── package.json                # Dependencies
└── README.md                   # Project documentation
```

## Component Organization

### UI Components (`components/ui/`)

Reusable, unstyled-by-default components that form the design system:
- **Button.tsx** - Primary UI button with variants (primary, secondary, ghost, outline) and sizes (sm, md, lg)
- **Card.tsx** - Container components (Card, CardHeader, CardTitle, CardContent, CardFooter)
- **Badge.tsx** - Tag/badge component with variants
- **Container.tsx** - Max-width container for content wrapping

**Usage:**
```tsx
import { Button, Card, Badge, Container } from "@/components/ui";
```

### Common Components (`components/common/`)

Layout and structural components used across pages:
- **Navbar.tsx** - Fixed navigation bar with responsive menu
- **Footer.tsx** - Page footer with visitor counter
- **VisitorCount.tsx** - Redis-backed visitor counter
- **ThemeToggle.tsx** - Theme switcher button

### Feature Components (`components/features/`)

Large, page-specific components that compose multiple smaller components:
- **HeroSection.tsx** - Profile hero with tech stack showcase
- **ExperienceSection.tsx** - Experience cards with accordion
- **GithubContribution.tsx** - GitHub contribution calendar

### Theme Components (`components/theme/`)

Providers and theme-related logic:
- **ThemeProvider.tsx** - next-themes wrapper for dark/light mode
- **LenisProvider.tsx** - Smooth scroll integration
- **ThemeToggle.tsx** - Theme toggle button

## Data & Types

### Types (`types/index.ts`)

Centralized TypeScript interfaces:
```typescript
type TechItem {
  name: string;
  icon?: React.ComponentType;
  image?: string;
}

type ExperienceItem {
  id: string;
  company: string;
  role: string;
  // ... more fields
}

type ButtonProps = React.ButtonHTMLAttributes & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}
```

### Constants (`constants/index.ts`)

App-wide configuration:
```typescript
const NAV_LINKS = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
]

const HIGHLIGHTED_TECHS = [ ... ]
const TECH_STACK = [ ... ]
const SITE_NAME = "Shreyansh Singh"
// ... more constants
```

### Data (`lib/data/`)

Static content and data:
- **experience.ts** - Experience entries with technologies and contributions
- **projects.ts** - Project definitions

### Utils (`lib/utils/`)

Helper functions:
- `cn()` - ClassNames utility (tailwind merge)
- `formatDate()` - Date formatting
- `truncate()` - String truncation
- `debounce()` - Debounce utility
- `throttle()` - Throttle utility

## Import Patterns

### Recommended Imports

```typescript
// UI Components
import { Button, Card, Badge, Container } from "@/components/ui";

// Feature Components
import { HeroSection, ExperienceSection } from "@/components/features";

// Common Components
import { Navbar, Footer } from "@/components/common";

// Data & Types
import { experiences } from "@/lib/data/experience";
import type { ExperienceItem } from "@/types";

// Constants
import { NAV_LINKS, HIGHLIGHTED_TECHS } from "@/constants";

// Utils
import { cn, formatDate } from "@/lib/utils";
```

### Barrel Exports

Each folder has an `index.ts` that re-exports its contents:

```typescript
// Instead of:
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

// You can use:
import { Button, Card } from "@/components/ui";
```

## Styling Approach

- **Tailwind CSS** for utility-first styling
- **CSS Variables** for theme colors (defined in `app/globals.css`)
- **Component Props** for variant control
- **Dark Mode** with `next-themes` provider

### CSS Variables

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

:root.dark {
  --background: #0a0a0a;
  --foreground: #ededed;
}
```

## Component Composition Example

```tsx
// app/page.tsx
import { HeroSection } from "@/components/features/HeroSection";
import { ExperienceSection } from "@/components/features/ExperienceSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ExperienceSection limit={2} showMoreButton />
    </div>
  );
}
```

## Adding New Components

### Adding a UI Component

1. Create file in `components/ui/YourComponent.tsx`
2. Export from `components/ui/index.ts`
3. Use throughout app

```typescript
// components/ui/YourComponent.tsx
export const YourComponent = React.forwardRef((props, ref) => {
  // ...
});

// components/ui/index.ts
export { YourComponent } from "./YourComponent";
```

### Adding a Feature Component

1. Create file in `components/features/YourFeature.tsx`
2. Export from `components/features/index.ts`
3. Use in page files

```typescript
// components/features/index.ts
export { YourFeature } from "./YourFeature";

// app/page.tsx
import { YourFeature } from "@/components/features";
```

## Best Practices

1. **Keep UI components pure and reusable** - No business logic
2. **Use barrel exports** - Organize imports in index.ts files
3. **Type everything** - Use TypeScript for all props
4. **Follow naming conventions**:
   - Components: PascalCase (MyComponent.tsx)
   - Utils: camelCase (myFunction.ts)
   - Constants: UPPER_SNAKE_CASE (MY_CONSTANT)
   - Types: PascalCase (MyType)
5. **Organize by feature** - Not by file type
6. **Use constants** - Centralize magic strings/numbers

## Scripts

```bash
# Development
pnpm run dev

# Build
pnpm run build

# Production
pnpm start

# Linting
pnpm run lint
```

## Future Improvements

- [ ] Add Storybook for component documentation
- [ ] Create component composition patterns
- [ ] Add more UI components (Modal, Dropdown, Input, etc.)
- [ ] Set up component testing (Vitest + React Testing Library)
- [ ] Add E2E testing (Playwright)
- [ ] Create design tokens system
