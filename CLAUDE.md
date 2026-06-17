# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the [Next.js App Router Course](https://nextjs.org/learn) starter — an educational dashboard app built with Next.js 14, TypeScript, Tailwind CSS, and Vercel Postgres.

## Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run prettier     # Format all files
npm run prettier:check  # Check formatting without writing
```

There is no test runner configured. ESLint runs via `next build` or can be invoked with `npx next lint`.

To seed the database:
```bash
node scripts/seed.js
```

## Architecture

**Router:** Next.js 14 App Router (`/app` directory).

**Routing structure:**
- `/app/page.tsx` — Home/login page
- `/app/dashboard/` — Protected dashboard section with a shared `layout.tsx` that renders the sidenav
- `/app/dashboard/invoices/` — Invoice list and CRUD pages
- `/app/dashboard/customers/` — Customer list page

**Data layer (`/app/lib/`):**
- `data.ts` — All database query functions using `@vercel/postgres` with tagged SQL templates. Server Components call these directly; no API routes for internal data.
- `definitions.ts` — TypeScript types for all entities (User, Customer, Invoice, Revenue, etc.). Some types come in a `Raw` variant (DB row shape) and a display variant (formatted).
- `utils.ts` — Shared helpers (e.g., `formatCurrency`, `generatePagination`).
- `placeholder-data.js` — Seed data used by `scripts/seed.js`.

**UI components (`/app/ui/`):**
- Flat components at the top level (buttons, search, skeletons, fonts, login form).
- `dashboard/` — Dashboard-specific components (sidenav, nav-links, cards, charts).
- `invoices/` — Invoice table, forms (create/edit), pagination, status badge, breadcrumbs.
- `customers/` — Customers table.

**Styling:** Tailwind CSS with `@tailwindcss/forms`. Custom config adds a 13-column grid and a shimmer keyframe animation (used in skeleton loaders). Class names are sorted automatically by `prettier-plugin-tailwindcss`.

**Fonts:** Loaded via `next/font` in `/app/ui/fonts.ts` (Inter and Lusitana), applied in the root layout.

**Authentication:** `AUTH_SECRET` and `AUTH_URL` env vars are expected. Login form exists but auth is not fully wired yet.

## Environment

Requires a `.env` file based on `.env.example`. All `POSTGRES_*` variables point to a Vercel Postgres instance. `AUTH_URL` defaults to `http://localhost:3000/api/auth`.
