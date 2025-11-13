# Fly.io Deployment Documentation

## Overview

This multi-tenant CMS platform is deployed across three Fly.io applications with a shared PostgreSQL database and S3-compatible object storage.

### Architecture Components

```
┌─────────────────────────────────────────────────────────────┐
│                     Fly.io Infrastructure                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ cms-frontend │  │ cms-backend  │  │  cms-editor  │      │
│  │  (Next.js)   │  │ (PayloadCMS) │  │  (GrapesJS)  │      │
│  │  Port: 3001  │  │  Port: 3000  │  │  Port: 4173  │      │
│  │  RAM: 1GB    │  │  RAM: 1GB    │  │  RAM: 512MB  │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                 │                 │               │
│         └─────────────────┼─────────────────┘               │
│                           │                                 │
│                  ┌────────▼────────┐                        │
│                  │  Fly Postgres   │                        │
│                  │    cms-db       │                        │
│                  │  Region: fra    │                        │
│                  └─────────────────┘                        │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           │
                  ┌────────▼────────┐
                  │  S3 Storage     │
                  │  (Backblaze B2) │
                  │  Media Assets   │
                  └─────────────────┘
```

## Service Boundaries

### App 1: cms-backend (PayloadCMS)
- **Purpose**: Multi-tenant content management API
- **Technology**: PayloadCMS on Node.js
- **Port**: 3000 (internal)
- **Region**: Primary: `fra` (Frankfurt - optimal for Ireland)
- **URL**: `https://cms-backend.fly.dev`
- **Responsibilities**:
  - Tenant data isolation via PostgreSQL schemas
  - Content API for frontend consumption
  - Admin dashboard for content editors
  - Media upload to S3
  - User authentication and authorization

### App 2: cms-frontend (Next.js)
- **Purpose**: Multi-tenant public-facing websites
- **Technology**: Next.js with SSR/SSG
- **Port**: 3001 (internal)
- **Region**: Primary: `fra`, Optional: `lhr`, `maa`, `sjc` (global distribution)
- **URL**: `https://cms-frontend.fly.dev` + custom domains
- **Responsibilities**:
  - Tenant domain resolution
  - Server-side rendering of content from backend
  - Static page generation for performance
  - Client-side routing and interactions
  - Multi-tenant theme management

### App 3: cms-editor (GrapesJS)
- **Purpose**: Visual page builder for content creators
- **Technology**: GrapesJS on Vite
- **Port**: 4173 (internal)
- **Region**: Primary: `fra`
- **URL**: `https://cms-editor.fly.dev`
- **Responsibilities**:
  - Drag-and-drop page building interface
  - Component library management
  - Preview mode for pages
  - Export HTML/CSS to PayloadCMS

### Fly Postgres Cluster
- **Name**: `cms-db`
- **Region**: `fra` (Frankfurt)
- **Configuration**:
  - Development: 1 shared CPU, 10GB volume
  - Production: 1 primary + 1 HA replica recommended
- **Connection**: Automatically attached to `cms-backend`

### S3-Compatible Object Storage
- **Recommended**: Backblaze B2 (cost-effective: €0.005/GB/month)
- **Alternative**: AWS S3
- **Purpose**: Store uploaded media (images, documents, videos)
- **Configuration**: Bucket per environment or shared with prefixes

## Environment Variables

### Backend (cms-backend)

Required secrets (set via `fly secrets set`):

```bash
PAYLOAD_SECRET=<32+ character random string>
DATABASE_URI=<automatically set by Postgres attach>
PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev
S3_BUCKET=<your-bucket-name>
S3_REGION=<e.g., eu-west-1>
S3_KEY=<S3 access key>
S3_SECRET=<S3 secret key>
```

Optional:
```bash
PORT=3000
NODE_ENV=production
```

### Frontend (cms-frontend)

Required secrets:

```bash
PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev
```

### Editor (cms-editor)

Required secrets:

```bash
PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev
```

## Region Strategy

### Ireland-Focused Schools Recommendation

For schools primarily serving students in Ireland:

