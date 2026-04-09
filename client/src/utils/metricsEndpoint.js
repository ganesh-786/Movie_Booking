/**
 * Resolves the Vizme metrics ingest URL for browser fetch().
 *
 * Priority:
 * 1. VITE_VIZME_METRICS_URL — full URL (required when API is on another host in production).
 * 2. VITE_VIZME_API_BASE_URL — origin only; path /api/v1/metrics is appended.
 * 3. Same-origin relative /api/v1/metrics — use with Vite dev proxy (see vite.config.js).
 */
export function resolveMetricsEndpoint() {
  const explicit = import.meta.env.VITE_VIZME_METRICS_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, '');
  }

  const base = import.meta.env.VITE_VIZME_API_BASE_URL?.trim();
  if (base) {
    return `${base.replace(/\/$/, '')}/api/v1/metrics`;
  }

  return '/api/v1/metrics';
}
