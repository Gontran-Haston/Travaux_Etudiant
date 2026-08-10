#!/usr/bin/env bash
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT"

echo "Starting integration stack..."
docker compose -f docker-compose.integration.yml up --build -d
sleep 5

echo "Running smoke tests against gateway -> /api/auth/register"
EMAIL="ci_integ_$(date +%s)@example.com"
curl -s -X POST http://localhost:8080/api/auth/register -H 'Content-Type: application/json' -d "{\"email\":\"$EMAIL\",\"password\":\"testpass123\",\"first_name\":\"CI\",\"last_name\":\"User\"}"

echo "Cleaning up"
docker compose -f docker-compose.integration.yml down
