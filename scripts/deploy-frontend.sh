#!/bin/bash

# Deploy CMS Frontend to Fly.io
echo "🚀 Deploying CMS Frontend to Fly.io..."

cd frontend || exit 1

# Check if app exists
if ! fly apps list | grep -q "cms-frontend"; then
  echo "📦 Creating Fly.io app: cms-frontend..."
  fly apps create cms-frontend --org personal
fi

# Set backend URL secret
echo "🔐 Setting PAYLOAD_PUBLIC_URL secret..."
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-frontend

# Deploy the frontend
echo "🔨 Building and deploying frontend..."
fly deploy --remote-only

# Add global regions (optional for better performance)
echo "🌍 Adding global regions..."
fly regions add lhr maa sjc --app cms-frontend

echo "✅ Frontend deployment complete!"
echo "🌐 Access at: https://cms-frontend.fly.dev"
