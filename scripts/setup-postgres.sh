#!/bin/bash

# Setup Fly Postgres for CMS Backend
echo "🗄️  Setting up Fly Postgres..."

# Create Postgres cluster
echo "📦 Creating Postgres cluster in fra region..."
fly postgres create --name cms-db --region fra --initial-cluster-size 1 --vm-size shared-cpu-1x --volume-size 10

# Attach database to backend
echo "🔗 Attaching database to cms-backend app..."
fly postgres attach cms-db --app cms-backend

# This will automatically create a DATABASE_URL secret in cms-backend

echo "✅ Postgres setup complete!"
echo "📋 Connection details:"
fly postgres db show cms-db

echo ""
echo "⚠️  Important: The DATABASE_URI secret has been automatically set in cms-backend"
echo "You can view it with: fly secrets list --app cms-backend"
