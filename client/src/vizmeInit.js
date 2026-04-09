import Vizme from '@ganesh-40/vizme';
import { resolveMetricsEndpoint } from './utils/metricsEndpoint.js';

/**
 * Browser RUM: sends metrics to your Vizme API. Visualization is in the Vizme app
 * (Live Metrics / Grafana), not inside this demo.
 */
export function initVizme() {
  const apiKey = import.meta.env.VITE_VIZME_API_KEY?.trim();
  const endpoint = resolveMetricsEndpoint();

  if (!apiKey) {
    if (import.meta.env.DEV) {
      console.warn(
        '[Vizme] Missing VITE_VIZME_API_KEY. Copy .env.example to .env and add your key.'
      );
    }
    return null;
  }

  const client = new Vizme({
    apiKey,
    endpoint,
    autoTrack: true,
    autoInteractions: false,
  });

  if (typeof window !== 'undefined') {
    window.vizme = client;
  }

  return client;
}
