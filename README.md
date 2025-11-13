# 🏫 Multi-Tenant School CMS Platform

A sophisticated multi-tenant CMS designed to power 300-500 school websites through unified infrastructure with complete tenant isolation.

## 🏗️ Architecture

This platform uses a monorepo structure with four core subsystems:

- **Backend**: PayloadCMS (Node.js + PostgreSQL)
- **Frontend**: Next.js 14 (App Router + React)
- **Editor**: GrapesJS (Visual page builder)
- **Shared**: Shared types, blocks, and documentation

## 📦 Project Structure

```
platform/
├── backend/          # PayloadCMS backend with tenant isolation
├── frontend/         # Next.js frontend with domain-based routing
├── editor/           # GrapesJS visual editor
├── shared/           # Shared types, blocks, and utilities
└── devops/           # Docker, CI/CD, and deployment configs
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database
- pnpm (recommended)

### Installation

```bash
# Install all dependencies
pnpm install:all

# Start development servers
pnpm dev
```

This starts:
- Backend: `http://localhost:3000` (PayloadCMS admin)
- Frontend: `http://localhost:3001` (Next.js app)
- Editor: `http://localhost:5173` (GrapesJS editor)

## 📚 Documentation

- [Architecture Guide](./shared/docs/architecture.md)
- [Block System](./shared/docs/blocks.md)
- [Tenant Management](./shared/docs/tenants.md)
- [Theme Customization](./shared/docs/themes.md)

## 🧱 Block System

Every block follows a three-part contract:

1. **Schema** (`schema.ts`) - PayloadCMS collection definition
2. **Editor** (`editor.ts`) - GrapesJS block configuration
3. **Render** (`render.tsx`) - Next.js React component

## 🔐 Multi-Tenancy

- Domain-based tenant resolution
- Row-level security in database
- Automatic tenant filtering
- Isolated media libraries
- Tenant-scoped user access

## 🛠️ Technology Stack

- **Backend**: PayloadCMS 2.0, Express, PostgreSQL, TypeScript
- **Frontend**: Next.js 14, React 18, Tailwind CSS, TypeScript
- **Editor**: GrapesJS, Axios, Vite
- **Infrastructure**: Docker, Fly.io, Vercel

## 📄 License

Proprietary - All rights reserved
