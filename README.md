# {{BRAND}} — COD storefront (hero gadget)

Independent Cash-on-Delivery storefront + API for an ultrasonic retainer / aligner / night-guard cleaner pod and tablet refills.

**Market (v1):** GCC — Kuwait primary · **KWD** · phones KW / AE / SA  
See [docs/00-scope.md](docs/00-scope.md). Deploy notes: [docs/deploy-easypanel.md](docs/deploy-easypanel.md).

Replace `{{BRAND}}` and `{{DOMAIN}}` before launch. Do not import code, env, pixels, or copy from any other brand.

## Monorepo

| Path | Stack |
|---|---|
| `frontend/` | Next.js App Router, TypeScript, Tailwind |
| `backend/` | FastAPI, Postgres, SQLAlchemy async, Alembic |
| `docker-compose.yml` | Local Postgres + both services |

## Quick start (local)

```bash
cp .env.example .env
docker compose up --build
```

- Storefront: http://localhost:3000  
- API docs: http://localhost:8000/docs  
- Health: http://localhost:8000/health  

Admin calls need header `X-Admin-Key` matching `ADMIN_API_KEY`.

### Backend only (dev)

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

### Frontend only (dev)

```bash
cd frontend
npm install
npm run dev
```

## Placeholders

| Token | Use |
|---|---|
| `{{BRAND}}` | Public brand name (`NEXT_PUBLIC_BRAND`) |
| `{{DOMAIN}}` | Apex domain; API at `api.{{DOMAIN}}` |

Env templates live in [`.env.example`](.env.example) plus per-app examples under `frontend/.env.example` and `backend/.env.example`.
