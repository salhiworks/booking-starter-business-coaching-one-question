import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceLabel, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

const Length = ({ service }: { service: Service }) => (
  <>
    <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
    <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>
  </>
);

/** The prices, as large as prices can honestly be. A session that costs nothing is one quiet line above them. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-GB';
  const list = services.status === 'ready' ? ordered(services.data) : [];
  const free = list.filter((s) => priceTerms(s, locale).kind === 'free');
  const priced = list.filter((s) => priceTerms(s, locale).kind !== 'free');
  return (
    <section id="services" className="cost" aria-labelledby="services-title">
      <div className="cost__head">
        <h2 id="services-title" className="cost__title">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.note'] && <p className="cost__note">{values['services.note']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>I couldn’t load the prices just now.</p>
        </Notice>
      )}
      <ul role="list" className="cost__list">
        {priced.map((s) => {
          const price = priceTerms(s, locale);
          const { lead, goodFor } = splitDescription(s.description);
          return (
            <li className="fee" key={s.id}>
              <p className="fee__price" data-long={price.amount.length > 4 || undefined}>
                {price.kind === 'from' && <span className="fee__from">from </span>}
                {price.amount}
              </p>
              <div className="fee__what">
                <h3 className="fee__name">{s.name}</h3>
                <p className="fee__lead">{lead}</p>
                {goodFor && <p className="fee__for">For {goodFor[0].toLowerCase() + goodFor.slice(1)}.</p>}
              </div>
              <p className="fee__length">
                <Length service={s} />
              </p>
              <a className="fee__book" href="#book" onClick={bookLink(onBook, s.id)}>
                Book<span className="sr-only"> {s.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
      {free.map((s) => (
        <div className="try" key={s.id}>
          <p className="try__lead">{values['services.free']}</p>
          <div className="try__what">
            <h3 className="try__name">
              {s.name}, <Length service={s} />, {priceLabel(s, locale).toLowerCase()}
            </h3>
            <p>{splitDescription(s.description).lead}</p>
          </div>
          <a className="try__book" href="#book" onClick={bookLink(onBook, s.id)}>
            Book a {s.name}
          </a>
        </div>
      ))}
    </section>
  );
}
