# Aprire lo store in Cursor (come chat Elmenan)

## URL produzione

- Store: **https://www.mypodsmile.com**
- API: **https://api.mypodsmile.com**

## In Cursor — browser integrato

1. `Ctrl+Shift+P` → **Simple Browser: Show**
2. Incolla: `https://www.mypodsmile.com`
3. Il tab resta nella chat/IDE e puoi riaprilo quando vuoi.

Oppure chiedi all’agente: *“apri mypodsmile”* e userà il browser MCP.

## Se il sito non carica

Il dominio deve puntare a EasyPanel:

| Record | Tipo | Valore |
|--------|------|--------|
| `www` | CNAME o A | IP / host EasyPanel |
| `api` | CNAME o A | stesso server (backend) |

In **EasyPanel → frontend → Domains** aggiungi `www.mypodsmile.com`.

Env frontend (poi **Force Rebuild**):

```env
NEXT_PUBLIC_API_URL=https://api.mypodsmile.com
NEXT_PUBLIC_DOMAIN=mypodsmile.com
FRONTEND_ORIGIN=https://www.mypodsmile.com
```

## URL temporaneo EasyPanel

Finché il DNS non è pronto, usa l’URL `*.easypanel.host` del servizio frontend — quello funziona subito dopo il deploy.