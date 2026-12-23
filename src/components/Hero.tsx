import { useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Ask } from '../lib/questions';
import { noteFor } from '../lib/questions';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Question } from './Question';

interface HeroProps {
  values: SiteValues;
  asks: Ask[];
  /** Which question is being asked, and how to ask another. */
  at: number;
  onAt: (index: number) => void;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/**
 * The first screen: one question, as large as the screen allows. "Ask me another" wipes it away from the bottom
 * edge, with a black bar in front; the old question stays underneath until the new one has covered it.
 */
export function Hero({ values, asks, at, onAt, services, business, onBook }: HeroProps) {
  const [turn, setTurn] = useState<{ from: number; n: number } | null>(null);
  const [said, setSaid] = useState('');
  const locale = business?.locale ?? 'en-GB';
  const now = asks[at] ?? asks[0];
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;

  const another = () => {
    const next = (at + 1) % asks.length;
    setTurn((was) => ({ from: at, n: (was?.n ?? 0) + 1 }));
    onAt(next);
    setSaid(asks[next].ask);
  };

  const old = turn ? asks[turn.from] : null;
  return (
    <section id="top" className="ask" aria-labelledby="hero-title">
      <div className="ask__field">
        {old && (
          <div className="ask__page ask__page--old" aria-hidden="true" key={`old-${turn?.n}`}>
            <Question className="ask__question" text={old.ask} />
          </div>
        )}
        <div className={`ask__wipe${turn ? ' is-turning' : ''}`} key={turn?.n ?? 0} onAnimationEnd={(e) => e.target === e.currentTarget && setTurn((was) => (was ? { ...was, from: -1 } : was))}>
          <div className="ask__clip">
            <div className="ask__page">
              <Question as="h1" id="hero-title" className="ask__question" text={now.ask} />
            </div>
          </div>
        </div>
      </div>
      <div className="ask__foot">
        <a className="ask__book" href="#book" onClick={bookLink(onBook, service?.id, noteFor(now.ask))}>
          <span className="ask__cta">{values['hero.cta']}</span>
          {service && (
            <span className="ask__terms">
              <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
              <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale)}
            </span>
          )}
        </a>
        <p className="ask__when" key={at}>
          {now.when}
        </p>
        {asks.length > 1 && (
          <button type="button" className="ask__next" onClick={another}>
            {values['hero.next']}
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
              <path d="M12 21V4M4.5 11.5 12 4l7.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        )}
      </div>
      <p className="sr-only" role="status">
        {said}
      </p>
    </section>
  );
}
