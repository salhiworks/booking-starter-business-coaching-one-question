import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** Who is asking: one large picture, and a letter that starts on its empty wall and runs down onto the page. */
export function Letter({ values }: { values: SiteValues }) {
  const photo = values['letter.photo'];
  return (
    <section id="letter" className={`letter${photo ? '' : ' letter--plain'}`} aria-labelledby="letter-title">
      {photo && <Photo className="letter__photo" image={photo} sizes="100vw" small={{ key: '/photos/ines-tall-800.webp', media: '(max-width: 767px)', sizes: '100vw' }} />}
      <div className="letter__sheet">
        <h2 id="letter-title" className="letter__title">
          <Emphasis text={values['letter.title']} />
        </h2>
        {values['letter.text']
          .split(/\n\s*\n/)
          .filter((p) => p.trim())
          .map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        {values['letter.sign'] && <p className="letter__sign">{values['letter.sign']}</p>}
      </div>
    </section>
  );
}
