import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What happens in a session, large; what it isn't, small. The tall picture runs down into the prices. */
export function Hour({ values }: { values: SiteValues }) {
  const photo = values['hour.photo'];
  return (
    <section id="hour" className="hour" aria-labelledby="hour-title">
      <h2 id="hour-title" className="hour__title">
        <Emphasis text={values['hour.title']} />
      </h2>
      <ul role="list" className="hour__lines">
        {values['hour.lines'].map((line, i) => (
          <li key={`${i}-${line.text}`}>{line.text}</li>
        ))}
      </ul>
      {values['hour.not'] && <p className="hour__not">{values['hour.not']}</p>}
      {photo && <Photo className="hour__photo" image={photo} sizes="(min-width: 768px) 38vw, 82vw" />}
    </section>
  );
}
