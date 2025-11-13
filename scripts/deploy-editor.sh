#!/bin/bash

# Deploy CMS Editor to Fly.io
echo "🚀 Deploying CMS Editor to Fly.io..."

cd editor || exit 1

# Check if app exists
if ! fly apps list | grep -q "cms-editor"; then
  echo "📦 Creating Fly.io app: cms-editor..."
  fly apps create cms-editor --org personal
fi

# Set backend URL secret
echo "🔐 Setting PAYLOAD_PUBLIC_URL secret..."
fly secrets set PAYLOAD_PUBLIC_URL=https://cms-backend.fly.dev --app cms-editor

# Deploy the editor
echo "🔨 Building and deploying editor..."
fly deploy --remote-only

echo "✅ Editor deployment complete!"
echo "🌐 Access at: https://cms-editor.fly.dev"
