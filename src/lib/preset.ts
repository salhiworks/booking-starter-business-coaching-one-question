import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one video session for one client with one coach
 */
export const sitePreset = {
  id: 'business-coaching',
  label: 'Business Coaching',
  terminology: { customer: 'client', customers: 'clients', booking: 'session', bookings: 'sessions' },
  previewBusiness: {
    name: 'Sample Business',
    currency: 'EUR',
    locale: 'en-GB',
    contact: { email: 'hello@example.com', phone: '+351 21 555 0132', address: 'Online, from Lisbon' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 720,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '10:00', end: '18:00' },
    { weekday: 2, start: '10:00', end: '18:00' },
    { weekday: 3, start: '13:00', end: '21:00' },
    { weekday: 4, start: '10:00', end: '18:00' },
    { weekday: 5, start: '10:00', end: '15:00' },
    { weekday: 6, start: '10:00', end: '13:00' },
  ],
  services: [
    {
      name: 'First Call',
      description: 'We find out whether I’m any use to you. If I’m not, I’ll say so. Good for: people who’ve never talked to a coach',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'One Question, One Hour',
      description: 'You bring one question and we stay on it. Good for: the thing you keep moving to next week',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 14000,
      priceFrom: false,
    },
    {
      name: 'Ninety Minutes, One Decision',
      description: 'Your options side by side, with enough time to argue for each one. Good for: a hire, a price or an exit',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 19500,
      priceFrom: false,
    },
    {
      name: 'Follow-up Half-Hour',
      description: 'You said you’d do something. We talk about whether you did. Good for: two or three weeks after a session',
      durationMinutes: 30,
      bufferAfterMinutes: 15,
      priceCents: 7500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
