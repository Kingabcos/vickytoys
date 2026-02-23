# Replit.md

## Overview

This is a luxury adult novelty e-commerce website called "AURA" — a modern, dark-themed, single-page application showcasing curated sex toys and designer underwear. The product catalog is entirely hardcoded on the frontend (no backend product management). The site prioritizes an elegant, minimalist, high-end boutique aesthetic with smooth animations, a muted gold accent color scheme on a deep charcoal background, and sophisticated typography (Cormorant Garamond for headings, Inter for body text).

The project uses a full-stack architecture (React + Express + PostgreSQL) even though the current functionality is almost entirely frontend. The backend exists as scaffolding with a dummy table/route, ready for future expansion (e.g., orders, user accounts).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) — currently just `/` (Home) and a 404 page
- **Styling**: Tailwind CSS with CSS custom properties for theming (dark luxury theme by default). Uses shadcn/ui component library (New York style) with extensive Radix UI primitives
- **Animations**: Framer Motion for premium transitions and hover effects
- **Icons**: Lucide React
- **State/Data Fetching**: TanStack React Query (configured but barely used since products are hardcoded)
- **Product Data**: All products are defined as static TypeScript objects in `client/src/data/products.ts` — no API calls needed for product display
- **Key Layout Components**: `Navbar` (fixed header with smooth scroll navigation), `Footer`, `ProductCard` (with hover zoom, modal detail view, and decorative "Add to Cart" button)
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via `tsx`
- **Dev Server**: Vite dev server is integrated as Express middleware during development (see `server/vite.ts`)
- **Production**: Client is built to `dist/public/`, server is bundled with esbuild to `dist/index.cjs`
- **API Structure**: Routes defined in `server/routes.ts`, with typed route definitions in `shared/routes.ts`. Currently only a single dummy endpoint (`GET /api/dummy`)
- **Build Script**: Custom build in `script/build.ts` using both Vite (for client) and esbuild (for server), with selective dependency bundling

### Database
- **Database**: PostgreSQL via `DATABASE_URL` environment variable
- **ORM**: Drizzle ORM with `drizzle-zod` for schema validation
- **Schema**: Defined in `shared/schema.ts` — currently only has a `dummy` table (id, name). Schema is shared between frontend and backend
- **Migrations**: Managed via `drizzle-kit push` (push-based, no migration files needed for dev)
- **Connection**: `pg` Pool in `server/db.ts`
- **Storage Pattern**: Repository pattern via `IStorage` interface in `server/storage.ts`, with `DatabaseStorage` implementation

### Shared Code
- `shared/schema.ts` — Drizzle table definitions and Zod schemas
- `shared/routes.ts` — API route path/method/response type definitions (typed API contract)

## External Dependencies

### Services & Infrastructure
- **PostgreSQL**: Required, connection string via `DATABASE_URL` environment variable
- **External Images**: Product images are loaded from Unsplash and Pexels URLs (hardcoded in `client/src/data/products.ts`). No local image assets for products
- **Google Fonts**: Cormorant Garamond and Inter loaded via Google Fonts CDN

### Key npm Packages
- **UI Framework**: Full shadcn/ui component set (Radix UI primitives, class-variance-authority, tailwind-merge, clsx)
- **Animation**: framer-motion
- **Data**: @tanstack/react-query, drizzle-orm, drizzle-zod, zod
- **Server**: express, connect-pg-simple, pg
- **Build**: vite, esbuild (via script/build.ts), tsx
- **Replit-specific plugins**: @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner (dev only)