# Vizme integration (Movie Ticket Booking)

This app sends browser metrics to **your Vizme API** (`POST /api/v1/metrics`). **Charts and dashboards** are viewed in the **Vizme web app** (e.g. **Live Metrics**), logged in as the account that owns the API key.

---

## What you do after `npm install`

| Step | Action |
|------|--------|
| 1 | Copy `client/.env.example` to `client/.env`. |
| 2 | Set **`VITE_VIZME_API_KEY`** from the Vizme dashboard. |
| 3 | **Local dev:** Start the Vizme **backend** on **`http://localhost:3000`** (or set `VITE_PROXY_API_TARGET` to match). Leave **`VITE_VIZME_METRICS_URL`** unset so the app uses **`/api/v1/metrics`** on the same origin; **Vite proxies `/api/v1` only** to your backend (see `client/vite.config.js`). Restart `npm run dev` after editing `.env`. |
| 4 | **Production / different API host:** Set **`VITE_VIZME_METRICS_URL`** to the full ingest URL, or **`VITE_VIZME_API_BASE_URL`** to the API origin only. |
| 5 | (Optional) Set **`VITE_VIZME_APP_URL`** so **View metrics** opens your deployed Vizme frontend. |
| 6 | Configure Vizme API **`ALLOWED_METRICS_ORIGINS`** to include your site’s **exact origin** when the browser talks to the API **directly** (not needed for same-origin `/api` via reverse proxy). |

No API keys in `index.html`: the library is imported in `client/src/vizmeInit.js` and initialized from `VITE_*` at build time.

---

## Why a dev proxy?

If the metrics URL pointed at the wrong host/port, the browser could receive **HTML** (e.g. the SPA `index.html`) instead of JSON, causing `Unexpected token '<'` when parsing responses. Same-origin **`/api/...`** plus a **Vite proxy** forwards to the real API and avoids that class of bug in development.

---

## Where this demo wires Vizme (reference for your app)

| Location | Purpose |
|----------|---------|
| `client/src/utils/metricsEndpoint.js` | Resolves ingest URL (explicit env → base URL → same-origin `/api/v1/metrics`). |
| `client/src/vizmeInit.js` | `new Vizme({ apiKey, endpoint, autoTrack })` — RUM + batching. |
| `client/src/main.jsx` | Calls `initVizme()` before React mounts. |
| `client/src/components/Layout.jsx` | **View metrics** link → `{VITE_VIZME_APP_URL}/live-metrics`. |
| `client/src/components/MovieCard.jsx` | `data-vizme-track="movie_book_now"` on **Book now** (`entry=movie_grid`). |
| `client/src/pages/MovieDetailsPage.jsx` | Same **`movie_book_now`** on **Book tickets** (`entry=movie_details`) so ticketing KPIs include the details flow. |
| `client/src/pages/CheckoutPage.jsx` | `ticket_purchase_completed` after demo payment, with **`flush()`** so Mimir sees the event promptly. |

---

## Operations checklist

- **HTTPS** in production for this app and the Vizme API.
- Client API keys are **public** (RUM); rotate in Vizme if leaked.
- Keep `.env` out of git; inject `VITE_*` in CI for production builds.

---

## Local dev ports (typical)

| Service | URL |
|---------|-----|
| Vizme API | `http://localhost:3000` |
| Vizme frontend (dashboards) | `http://localhost:5173` |
| This app (`npm run dev` in `client/`) | Vite (often `5174` if `5173` is taken) |

If your API is not on port 3000, set **`VITE_PROXY_API_TARGET`** in `.env` to match.
