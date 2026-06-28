# Testing conventions (quality)

**Analysis date:** 2026-04-12

## Current state

- There are **no automated tests** in this repository: no files matching `*.test.*` or `*.spec.*`, and **no** `jest.config.*` or `vitest.config.*`.
- `package.json` defines **`lint`** only (`eslint`); there is **no** `test` script and **no** testing libraries in `dependencies` or `devDependencies`.

Use the sections below as **prescriptive guidance** when introducing tests.

## Test framework

- Add **Vitest** (recommended for Next.js 16 + TypeScript) or **Jest** with **`@testing-library/react`** for components; align with official Next.js testing docs for the chosen stack.
- Place a single root config file such as **`vitest.config.ts`** or **`jest.config.mjs`** next to `package.json`, and wire a **`test`** script in `package.json` (e.g. `vitest` or `jest`).
- Enable **`jsdom`** (or equivalent) for React component tests and keep **Node** environment for pure utility tests.

## Test file organization

- Co-locate tests as **`*.test.ts`** / **`*.test.tsx`** next to the source file **or** under a parallel `__tests__` directory per feature; pick one convention for the whole repo and stick to it.
- Put **API route** tests under `app/api/` mirroring routes (e.g. `app/api/visitors/route.test.ts`) or in `tests/api/` if you prefer a dedicated tree—document the choice in this file when chosen.

## Test structure

- Use **describe / it** (or **test**) blocks with clear names that state behavior (e.g. “returns count 0 when Redis is unavailable”).
- Follow **Arrange–Act–Assert** in each test; avoid shared mutable state between tests.
- For React components, render via **Testing Library**, query by **roles/labels** where possible, and assert on **user-visible outcomes** (not implementation details).

## Mocking

- **Mock `fetch`** in client component tests (`components/common/VisitorCount.tsx`) to return controlled `{ ok, json }` responses.
- **Mock `redis`** (or the module that creates the client) in **`app/api/visitors/route.ts`** tests so tests do not require a live Redis instance.
- **Mock `next/headers`** `cookies()` where route handlers depend on it.
- Prefer **dependency injection** or module mocks over global singletons when adding new server-side integrations.

## Fixtures

- Keep small **JSON or TS objects** as fixtures for API responses and visitor cookie scenarios (first visit, revisit within 24h, revisit after 24h).
- Reuse **`projects`** / **`experiences`** shapes from `lib/data/` in tests by importing the modules or extracting minimal **factory functions** (`makeProject(overrides)`) in a `test/factories.ts` file if duplication grows.

## Coverage

- Add a **`coverage`** script or Vitest/Jest coverage flags once tests exist; target meaningful coverage on **`lib/utils/index.ts`**, **`app/api/visitors/route.ts`**, and critical **UI flows** (navbar, visitor count) rather than chasing 100% on static pages.
- Exclude **`node_modules`**, **`.next`**, and generated types from coverage configuration.

## Test types to prioritize

1. **Unit:** `lib/utils/index.ts` (`cn`, `formatDate`, `truncate`, `getInitials`, `debounce`, `throttle` behavior with timers faked).
2. **Integration (API):** `app/api/visitors/route.ts` — GET returns parsed count; POST increments when cookie absent or stale; POST does not increment when cookie fresh; 500 paths return JSON error shape without throwing.
3. **Component:** `VisitorCount` loading, success, and error UI; optional snapshot-free checks for badge vs inline variant.
4. **Smoke / E2E (later):** Playwright or Cypress for **home**, **projects**, **experience**, **contact** navigation and theme toggle—add only after unit/API coverage exists.

When tests are added, update this document with the **actual** framework, commands, and file layout.
