# Deploy on EasyPanel (dual GitHub mirror)

This monorepo ships two services. On EasyPanel, deploy **frontend** and **backend** as separate apps from the same repo (different root directories / Dockerfiles), plus a managed Postgres.

## Dual GitHub mirror

1. Create two remotes if you keep a private working remote and a deploy remote:
   - `origin` — primary working remote
   - `deploy` — EasyPanel-linked GitHub repo (or the same repo EasyPanel watches)
2. Push both after verified changes:
   ```bash
   git push origin HEAD
   git push deploy HEAD
   ```
3. EasyPanel should watch the deploy remote’s default branch only.

Never commit real `.env` files. Set secrets in EasyPanel → Environment.

## Services checklist

### Postgres

- Create a Postgres service; copy its internal URL into backend `DATABASE_URL` (async driver: `postgresql+asyncpg://...`).

### Backend (`backend/`)

| Setting | Value |
|---|---|
| Root / Dockerfile | `backend/` · `backend/Dockerfile` |
| Port | `8000` |
| Domain | `api.{{DOMAIN}}` |
| Health | `GET /health` |

Required env:

- `DATABASE_URL`
- `FRONTEND_ORIGIN=https://{{DOMAIN}}`
- `ADMIN_API_KEY` (long random)
- `CORS_EXTRA_ORIGINS=` (optional comma list)

Run migrations on deploy / start:

```bash
alembic upgrade head
```

### Frontend (`frontend/`)

| Setting | Value |
|---|---|
| Root / Dockerfile | `frontend/` · `frontend/Dockerfile` |
| Port | `3000` |
| Domain | `{{DOMAIN}}` |

Required env:

- `NEXT_PUBLIC_API_URL=https://api.{{DOMAIN}}`
- `NEXT_PUBLIC_BRAND={{BRAND}}`
- `NEXT_PUBLIC_DOMAIN={{DOMAIN}}`
- `NEXT_PUBLIC_META_PIXEL_ID=` (empty until live)
- `NEXT_PUBLIC_TIKTOK_PIXEL_ID=` (empty until live)
- `ADMIN_API_KEY` (same as backend — used by server-side admin proxy only; do not expose as `NEXT_PUBLIC_`)

## Force Rebuild checklist

Use when env or Docker layer cache looks stale:

1. Confirm latest commit is on the branch EasyPanel watches.
2. EasyPanel → service → **Force Rebuild** (not only Restart).
3. Rebuild **backend** first; confirm `/health` and migrations.
4. Rebuild **frontend** so `NEXT_PUBLIC_*` bake correctly.
5. Hard-refresh the storefront; verify checkout posts to `api.{{DOMAIN}}`.
6. Smoke-test admin with `X-Admin-Key`.
7. Confirm CORS: browser console has no blocked origin errors from the real domain.

## Post-launch pixels

Leave pixel IDs empty in staging. Add Meta / TikTok IDs only on production after domain verification. Never copy pixel IDs from another brand.