**Primary Region**: `fra` (Frankfurt, Germany)
- Lowest latency to Ireland (~20-30ms)
- EU data residency compliance
- Excellent connectivity to Irish ISPs

**Secondary Region** (optional): `lhr` (London, UK)
- Alternative EU-adjacent location
- Similar latency characteristics
- Redundancy option

**Global Expansion** (if serving international students):
```bash
# Add regions to frontend for global distribution
fly regions add lhr maa sjc ord --app cms-frontend
```

Regions:
- `fra`: Frankfurt (Primary for Ireland)
- `lhr`: London (EU-adjacent)
- `maa`: Chennai (Asia)
- `sjc`: San Jose (US West)
- `ord`: Chicago (US Central)

## Secret Management Flow

### Initial Setup

1. **Generate Payload Secret**:
```bash
openssl rand -base64 32
```

2. **Set Backend Secrets**:
```bash
fly secrets set PAYLOAD_SECRET=<generated-secret> --app cms-backend
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-backend
fly secrets set S3_BUCKET=<bucket-name> --app cms-backend
fly secrets set S3_REGION=eu-west-1 --app cms-backend
fly secrets set S3_KEY=<access-key> --app cms-backend
fly secrets set S3_SECRET=<secret-key> --app cms-backend
```

3. **Set Frontend/Editor Secrets**:
```bash
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-frontend
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-editor
```

### Viewing Secrets

```bash
fly secrets list --app cms-backend
fly secrets list --app cms-frontend
fly secrets list --app cms-editor
```

### Updating Secrets

```bash
fly secrets set KEY=NEW_VALUE --app <app-name>
```

Note: Updating secrets triggers app restart automatically.

## Volume Configuration

This architecture uses **no persistent local storage**:
- **Database**: External Fly Postgres cluster
- **Media**: S3-compatible object storage

Benefits:
- Stateless containers (easy scaling)
- No data loss on machine replacement
- Global CDN capabilities via S3

## Deployment Guide

### Prerequisites

1. Install Fly CLI:
```bash
curl -L https://fly.io/install.sh | sh
```

2. Authenticate:
```bash
fly auth login
```

3. Create S3 bucket (Backblaze B2 or AWS S3)

### Step 1: Setup PostgreSQL

```bash
# Run the automated script
./scripts/setup-postgres.sh

# Or manually:
fly postgres create --name cms-db --region fra --initial-cluster-size 1
fly postgres attach cms-db --app cms-backend
```

This automatically sets `DATABASE_URI` secret in `cms-backend`.

### Step 2: Deploy Backend

```bash
# Run the automated script
./scripts/deploy-backend.sh

# Or manually:
cd backend
fly apps create cms-backend
fly deploy --remote-only

# Set secrets
fly secrets set PAYLOAD_SECRET=$(openssl rand -base64 32) --app cms-backend
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-backend
fly secrets set S3_BUCKET=<bucket> --app cms-backend
fly secrets set S3_REGION=<region> --app cms-backend
fly secrets set S3_KEY=<key> --app cms-backend
fly secrets set S3_SECRET=<secret> --app cms-backend
```

### Step 3: Deploy Frontend

```bash
# Run the automated script
./scripts/deploy-frontend.sh

# Or manually:
cd frontend
fly apps create cms-frontend
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-frontend
fly deploy --remote-only

# Optional: Add global regions
fly regions add lhr maa sjc --app cms-frontend
```

### Step 4: Deploy Editor

```bash
# Run the automated script
./scripts/deploy-editor.sh

# Or manually:
cd editor
fly apps create cms-editor
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-editor
fly deploy --remote-only
```

### Step 5: Deploy All (One Command)

```bash
# Deploy everything in order
./scripts/deploy-all.sh
```

## Updating Deployments

### Update Single Service

```bash
cd <service-directory>
fly deploy --remote-only
```

### Update All Services

```bash
./scripts/deploy-all.sh
```

### Update Secrets

```bash
fly secrets set KEY=VALUE --app <app-name>
```

## Restart Machines

### Restart Single App

```bash
fly apps restart <app-name>
```

### Restart All Apps

```bash
fly apps restart cms-backend
fly apps restart cms-frontend
fly apps restart cms-editor
```

