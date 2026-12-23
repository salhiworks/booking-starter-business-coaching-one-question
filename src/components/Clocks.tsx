import { useState } from 'react';
import { addDays, deviceTimeZone, formatClockTime, todayInTimeZone, weekdayOf } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import { cityOf, clockIn, offsetOf, useMinute, weekdayIn } from '../lib/clock';
import type { SiteValues } from '../lib/content';
import { weekdayName } from '../lib/hours';
import { SITE } from '../site.config';
import { Emphasis } from './Emphasis';

/** Somewhere else to look at, west to east. The visitor's own zone always comes first. */
const PLACES = [
  'America/Los_Angeles', 'America/New_York', 'America/Sao_Paulo', 'Europe/London', 'Europe/Berlin', 'Africa/Casablanca', 'Africa/Nairobi',
  'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney',
];

const toMinutes = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const toClock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** The next open day's hours on the coach's clock, and the same hours on the visitor's. */
function useHoursThere(business: Business | null, there: string, now: Date) {
  if (!business) return null;
  const today = todayInTimeZone(business.timezone, now);
  for (let i = 0; i < 7; i++) {
    const date = addDays(today, i);
    const day = business.openingHours.filter((h) => h.weekday === weekdayOf(date)).sort((a, b) => a.start.localeCompare(b.start));
    if (!day.length) continue;
    const [start, end] = [toMinutes(day[0].start), toMinutes(day[day.length - 1].end)];
    const noon = new Date(`${date}T12:00:00Z`);
    const ahead = offsetOf(there, noon) - offsetOf(business.timezone, noon);
    const at = (m: number) => {
      const t = m + ahead;
      const wrapped = ((t % 1440) + 1440) % 1440;
      return { clock: formatClockTime(toClock(wrapped), business.locale), day: t < 0 ? -1 : t >= 1440 ? 1 : 0 };
    };
    return {
      weekday: weekdayName(weekdayOf(date), business.locale),
      from: formatClockTime(day[0].start, business.locale),
      to: formatClockTime(day[day.length - 1].end, business.locale),
      thereFrom: at(start),
      thereTo: at(end),
      ahead,
    };
  }
  return null;
}

/** Two clocks side by side, both telling the truth: hers, and the visitor's (or anywhere they choose). */
export function Clocks({ values, business }: { values: SiteValues; business: Business | null }) {
  const now = useMinute();
  const here = business?.timezone ?? SITE.timezone;
  const locale = business?.locale ?? 'en-GB';
  const device = deviceTimeZone() ?? here;
  const [there, setThere] = useState(device);
  const hours = useHoursThere(business, there, now);
  const city = there === 'UTC' || there === 'Etc/UTC' ? 'UTC' : cityOf(there);
  const next = (d: number) => (d === 1 ? ' the next day' : d === -1 ? ' the day before' : '');
  return (
    <section id="time" className="clocks" aria-labelledby="time-title">
      <div className="clock clock--here">
        <h2 id="time-title" className="clock__title">
          <Emphasis text={values['time.title']} />
        </h2>
        <p className="clock__face">
          <time>{clockIn(here, now, locale)}</time>
        </p>
        <p className="clock__where">
          {weekdayIn(here, now, locale)} in {cityOf(here)}, where I am.
        </p>
        {hours && (
          <p className="clock__hours">
            On {hours.weekday} I work from {hours.from} to {hours.to}.
          </p>
        )}
      </div>
      <div className="clock clock--there">
        <label className="clock__pick">
          <span>And you’re in</span>
          <select value={there} onChange={(e) => setThere(e.target.value)}>
            <option value={device}>{device === 'UTC' || device === 'Etc/UTC' ? 'UTC' : cityOf(device)}</option>
            {PLACES.filter((z) => z !== device && z !== here).map((z) => (
              <option value={z} key={z}>
                {cityOf(z) === 'Kolkata' ? 'Mumbai' : cityOf(z)}
              </option>
            ))}
            {device !== here && <option value={here}>{cityOf(here)}</option>}
          </select>
        </label>
        <p className="clock__face">
          <time>{clockIn(there, now, locale)}</time>
        </p>
        <p className="clock__where">
          {hours && hours.ahead === 0 ? 'The same as mine. That makes this easy.' : `${weekdayIn(there, now, locale)} in ${city === 'Kolkata' ? 'Mumbai' : city}, where you are.`}
        </p>
        {hours && hours.ahead !== 0 && (
          <p className="clock__hours">
            For you that’s {hours.thereFrom.clock}
            {next(hours.thereFrom.day)} to {hours.thereTo.clock}
            {hours.thereTo.day !== hours.thereFrom.day ? next(hours.thereTo.day) : ''}.
          </p>
        )}
        {values['time.note'] && <p className="clock__note">{values['time.note']}</p>}
      </div>
    </section>
  );
}
