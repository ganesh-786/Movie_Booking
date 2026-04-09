import { MOCK_THEATERS_BY_CITY } from '../mocks/theatersData.js'

/**
 * Demo: theaters are loaded from in-repo mocks (no Movie_ticketBooking backend in this repo).
 * Vizme proxy targets only /api/v1 — do not use /api/theaters against the metrics API.
 */
export async function fetchTheaters() {
  await new Promise((r) => setTimeout(r, 120))
  return MOCK_THEATERS_BY_CITY
}
