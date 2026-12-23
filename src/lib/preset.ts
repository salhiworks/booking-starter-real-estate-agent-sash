import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one meeting with one agent, at the office or by video. Never a viewing: nobody books a
 * time at a property on this page. The buffer after a meeting is for writing up the notes.
 * WHAT A PRICE IS HERE: the price of the meeting itself. All of them are free in the sample. Commission is a
 * separate written agreement and has nothing to do with the booking.
 * Descriptions say what a meeting COVERS. They never promise a price, a time to sell or a result.
 */
export const sitePreset = {
  id: 'real-estate-agent',
  label: 'Real Estate Agent',
  terminology: { customer: 'client', customers: 'clients', booking: 'meeting', bookings: 'meetings' },
  previewBusiness: {
    name: 'Sample Real Estate Agent',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(912) 555-0121', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 180,
    maxAdvanceDays: 60,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // One late day for people who work, and a Saturday.
  workingHours: [
    { weekday: 1, start: '09:00', end: '17:00' },
    { weekday: 2, start: '09:00', end: '17:00' },
    { weekday: 3, start: '12:00', end: '19:00' },
    { weekday: 4, start: '09:00', end: '17:00' },
    { weekday: 6, start: '10:00', end: '15:00' },
  ],
  services: [
    {
      name: 'Seller’s First Meeting',
      description: 'Your house from memory, room by room. We write the list: fix, leave, stop apologizing for. Good for: selling your first house',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Pricing Conversation',
      description: 'What pulls a price up or down on your street, and what nobody can know yet. Good for: anyone about to pick a number',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Listing Photos Prep Call',
      description: 'By video. You carry the phone, I say what to move. Good for: the week before photos',
      durationMinutes: 30,
      bufferAfterMinutes: 0,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Buyer’s First Meeting',
      description: 'How you live, what you can’t stand, and which streets to walk first. Good for: the first weeks of looking',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'First-Home Question Hour',
      description: 'Offers, inspections, closing day, keys. Everything you’ve been too embarrassed to ask. Good for: people who have never bought a house',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;
