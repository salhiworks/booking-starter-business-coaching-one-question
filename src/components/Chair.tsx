import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** How it works by video: one empty chair, the whole width of the page, and three plain sentences. */
export function Chair({ values }: { values: SiteValues }) {
  const photo = values['chair.photo'];
  return (
    <section id="chair" className="chair" aria-labelledby="chair-title">
      {photo && <Photo className="chair__photo" image={photo} sizes="(max-width: 767px) 190vw, 100vw" />}
      <h2 id="chair-title" className="chair__title">
        <Emphasis text={values['chair.title']} />
      </h2>
      {values['chair.text'] && <p className="chair__text">{values['chair.text']}</p>}
    </section>
  );
}
