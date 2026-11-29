# Tasty Treat Admin

A Next.js conversion of the Tasty Treat Admin frontend mock. The existing dashboard design, sample data, charts, theme controls, responsive sidebar, login preview, and placeholder management pages are retained.

## Stack

- Next.js 16.4.5 (App Router)
- React 19.3.0
- TypeScript 5
- Tailwind CSS 4
- Turbopack
- Lucide React
- Recharts 3

The core framework versions intentionally match the Tasty Treat customer application.

## Requirements

- Node.js compatible with the customer application environment
- pnpm 10.34.9

## Install and run

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Available scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
```

## Routes

- `/` — Dashboard
- `/login` — Owner login preview
- `/orders`
- `/reservations`
- `/menu`
- `/categories`
- `/cuisines`
- `/tables`
- `/customers`
- `/settings`

## Mock scope

This remains a frontend-only mock. Dashboard numbers, charts, and order records are sample data. The login form is a preview and does not authenticate users. There is no Supabase connection, real authorization, database CRUD, or realtime functionality yet.

## Next monorepo integration

This project is prepared as an independent workspace application named `@tasty-treat/admin`. When integrated into the Tasty Treat monorepo, its package will live at `apps/admin`. It is not yet connected to shared packages or the Supabase database.
