# 🏗️ ARCHITECTURE DOCUMENTATION

## SYSTEM OVERVIEW

The School Multi-Tenant CMS platform is built with a refined monorepo architecture featuring four core subsystems that work together seamlessly.

## REFINED FOLDER STRUCTURE

```
platform/
├── backend/                  # PayloadCMS backend
│   ├── collections/          # Database collections
│   ├── access/               # Access control rules
│   ├── hooks/                # Lifecycle hooks
│   ├── endpoints/            # Custom API endpoints
│   ├── utils/                # Utility functions
│   └── env/                  # Environment configuration
│
├── frontend/                 # Next.js 14 frontend
│   ├── app/                  # App Router pages
│   ├── components/           # React components
│   ├── lib/                  # Client utilities
│   └── styles/               # Global styles
│
├── editor/                   # GrapesJS visual editor
│   ├── src/
│   │   ├── blocks/           # Editor block definitions
│   │   ├── services/         # API services
│   │   └── themes/           # Theme adapters
│
└── shared/                   # Cross-system code
    ├── types/                # TypeScript types
    ├── blocks/               # Block definitions (3-part contract)
    ├── utils/                # Shared utilities
    └── docs/                 # Documentation
```

## MULTI-TENANCY ARCHITECTURE

### Domain-Based Resolution
Each school has a unique domain that resolves to their tenant configuration through middleware.

### Data Isolation
- Row-level security in PostgreSQL
- Automatic tenant filtering on all queries
- Isolated media libraries per school
- Tenant-scoped user access control

## BLOCK SYSTEM

Every block maintains the three-part contract:

1. **Schema** (`schema.ts`) - PayloadCMS field definitions
2. **Editor** (`editor.ts`) - GrapesJS configuration
3. **Render** (`render.tsx`) - Next.js React component

### Block Registry
Central registry in `/backend/utils/blockRegistry.ts` maps block types to schemas.

## API ARCHITECTURE

### Custom Endpoints
- `/api/tenant` - Domain-based tenant resolution
- `/api/publish-page` - Page publishing workflow
- `/api/search` - Tenant-scoped search

### Client Libraries
- **Frontend**: `payloadClient.ts` for data fetching
- **Editor**: `payloadAdapter.ts` for editor integration

## DEPLOYMENT ARCHITECTURE

### Development
- Backend: `localhost:3000`
- Frontend: `localhost:3001`
- Editor: `localhost:5173`

### Production
- Backend: Fly.io or AWS Lightsail
- Frontend: Vercel
- Editor: Vercel
- Database: Neon or Supabase (PostgreSQL)

## SECURITY

- JWT authentication via PayloadCMS
- Role-based access control (Admin, School Admin, Editor)
- Tenant-scoped data access
- Environment-based configuration

## SCALABILITY

- Horizontal scaling through containerization
- Database connection pooling
- ISR (Incremental Static Regeneration) on frontend
- CDN integration for media assets
