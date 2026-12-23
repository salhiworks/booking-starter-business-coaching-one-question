import { useEffect, useRef, useState } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import { cityOf, clockIn, useMinute } from '../lib/clock';
import { telHref } from '../lib/contact';
import type { SiteValues } from '../lib/content';
import { useModalDialog } from '../lib/dialog';
import { NAV, navLabel } from '../lib/nav';
import { useHeader } from '../lib/useHeader';
import { SITE } from '../site.config';

interface HeaderProps {
  values: SiteValues;
  business: Business | null;
  /** The question on the first screen: a new one starts the silence again. */
  asking: number;
  onBook: StartBooking;
}

const SILENCE = 9000;

/** Name, the time in Lisbon, Menu and Book. The menu is the page's own questions, as large as they fit. */
export function Header({ values, business, asking, onBook }: HeaderProps) {
  const { scrolled, open, setOpen } = useHeader();
  const now = useMinute();
  const zone = business?.timezone ?? SITE.timezone;
  const locale = business?.locale ?? 'en-GB';
  const logo = values['brand.logo'];
  const menu = useRef<HTMLDialogElement>(null);
  useModalDialog(menu, open, () => setOpen(false));

  // Somebody who stays with a question for a while is told there is no hurry.
  const [quietOn, setQuietOn] = useState(-1);
  useEffect(() => {
    const timer = window.setTimeout(() => setQuietOn(asking), SILENCE);
    return () => window.clearTimeout(timer);
  }, [asking]);
  const patient = !scrolled && quietOn === asking;

  const goTo = (href: string) => {
    setOpen(false);
    // After the menu has closed: the page behind it can scroll again.
    window.setTimeout(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.querySelector(href)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(history.state, '', href);
    }, 30);
  };

  const phone = business?.contact.phone;
  const email = business?.contact.email;
  return (
    <header className={`top${scrolled ? ' is-scrolled' : ''}`}>
      <a className="top__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <p className="top__trade">{values['brand.trade']}</p>
      <p className="top__time">
        {values['hero.patient'] && (
          <span className="top__patient" data-on={patient} aria-hidden="true">
            {values['hero.patient']}
          </span>
        )}
        It’s <time>{clockIn(zone, now, locale)}</time> in {cityOf(zone)}.
      </p>
      <button type="button" className="top__menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        Menu
      </button>
      <a className="top__book" href="#book" onClick={bookLink(onBook)}>
        Book
      </a>

      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu__bar">
          <span className="top__name">{values['brand.wordmark']}</span>
          <button type="button" className="top__menu" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <nav aria-label="Sections">
          <ul role="list" className="menu__list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(item.href);
                  }}
                >
                  {navLabel(values, item.field)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <a
            className="menu__book"
            href="#book"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              window.setTimeout(() => onBook(null), 30);
            }}
          >
            Book a session
          </a>
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {phone && <a href={telHref(phone)}>{phone}</a>}
        </div>
      </dialog>
    </header>
  );
}
