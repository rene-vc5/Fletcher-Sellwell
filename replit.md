# Fletcher Sellwell — STRIDE

A marketing/consulting landing site for Fletcher Sellwell, a fractional CMO & CRO firm for VC-backed companies. Includes a public landing page and a password-protected admin panel for editing all site content.

## Run & Operate

- `pnpm --filter @workspace/stride-web run dev` — run the frontend (port 21773)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS v4 + Framer Motion + Wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/stride-web/` — React/Vite landing page (served at `/`)
- `artifacts/stride-web/src/pages/home.tsx` — public landing page
- `artifacts/stride-web/src/pages/admin.tsx` — content editor (password: `fletcher2024`)
- `artifacts/stride-web/src/context/ContentContext.tsx` — all site copy + default content
- `artifacts/stride-web/src/components/` — Navbar, ServicesSection, HowWeWork, EngagementsSection, ContactSection
- `artifacts/api-server/` — Express API (served at `/api`)
- `lib/db/src/schema/` — Drizzle DB schema

## Architecture decisions

- All site copy is managed via `ContentContext` — stored in `localStorage`, editable via `/admin`
- Admin panel is password-protected (session-based, client-side only — `fletcher2024`)
- No backend required for content editing; content is persisted in the browser
- API server exists for future backend needs (currently just health check)

## Product

A single-page marketing site for Fletcher Sellwell with:
- Hero section with animated CTAs
- Services/Offerings (3 tracks: Fractional CMO/CRO, Coaching, Scoped Projects)
- How We Work (4-step process)
- Engagements (pricing tiers)
- Contact section
- Admin panel at `/admin` to edit all copy without code changes

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Admin password is hardcoded in `admin.tsx` as `fletcher2024`
- Content resets to defaults if localStorage is cleared

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
