import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import { telHref } from '../lib/contact';
import type { Resource } from '../lib/resource';
import { SAMPLE_BUSINESS } from '../lib/sample';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** Contact, not an address: the email large, the phone, and the week's hours on the coach's clock. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const b = business.status === 'ready' ? business.data : null;
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="reach" aria-labelledby="visit-title">
      <div className="reach__text">
        <h2 id="visit-title" className="reach__title">
          <Emphasis text={values['visit.title']} />
        </h2>
        {b && (
          <address className="reach__lines">
            {b.contact.email && (
              <a className="reach__mail" href={`mailto:${b.contact.email}`}>
                <span className="sr-only">Email: </span>
                {b.contact.email.split('@')[0]}@<wbr />
                {b.contact.email.split('@')[1]}
              </a>
            )}
            {b.contact.phone && (
              <a className="reach__phone" href={telHref(b.contact.phone)}>
                <span className="sr-only">Phone: </span>
                {b.contact.phone}
              </a>
            )}
            {b.contact.address && <span className="contact__address">{b.contact.address}</span>}
          </address>
        )}
        {values['visit.note'] && <p className="reach__note">{values['visit.note']}</p>}
        <div className="reach__hours">
          <OpenStatus opening={opening} />
          <Hours business={business} opening={opening} onRetry={onRetry} />
        </div>
        {SAMPLE_BUSINESS && b && <p className="reach__sample">Example details: this business is fictional.</p>}
      </div>
      {photo && <Photo className="reach__photo" image={photo} sizes="(min-width: 768px) 46vw, 100vw" />}
    </section>
  );
}
