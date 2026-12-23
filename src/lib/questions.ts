import type { SiteValues } from './content';
import { plainText } from './text';

export interface Ask {
  ask: string;
  when: string;
}

/** Every question the page asks, the first screen's first. */
export function questions(values: SiteValues): Ask[] {
  return [
    { ask: plainText(values['hero.title']), when: values['hero.when'] },
    ...values['hero.more'].filter((q) => q.ask.trim()).map((q) => ({ ask: plainText(q.ask), when: q.when })),
  ];
}

/** What the booking note starts with when a question is brought. */
export const noteFor = (ask: string): string => ask;
