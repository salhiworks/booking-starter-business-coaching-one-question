/**
 * This website's identity — the ONE place for its name, time zone and the placeholder contact details shown in
 * preview mode (`npm run dev` without Supabase). Everything the owner manages (services, prices, hours, real
 * contact details, text and pictures) lives in the dashboard at /admin/.
 */
export const SITE = {
  /** The business name. The dashboard's Business page overrides it once connected. */
  name: 'Ines Calloway',
  /** IANA time zone of the business. */
  timezone: 'Europe/Lisbon',
  /** Fictional contact details for preview mode only. */
  previewContact: {
    email: 'hello@inescalloway.example',
    phone: '+351 21 555 0132',
    address: 'Online, from Lisbon',
  },
};
