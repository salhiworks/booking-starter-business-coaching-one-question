/**
 * The three surfaces the owner's accent colour has to work on (src/lib/accent.ts measures it at run time):
 * the darkest PALE surface that carries small accent text, the DARK surface that carries it, and the two
 * text colours a filled accent field may carry (the more readable one is used).
 */
export const PALETTE = {
  pale: '#ffffff',
  dark: '#15110f',
  onAccent: ['#15110f', '#ffffff'],
} as const;
