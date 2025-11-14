# 🏫 Multi-Tenant School CMS Platform

A sophisticated multi-tenant CMS designed to power 300-500 school websites through unified infrastructure with complete tenant isolation.

## 🏗️ Architecture

This platform uses a **monorepo structure** with five core subsystems:

- **Backend**: PayloadCMS (Node.js + PostgreSQL) - Multi-tenant data management
- **Frontend**: Next.js 14 (App Router + React) - School website rendering
- **Admin Dashboard**: Next.js 14 - Platform management and billing
- **Editor**: GrapesJS (Visual page builder) - Content creation interface
- **Shared**: Shared types, blocks, and utilities

## 📦 Monorepo Structure

```
school-cms-platform/
├── backend/          # PayloadCMS backend with tenant isolation
├── frontend/         # Next.js frontend with domain-based routing
├── admin-dashboard/  # Admin interface for platform management
├── editor/           # GrapesJS visual editor
├── shared/           # Shared types, blocks, and utilities
├── package.json      # Root workspace configuration
├── pnpm-workspace.yaml
└── turbo.json        # Turbo build system configuration
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database
- pnpm 8+ (required for workspace management)

### Installation

```bash
# Install all workspace dependencies
pnpm install

# Start all development servers
pnpm dev
```

This starts:
- **Backend**: `http://localhost:3000` (PayloadCMS admin)
- **Frontend**: `http://localhost:3001` (Next.js school websites)
- **Admin Dashboard**: `http://localhost:3002` (Platform management)
- **Editor**: `http://localhost:5173` (GrapesJS editor)

## 📚 Available Commands

```bash
pnpm dev          # Start all apps in development mode
pnpm build        # Build all apps for production
pnpm lint         # Lint all workspaces
pnpm clean        # Clean build artifacts
```

## 🧱 Block System

Every block follows a three-part contract:

1. **Schema** (`schema.ts`) - PayloadCMS collection definition
2. **Editor** (`editor.ts`) - GrapesJS block configuration
3. **Render** (`render.tsx`) - Next.js React component

## 🔐 Multi-Tenancy Features

- Domain-based tenant resolution
- Row-level security in database
- Automatic tenant filtering
- Isolated media libraries
- Tenant-scoped user access
- Stripe & GoCardless billing integration

## 🛠️ Technology Stack

- **Backend**: PayloadCMS 2.0, Express, PostgreSQL, TypeScript
- **Frontend**: Next.js 14, React 18, Tailwind CSS, TypeScript
- **Admin**: Next.js 14, Stripe integration, billing management
- **Editor**: GrapesJS, Axios, Vite
- **Shared**: TypeScript, shared utilities
- **Infrastructure**: Docker, Turbo, pnpm workspaces

## 📝 Development Workflow

1. All packages are managed through pnpm workspaces
2. Turbo orchestrates builds and caching
3. Shared package is imported by other workspaces
4. Each app can be developed independently
5. Changes in shared package trigger rebuilds

## 📄 License

Proprietary - All rights reserved
