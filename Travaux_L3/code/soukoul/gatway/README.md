# Soukoul Gateway — Docker guide

This file explains how to build and run the Gateway service inside Docker (development).

Prerequisites
- Docker & Docker Compose (or the Docker Compose plugin: `docker compose`)
- A `.env` file at repo root (copy `.env.template` and fill secrets)

Build and run (from repository root or `gatway/`):

```bash
cd gatway
# build image and run gateway + redis
docker compose -f docker-compose.yml build
docker compose -f docker-compose.yml up -d

# follow logs
docker compose -f docker-compose.yml logs -f soukoul-gateway
```

Environment variables (from `.env` or exported in shell)
- `JWT_SECRET` (required) — secret used by auth/jwt (generate with `openssl rand -base64 32`)
- `REDIS_PASSWORD` (recommended) — used by redis in compose
- `REDIS_HOST` (defaults to `redis` when launched via compose)

Healthchecks
- The image exposes an HTTP healthcheck against `/actuator/health` (port 8080).

Notes
- There is a multi-stage Dockerfile: the image builds the jar using Maven then uses a lightweight JDK runtime.
- If you already run the gateway locally (java -jar), stop it before starting the container because both bind to port 8080.

If you want, I can also add a `gatway/.env.template` specific to the gateway with the minimal variables.