## Monitoring Logs

### Tail Logs in Real-Time

```bash
# Backend logs
fly logs --app cms-backend

# Frontend logs
fly logs --app cms-frontend

# Editor logs
fly logs --app cms-editor
```

### Filter Logs

```bash
# Show only errors
fly logs --app cms-backend | grep ERROR

# Last 100 lines
fly logs --app cms-backend -n 100
```

## Scaling Applications

### Manual Scaling

```bash
# Scale backend
fly scale count 2 --app cms-backend
fly scale vm shared-cpu-2x --app cms-backend
fly scale memory 2048 --app cms-backend

# Scale frontend
fly scale count 3 --app cms-frontend
fly scale vm shared-cpu-1x --app cms-frontend
```

### Auto-Scaling (Production)

Edit `fly.toml`:

```toml
[http_service]
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 1
[[http_service.concurrency]]
  type = "requests"
  hard_limit = 100
  soft_limit = 80
```

### Recommended Scaling Strategy

**Development**:
- Backend: 1 machine, 1GB RAM
- Frontend: 1 machine, 512MB RAM
- Editor: 1 machine, 512MB RAM

**Production**:
- Backend: 2-3 machines, 1-2GB RAM each
- Frontend: 3-10 machines (auto-scale), 1GB RAM each
- Editor: 1-2 machines, 512MB RAM

## Domain Configuration

### Attach Custom Domains

```bash
# Add domain to frontend
fly certs create schoolname.ie --app cms-frontend
fly certs create www.schoolname.ie --app cms-frontend

# Add domain to backend (API subdomain)
fly certs create api.schoolname.ie --app cms-backend
```

### DNS Configuration

Add these DNS records:

**For frontend** (`schoolname.ie`):
```
Type: CNAME
Name: @
Value: cms-frontend.fly.dev

Type: CNAME
Name: www
Value: cms-frontend.fly.dev
```

**For backend API** (`api.schoolname.ie`):
```
Type: CNAME
Name: api
Value: cms-backend.fly.dev
```

### Multi-Tenant Domains

For multiple schools sharing the same infrastructure:

```bash
fly certs create school1.ie --app cms-frontend
fly certs create school2.ie --app cms-frontend
fly certs create school3.ie --app cms-frontend
```

The frontend middleware will resolve the tenant based on the domain.

## Troubleshooting

### Common Errors

#### 1. App Won't Start

**Check logs**:
```bash
fly logs --app <app-name>
```

**Common causes**:
- Missing environment variables
- Database connection failure
- Port mismatch in Dockerfile vs fly.toml

**Solutions**:
```bash
# Verify secrets
fly secrets list --app <app-name>

# Check app status
fly status --app <app-name>

# Restart app
fly apps restart <app-name>
```

#### 2. Database Connection Errors

**Verify DATABASE_URI**:
```bash
fly secrets list --app cms-backend | grep DATABASE
```

**Re-attach database**:
```bash
fly postgres attach cms-db --app cms-backend
```

**Test connection**:
```bash
fly ssh console --app cms-backend
node backend/scripts/init-postgres.ts
```

#### 3. S3 Upload Failures

**Check S3 credentials**:
```bash
fly secrets list --app cms-backend | grep S3
```

**Verify bucket permissions**:
- Ensure IAM user has `s3:PutObject`, `s3:GetObject`, `s3:DeleteObject`
- Check bucket CORS configuration

**Test S3 connection**:
- Upload a test file via Payload admin dashboard
- Check logs for detailed error messages

#### 4. 502 Bad Gateway

**Causes**:
- App crashed or not responding
- Health check failing
- Wrong internal port configuration

**Solutions**:
```bash
# Check if app is running
fly status --app <app-name>

# View recent logs
fly logs --app <app-name>

# Verify fly.toml internal_port matches Dockerfile EXPOSE
cat fly.toml
cat Dockerfile
```

#### 5. PAYLOAD_PUBLIC_URL Not Resolving

**Verify environment variable**:
```bash
fly ssh console --app cms-frontend
echo $PAYLOAD_PUBLIC_URL
```

