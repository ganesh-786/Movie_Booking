/**
 * Demo theater/showtime data for the booking flow.
 * Not served by the Vizme API — kept in-repo so the movie demo works without a separate backend.
 */

const STANDARD_SHOWTIMES = [
  '10:00 AM',
  '1:15 PM',
  '4:30 PM',
  '7:45 PM',
  '10:30 PM',
]

/**
 * @typedef {{ id: string, name: string, address: string, showtimes: string[] }} Theater
 * @typedef {{ city: string, theaters: Theater[] }} CityTheaters
 * @type {CityTheaters[]}
 */
export const MOCK_THEATERS_BY_CITY = [
  {
    city: 'Mumbai',
    theaters: [
      {
        id: 'in-mum-pvr-phoenix',
        name: 'PVR Cinemas — Phoenix Palladium',
        address: 'Lower Parel, Mumbai',
        showtimes: STANDARD_SHOWTIMES,
      },
      {
        id: 'in-mum-inox-rcity',
        name: 'INOX — R City Mall',
        address: 'Ghatkopar West, Mumbai',
        showtimes: STANDARD_SHOWTIMES,
      },
    ],
  },
  {
    city: 'Delhi',
    theaters: [
      {
        id: 'in-del-pvr-select',
        name: 'PVR — Select Citywalk',
        address: 'Saket, New Delhi',
        showtimes: STANDARD_SHOWTIMES,
      },
      {
        id: 'in-del-cinepolis',
        name: 'Cinepolis — Pacific Mall',
        address: 'Tagore Garden, Delhi',
        showtimes: STANDARD_SHOWTIMES,
      },
    ],
  },
  {
    city: 'Bengaluru',
    theaters: [
      {
        id: 'in-blr-pvr-forum',
        name: 'PVR — Forum Mall',
        address: 'Koramangala, Bengaluru',
        showtimes: STANDARD_SHOWTIMES,
      },
      {
        id: 'in-blr-cinepolis',
        name: 'Cinepolis — Orion Mall',
        address: 'Dr. Rajkumar Road, Bengaluru',
        showtimes: STANDARD_SHOWTIMES,
      },
    ],
  },
]
