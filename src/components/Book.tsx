import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Ask } from '../lib/questions';
import { noteFor } from '../lib/questions';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';

interface BookProps {
  values: SiteValues;
  asks: Ask[];
  /** The question left on the first screen. */
  at: number;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/** #book: every question of the first screen again, this time as a list. Pressing one brings it into the booking. */
export function Book({ values, asks, at, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  return (
    <section id="book" className="bring" aria-labelledby="book-title">
      <div className="bring__head">
        <h2 id="book-title" className="bring__title">
          <Emphasis text={values['book.title']} />
        </h2>
        {ready && values['book.intro'] && <p className="bring__intro">{values['book.intro']}</p>}
      </div>
      {ready ? (
        <>
          <ul role="list" className="bring__list">
            {asks.map((q, i) => (
              <li key={q.ask}>
                <a className="bring__one" href="#book" data-last={i === at || undefined} onClick={bookLink(onBook, service?.id, noteFor(q.ask))}>
                  <span className="sr-only">Book with the question: </span>
                  <span className="bring__ask">{q.ask}</span>
                  {q.when && <span className="bring__when">{q.when}</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="bring__foot">
            <a className="bring__own" href="#book" onClick={bookLink(onBook, service?.id)}>
              {values['book.own']}
            </a>
            {last && <p className="bring__last">{last.text}</p>}
          </div>
        </>
      ) : (
        <div className="bring__off">
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        </div>
      )}
    </section>
  );
}
