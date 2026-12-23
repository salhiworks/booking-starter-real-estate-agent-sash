/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the office',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'Odile',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the office',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'Savannah time',
  /** One booking, singular and plural, and with its article. */
  booking: 'meeting',
  bookings: 'meetings',
  aBooking: 'a meeting',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Meeting', title: 'Choose your meeting' },
    time: { label: 'Day and time', title: 'When can you come?' },
    details: { label: 'You', title: 'Who am I meeting?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid in person, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before anything begins',
  freeNote: 'Nothing to pay, nothing to sign',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask me',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only if I need to reach you about this meeting.',
  notesLabel: 'Anything I should know',
  notesHint: 'Write “video” if you’d rather not come in. Please leave out money, loans and account details.',

  /** Buttons. */
  confirmButton: 'Book this meeting',
  requestButton: 'Send my request',
  againButton: 'Book another meeting',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while Odile looks at the calendar',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'Odile',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/photo|prep/i.test(serviceName)) return 'Have your phone charged and the lamps on. We’ll walk through the rooms together.';
  if (/sell|pric/i.test(serviceName)) return 'Bring whoever is deciding with you, and any pictures of the house you have on your phone.';
  return 'Bring whoever is deciding with you, and your questions. There are no silly ones.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'sell', label: 'If you’re selling', test: /sell|pricing|listing|photo/i },
  { id: 'buy', label: 'If you’re buying', test: /buy|first-?\s?home|home question/i },
];
export const OTHER_GROUP = 'Also';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'split',
  picker: 'rows',
};
