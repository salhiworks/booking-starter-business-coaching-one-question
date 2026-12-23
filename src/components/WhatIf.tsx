import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** The last doubts. "What if" is said once, very large, and stays while every ending goes past it. */
export function WhatIf({ values }: { values: SiteValues }) {
  const title = values['if.title'];
  return (
    <section id="what-if" className="doubts" aria-labelledby="if-title">
      <h2 id="if-title" className="doubts__title">
        <Emphasis text={title} />
      </h2>
      <ul role="list" className="doubts__list">
        {values['if.items'].map((item, i) => (
          <li key={`${i}-${item.doubt}`}>
            <h3 className="doubts__doubt">
              <span className="sr-only">{title} </span>
              {item.doubt}
            </h3>
            <p className="doubts__answer">{item.answer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