**Update if needed**:
```bash
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-frontend
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-editor
```

#### 6. Slow Performance

**Check machine location**:
```bash
fly status --app cms-frontend
```

**Add regions closer to users**:
```bash
fly regions add lhr --app cms-frontend
```

**Scale up resources**:
```bash
fly scale vm dedicated-cpu-1x --app cms-frontend
fly scale memory 2048 --app cms-backend
```

### Debugging Tools

**SSH into running container**:
```bash
fly ssh console --app <app-name>
```

**Run commands in container**:
```bash
fly ssh console --app cms-backend -C "npm run db:migrate"
```

**View app info**:
```bash
fly apps info <app-name>
```

**Check machine health**:
```bash
fly checks list --app <app-name>
```

## Cost Optimization

### Free Tier (Hobby Plan)

- **cms-backend**: 1 shared-CPU VM (512 MB RAM)
- **cms-frontend**: 1 shared-CPU VM (512 MB RAM)
- **cms-editor**: 1 shared-CPU VM (256 MB RAM)
- **Postgres**: 1 shared development cluster
- **Media**: Backblaze B2 (€0.005/GB/month)

Total: ~Free tier limits + B2 storage costs

### Recommended Production Plan

- **cms-backend**: 2 shared-CPU machines (1 GB RAM each) - ~$20/month
- **cms-frontend**: Auto-scale 2-10 machines (1 GB RAM) - ~$40-200/month
- **cms-editor**: 1 machine (512 MB RAM) - ~$10/month
- **Postgres**: 1 primary + 1 HA replica - ~$30/month
- **Media**: Backblaze B2 - ~$1-5/month

Total: ~$101-265/month depending on traffic

### Scaling Strategy

**Auto-scale frontend for traffic spikes**:
```toml
[http_service]
  min_machines_running = 2
  auto_stop_machines = true
  auto_start_machines = true
```

**Keep backend lightweight**:
- Move heavy tasks to background workers
- Use Redis for caching if needed
- Optimize database queries

**Global distribution** (if serving international users):
```bash
fly regions add lhr maa sjc --app cms-frontend
```

## Security Best Practices

### 1. Secret Management

- ✅ Never commit secrets to version control
- ✅ Use `fly secrets set` for all sensitive data
- ✅ Rotate secrets regularly (every 90 days)
- ✅ Use strong random strings for `PAYLOAD_SECRET`

### 2. Database Security

- ✅ Use SSL connections (automatic with Fly Postgres)
- ✅ Implement Row-Level Security (RLS) in PayloadCMS
- ✅ Regular backups (Fly Postgres auto-backups)
- ✅ Limit database access to backend app only

### 3. Network Security

- ✅ HTTPS enforced on all apps (automatic)
- ✅ Backend only accessible via frontend/editor (internal network)
- ✅ CORS properly configured
- ✅ Rate limiting on API endpoints

### 4. Monitoring

- ✅ Set up health checks (already configured)
- ✅ Monitor logs regularly
- ✅ Use Fly.io metrics dashboard
- ✅ Alert on unusual traffic patterns

## Next Steps

After deployment, proceed to:

1. **Database Setup**: [database.md](./database.md)
2. **Multi-Tenancy Configuration**: [multi-tenancy.md](./multi-tenancy.md)
3. **Content Management**: [content-management.md](./content-management.md)
4. **Custom Domain Setup**: [domains.md](./domains.md)

---

## Quick Reference Commands

```bash
# View all apps
fly apps list

# Check app status
fly status --app <app-name>

# View logs
fly logs --app <app-name>

# SSH into app
fly ssh console --app <app-name>

# Scale app
fly scale count 2 --app <app-name>

# Restart app
fly apps restart <app-name>

# View secrets
fly secrets list --app <app-name>

# Set secret
fly secrets set KEY=VALUE --app <app-name>

# Deploy app
fly deploy --remote-only

# View regions
fly regions list --app <app-name>

# Add region
fly regions add lhr --app <app-name>
```

---

**Deployment Checklist Complete** ✅

All Fly.io setup steps are now documented and ready for implementation.
