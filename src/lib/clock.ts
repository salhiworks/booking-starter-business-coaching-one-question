import { useEffect, useState } from 'react';
import { deviceTimeZone } from '@profitstudio/booking-engine';

/** The present moment, renewed as each minute turns. */
export function useMinute(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer = 0;
    const next = () => {
      timer = window.setTimeout(() => {
        setNow(new Date());
        next();
      }, 60_000 - (Date.now() % 60_000) + 20);
    };
    next();
    return () => window.clearTimeout(timer);
  }, []);
  return now;
}

/** "Europe/Lisbon" → "Lisbon", "America/New_York" → "New York". */
export const cityOf = (zone: string): string => (zone.split('/').pop() ?? zone).replace(/_/g, ' ');

/** "15:20" (or "3:20 pm" where the locale says so). */
export const clockIn = (zone: string, now: Date, locale: string): string =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now);

export const weekdayIn = (zone: string, now: Date, locale: string): string => new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: zone }).format(now);

/** Minutes the zone is ahead of UTC at that moment. */
export function offsetOf(zone: string, at: Date): number {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(at).map((x) => [x.type, x.value]),
  );
  return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - Math.floor(at.getTime() / 60_000) * 60_000) / 60_000);
}

/** "Your clock is 5 hours behind it" for a visitor in another zone, today; '' where the clocks agree. */
export function clockApart(zone: string): string {
  const now = new Date();
  const ahead = offsetOf(deviceTimeZone() ?? zone, now) - offsetOf(zone, now);
  if (!ahead) return '';
  const [h, m] = [Math.floor(Math.abs(ahead) / 60), Math.abs(ahead) % 60];
  const length = [h && `${h}\u00a0${h === 1 ? 'hour' : 'hours'}`, m && `${m}\u00a0minutes`].filter(Boolean).join(' ');
  return `Your clock is ${length} ${ahead > 0 ? 'ahead of' : 'behind'} it today`;
}
