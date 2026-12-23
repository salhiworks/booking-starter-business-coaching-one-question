import type { SiteValues } from './content';

/**
 * The page's sections, in order. The menu and the footer print each section's own heading, so an edited
 * heading changes the menu with it.
 */
export const NAV = [
  { href: '#hour', field: 'hour.title' },
  { href: '#services', field: 'services.title' },
  { href: '#letter', field: 'letter.title' },
  { href: '#time', field: 'time.title' },
  { href: '#what-if', field: 'if.title' },
  { href: '#visit', field: 'visit.title' },
] as const satisfies readonly { href: string; field: keyof SiteValues }[];

/** "What if" is only the start of a question: in a list it needs its question mark. */
export const navLabel = (values: SiteValues, field: (typeof NAV)[number]['field']): string => {
  const text = String(values[field]).replace(/\*/g, '').trim();
  return /[?.!…]$/.test(text) ? text : `${text}…?`;
};
