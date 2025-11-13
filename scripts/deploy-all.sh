#!/bin/bash

# Master deployment script for all CMS services
echo "🚀 Deploying all CMS services to Fly.io..."
echo "============================================"

# Setup Postgres first
echo ""
echo "Step 1/4: Setting up Postgres..."
./scripts/setup-postgres.sh

# Deploy backend
echo ""
echo "Step 2/4: Deploying Backend..."
./scripts/deploy-backend.sh

# Deploy frontend
echo ""
echo "Step 3/4: Deploying Frontend..."
./scripts/deploy-frontend.sh

# Deploy editor
echo ""
echo "Step 4/4: Deploying Editor..."
./scripts/deploy-editor.sh

echo ""
echo "============================================"
echo "✅ All services deployed successfully!"
echo ""
echo "🌐 Service URLs:"
echo "  Backend:  https://cms-backend.fly.dev"
echo "  Frontend: https://cms-frontend.fly.dev"
echo "  Editor:   https://cms-editor.fly.dev"
echo ""
echo "📋 Next steps:"
echo "  1. Configure secrets for backend (see scripts/deploy-backend.sh)"
echo "  2. Attach custom domains if needed"
echo "  3. Configure DNS records"
echo "  4. Test all services"
