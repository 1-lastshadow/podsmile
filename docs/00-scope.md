# Scope — {{BRAND}} COD storefront

## Brand (placeholders — replace before launch)

| Placeholder | Meaning |
|---|---|
| `{{BRAND}}` | Public brand name |
| `{{DOMAIN}}` | Apex domain (storefront); API at `api.{{DOMAIN}}` |
| Hero SKU | Ultrasonic retainer / aligner / night-guard cleaner pod + cleaning tablets refill |

Do not reuse names, pixels, domains, copy, or credentials from any other store.

## Market (locked)

**GCC — Kuwait primary**

| Item | Value |
|---|---|
| Primary country | Kuwait (KW) |
| Currency | KWD (fils-aware display: 3 decimal places) |
| Accepted phone regions | KW (`+965`), AE (`+971`), SA (`+966`) |
| Payment | Cash on delivery (COD) only |
| Shipping copy | Free delivery across Kuwait · 1–3 business days |
| Language | English storefront (RTL not in v1) |

EU is out of scope for v1. Switching markets later means currency, phone rules, shipping copy, and tax notes must all change together.

## COD rules

1. Checkout collects: full name, phone (GCC), governorate/area, address line, optional notes, quantity.
2. No card gateway in v1.
3. Order status flow: `new` → `confirmed` → `shipped` → `delivered` | `cancelled` | `returned`.
4. Duplicate-ish protection: same phone + same product within a short window is flagged for admin review (soft), not hard-blocked.
5. Admin can update status and internal notes via API key auth.

## Non-goals (v1)

- Multi-currency / multi-warehouse
- Subscriptions / auto-refill billing
- Customer accounts / magic links
- Full CMS or blog
- Arabic RTL UI
- Payment cards / Apple Pay
- Cloning any prior store’s schema, pixels, or env values

## Services

| App | Stack | Role |
|---|---|---|
| `frontend/` | Next.js App Router, TypeScript, Tailwind, shadcn-style UI | Marketing + COD checkout + light admin |
| `backend/` | FastAPI, Postgres, SQLAlchemy async, Alembic | Orders API + admin |
| `docker-compose.yml` | Postgres + both apps | Local only; EasyPanel later |
