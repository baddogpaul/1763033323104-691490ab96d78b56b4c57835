# 📘 PROJECT SPECIFICATION — SCHOOL MULTI-TENANT CMS

## SYSTEM OVERVIEW
A multi-tenant CMS platform designed to power 300–500 individual school websites through a unified backend infrastructure.

### Technology Stack
- **Backend**: PayloadCMS (Node.js)
- **Frontend**: Next.js 14 (App Router)
- **Editor**: GrapesJS (Visual page builder)
- **Database**: PostgreSQL
- **Architecture**: Shared block system with tenant isolation

## MULTI-TENANCY ARCHITECTURE

### Core Principles
1. **Tenant Isolation**: All entities belong to a School (tenant)
2. **Domain Resolution**: Requests resolve tenant based on domain
3. **Data Security**: Users only access data for their tenant
4. **Customization**: Each tenant has independent configuration

### Tenant Capabilities
- Custom theme and branding
- Custom navigation structure
- Independent pages and media library
- Isolated user management
- Domain-based routing

## BLOCK SYSTEM

### Three-Part Contract
Every block MUST have exactly three files:

1. **Schema** (`/shared/blocks/{BlockName}/schema.ts`)
   - PayloadCMS collection definition
   - Field configurations
   - Validation rules

2. **Editor** (`/shared/blocks/{BlockName}/editor.ts`)
   - GrapesJS block definition
   - Trait mappings
   - Preview rendering

3. **Render** (`/shared/blocks/{BlockName}/render.tsx`)
   - Next.js React component
   - Production rendering logic
   - Style integration

### Block Registry
- Central mapping of block names to schemas
- Type-safe block resolution
- Version management

## CONSISTENCY REQUIREMENTS

### Shared Types
- All shared types live in `/shared/types`
- `BlockTypes.ts` is the single source of truth
- TypeScript enforced across all systems

### Role Responsibilities
- **Integrator**: Ensures alignment across systems
- **Architect**: Defines conventions and patterns
- **Engineers**: Implement within constraints

### Critical Rules
- No agent breaks tenant isolation
- All changes maintain multi-tenant integrity
- Block system conventions are immutable

## FRONTEND ARCHITECTURE

### Routing
- App router only (Next.js 14+)
- Tenant resolved in `middleware.ts`
- Dynamic routing: `/[tenant]/[slug]`
- ISR (Incremental Static Regeneration) for performance

### Data Flow
1. Request arrives with domain
2. Middleware resolves tenant
3. Page data fetched with tenant filter
4. Blocks rendered in sequence
5. Theme applied to output

## EDITOR ARCHITECTURE

### Integration Points
- Reads/writes via backend API
- Must show active theme in preview
- Traits map directly to schema fields
- Real-time preview updates

### Block Management
- Load available blocks from registry
- Drag-and-drop interface
- Live editing with instant feedback
- Save publishes to backend

## BACKEND ARCHITECTURE

### Collections
- **Schools**: Tenant root entities
- **Users**: Linked to schools
- **Pages**: Tenant-scoped pages
- **Themes**: Visual configurations
- **Media**: Tenant-scoped assets

### Field Requirements
- Each item includes `school: relationship`
- Automatic tenant filtering on queries
- Access control at collection level

### API Endpoints
- Domain lookup: `/api/resolve-tenant`
- Publishing: `/api/publish`
- Block registry: `/api/blocks`

### Block Registry
Maps block names to schema definitions for dynamic loading

## DEPLOYMENT

### Infrastructure Options
- **Backend**: AWS Lightsail or Fly.io
- **Frontend**: Vercel or Fly.io
- **Media**: S3 or equivalent object storage
- **Database**: Neon, Supabase, or RDS (PostgreSQL)

### Environment Variables
- Database connection strings
- API keys for services
- Frontend/backend URLs
- Media storage credentials

## GENERAL PRINCIPLES

### Stability
- No breaking changes to core architecture
- Backward-compatible updates only
- Comprehensive testing before deployment

### Modularity
- Clear separation of concerns
- Reusable components across tenants
- Plugin-based extensibility

### Multi-Tenant Integrity
- Everything must respect tenant boundaries
- No cross-tenant data leakage
- Isolated customization per school
