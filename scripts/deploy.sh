#!/bin/bash
set -e
echo "=> Pulling latest code..."
cd /opt/linkops
git pull origin main
echo "=> Building and deploying containers..."
docker compose up -d --build
echo "=> Waiting for health check..."
sleep 10
if curl -sf http://localhost/health > /dev/null; then
    echo "=> ✅ Deployment Successful!"
else
    echo "=> ❌ Health check failed!"
    exit 1
fi