import { cityOf, clockApart } from '../lib/clock';
import { SITE } from '../site.config';

const APART = clockApart(SITE.timezone);

/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the call',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'Ines',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'Ines',
  /** Finishes "Times shown in Western European Time, …". */
  zone: `the time in ${cityOf(SITE.timezone)}${APART && `. ${APART}`}`,
  /** One booking, singular and plural, and with its article. */
  booking: 'session',
  bookings: 'sessions',
  aBooking: 'a session',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Session', title: 'How long do you want?' },
    time: { label: 'Day and time', title: 'When?' },
    details: { label: 'You', title: 'And who’s asking?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'By invoice afterwards, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before we begin',
  freeNote: 'Nothing to pay',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask me',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only used if the video link fails.',
  notesLabel: 'Your question',
  notesHint: 'One line is plenty. Leave out names, figures and anything confidential.',

  /** Buttons. */
  confirmButton: 'Confirm my session',
  requestButton: 'Send my request',
  againButton: 'Book another session',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while Ines looks at the diary',
  /** Under the question beside the booking: one was pressed, or none. */
  brought: 'It’s in your note already. You can still change it there.',
  notBrought: 'Not sure which one? It’s usually the one you’d rather not be asked.',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'Ines',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(_serviceName: string, pending: boolean): string {
  return pending
    ? 'Until it’s confirmed, this is a request, not a confirmed time.'
    : 'Ines emails you the video link before you start. Until then you only need a chair and a door that shuts.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'split',
  picker: 'rows',
};
