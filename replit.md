# Replit Agent Guide

## Overview

This is a personal portfolio website built as a full-stack application. It showcases projects, skills, and includes a contact form that persists messages to a PostgreSQL database. The application is designed for a fresh graduate/aspiring developer to present their work and receive inquiries from potential employers or collaborators.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and scroll interactions
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints defined in shared route definitions
- **Validation**: Zod schemas shared between client and server

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation integration
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit for database schema management (`npm run db:push`)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database table definitions and Zod insert schemas
- `routes.ts`: API route definitions with input/output types for type-safe API calls

### Build System
- Development: Vite dev server with HMR proxied through Express
- Production: 
  - Frontend built with Vite to `dist/public`
  - Backend bundled with esbuild to `dist/index.cjs`
  - Selective dependency bundling for faster cold starts

### Path Aliases
- `@/*` → `./client/src/*` (frontend code)
- `@shared/*` → `./shared/*` (shared code)
- `@assets` → `./attached_assets` (static assets)

## External Dependencies

### Database
- PostgreSQL via `DATABASE_URL` environment variable
- Connection pooling with `pg` driver
- Session storage support via `connect-pg-simple`

### UI Framework
- shadcn/ui components configured in `components.json`
- Uses "new-york" style variant with neutral base colors
- CSS variables for theming defined in `client/src/index.css`

### Fonts
- Inter (sans-serif body text)
- Montserrat (display/heading font)
- Loaded via Google Fonts CDN

### Key NPM Packages
- `drizzle-orm` + `drizzle-zod`: Database ORM and validation
- `@tanstack/react-query`: Async state management
- `framer-motion`: Animations
- `react-hook-form`: Form handling
- `zod`: Schema validation
- Full Radix UI primitive set for accessible components