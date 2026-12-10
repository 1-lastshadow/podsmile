# Scope — Iasoonic COD storefront

## Brand

| Item | Value |
|---|---|
| Brand | **Iasoonic** |
| Domain | `iasoonic.com` (www + apex) |
| API | `api.iasoonic.com` |
| Hero SKU | Ultrasonic cleaner pod for aligners / retainers / night guards + tablets refill |

Do not reuse names, pixels, domains, copy, or credentials from any other store.

## Market (locked)

**UAE — Dubai primary**

| Item | Value |
|---|---|
| Primary country | United Arab Emirates (AE) |
| Currency | AED (2 decimal places) |
| Accepted phone regions | AE (`+971`) primary · also KW (`+965`) · SA (`+966`) |
| Payment | Cash on delivery (COD) only |
| Shipping copy | Free delivery across the UAE · 1–3 business days |
| Language | English storefront (RTL not in v1) |

## COD rules

1. Checkout: full name, phone (GCC), emirate, area, address, optional notes, quantity.
2. No card gateway in v1.
3. Status: `new` → `confirmed` → `shipped` → `delivered` | `cancelled` | `returned`.
4. Soft duplicate flag: same phone + product within 6h.
5. Admin via `X-Admin-Key`.

## Non-goals (v1)

- Multi-currency / multi-warehouse
- Subscriptions
- Customer accounts
- Full CMS / blog
- Arabic RTL UI
- Card payments
- Cloning another brand’s schema, pixels, media, or env secrets

## Creative note

Product photography is original for Iasoonic. Do not republish third-party brand assets.
