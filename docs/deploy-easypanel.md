# Deploy on EasyPanel — Iasoonic

Monorepo: deploy **frontend** + **backend** as separate apps from `1-lastshadow/podsmile` (or your deploy remote), plus Postgres.

## Domains

| Service | Domain |
|---|---|
| Frontend | `www.iasoonic.com` (+ redirect apex `iasoonic.com`) |
| Backend | `api.iasoonic.com` |

## Source

- GitHub: `1-lastshadow/podsmile`
- Branch: `main`
- Backend **Build Path:** `/backend` · Dockerfile · port `8000`
- Frontend **Build Path:** `/frontend` · Dockerfile · port `3000`

## Backend env

```env
DATABASE_URL=postgresql+asyncpg://USER:PASSWORD@HOST:5432/DB
FRONTEND_ORIGIN=https://www.iasoonic.com
CORS_EXTRA_ORIGINS=https://iasoonic.com
ADMIN_API_KEY=long_random_secret
META_PIXEL_ID=
META_CAPI_TOKEN=
TIKTOK_PIXEL_ID=
TIKTOK_ACCESS_TOKEN=
```

Migrations run on container start (`alembic upgrade head`).

## Frontend env

```env
NEXT_PUBLIC_API_URL=https://api.iasoonic.com
NEXT_PUBLIC_BRAND=Iasoonic
NEXT_PUBLIC_DOMAIN=iasoonic.com
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=
ADMIN_API_KEY=same_as_backend
```

After env changes: **Force Rebuild** (especially frontend for `NEXT_PUBLIC_*`).

## Force Rebuild checklist

1. Latest commit on watched branch
2. Rebuild backend → hit `/health`
3. Rebuild frontend
4. Smoke checkout on `www.iasoonic.com`
5. Confirm CORS + admin key
