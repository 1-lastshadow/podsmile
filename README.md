# Iasoonic — COD storefront (UAE / Dubai)

Ultrasonic cleaner pod for aligners, retainers, and night guards.

**Market:** UAE · Dubai primary · **AED** · phones AE (+971) · also KW / SA  
**Domains:** `www.iasoonic.com` · API `api.iasoonic.com`

See [docs/00-scope.md](docs/00-scope.md) · Deploy: [docs/deploy-easypanel.md](docs/deploy-easypanel.md)

## Monorepo

| Path | Stack |
|---|---|
| `frontend/` | Next.js App Router, TypeScript, Tailwind |
| `backend/` | FastAPI, Postgres, SQLAlchemy async, Alembic |
| `docker-compose.yml` | Local Postgres + both services |

## Quick start

```bash
cp .env.example .env
docker compose up --build
```

- Storefront: http://localhost:3000  
- API docs: http://localhost:8000/docs  

Admin: header `X-Admin-Key` = `ADMIN_API_KEY`.

## EasyPanel env (prod)

**Backend:** `DATABASE_URL`, `FRONTEND_ORIGIN=https://www.iasoonic.com`, `CORS_EXTRA_ORIGINS=https://iasoonic.com`, `ADMIN_API_KEY`, optional Meta/TikTok server tokens.

**Frontend:** `NEXT_PUBLIC_API_URL=https://api.iasoonic.com`, `NEXT_PUBLIC_BRAND=Iasoonic`, `NEXT_PUBLIC_DOMAIN=iasoonic.com`, pixel IDs (empty until launch), `ADMIN_API_KEY`.

Force Rebuild frontend after any `NEXT_PUBLIC_*` change.
