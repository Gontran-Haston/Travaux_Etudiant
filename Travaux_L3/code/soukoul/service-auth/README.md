# Service Auth

Dev helper to run the auth service locally using Docker.

Prerequisites: Docker & Docker Compose.

Quick start:


1. Copy `.env.template` to `.env` and edit the `DATABASE_URL` to point to your existing MySQL instance.

2. From this folder run:

```bash
docker compose up --build
```

By default the container expects `DATABASE_URL` to point to a reachable MySQL host. If you want the container to apply the repo `init.sql` on first start, mount it into the container and set `INIT_DB_FROM_SQL=true` in `.env`:

```bash
docker compose run --service-ports --entrypoint "sh -c 'cp /host/init.sql /tmp/init.sql && uvicorn app.main:app --host 0.0.0.0 --port 8000'" service-auth
```

The service will be available at http://localhost:8000

Endpoints:
- POST /register - create user (body: email, password, first_name, last_name)
- POST /login - returns access_token
- GET /me - not yet implemented (protected endpoint planned)

Integration tests
-----------------

There is a small integration helper which boots a local gateway + service-auth and runs a smoke POST request against the gateway.

Usage:

```bash
# ensure .env contains DATABASE_URL and JWT_SECRET
docker compose -f docker-compose.integration.yml up --build -d
./tests/run_integration.sh
```

Notes
-----
- The container logs may show an informational warning from passlib/bcrypt: "error reading bcrypt version". The service includes a fallback hashing implementation so endpoints still work, but for a production-ready image you should ensure a proper bcrypt binary wheel is installed (or install system packages required to build the wheel) — the `Dockerfile` was updated to include the common build dependencies.

