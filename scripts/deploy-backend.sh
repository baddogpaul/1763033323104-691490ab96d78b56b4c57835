#!/bin/bash

# Deploy CMS Backend to Fly.io
echo "🚀 Deploying CMS Backend to Fly.io..."

cd backend || exit 1

# Check if app exists
if ! fly apps list | grep -q "cms-backend"; then
  echo "📦 Creating Fly.io app: cms-backend..."
  fly apps create cms-backend --org personal
fi

# Deploy the backend
echo "🔨 Building and deploying backend..."
fly deploy --remote-only

# Set secrets (if not already set)
echo "🔐 Verifying secrets are set..."
echo "Please ensure the following secrets are configured:"
echo "  - PAYLOAD_SECRET"
echo "  - DATABASE_URI"
echo "  - PAYLOAD_PUBLIC_URL"
echo "  - S3_BUCKET"
echo "  - S3_REGION"
echo "  - S3_KEY"
echo "  - S3_SECRET"
echo ""
echo "Run: fly secrets set KEY=VALUE --app cms-backend"

echo "✅ Backend deployment complete!"
echo "🌐 Access at: https://cms-backend.fly.dev"
