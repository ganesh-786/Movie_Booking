/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Required in production: API key from Vizme (Sites / API keys). */
  readonly VITE_VIZME_API_KEY?: string;
  /** Full ingest URL, e.g. https://api.example.com/api/v1/metrics */
  readonly VITE_VIZME_METRICS_URL?: string;
  /** API origin only; metrics path /api/v1/metrics is appended (alternative to VITE_VIZME_METRICS_URL). */
  readonly VITE_VIZME_API_BASE_URL?: string;
  /** Base URL of the Vizme web app (for “View metrics” link). */
  readonly VITE_VIZME_APP_URL?: string;
  /** Vite dev only: where to proxy /api (default http://localhost:3000). */
  readonly VITE_PROXY_API_TARGET?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** Set by src/vizmeInit.js when VITE_VIZME_API_KEY is present. */
interface Window {
  vizme?: {
    increment?: (name: string, value?: number, labels?: Record<string, unknown>) => unknown;
  };
}
