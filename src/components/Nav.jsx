import { useEffect, useState } from 'react';
import { site } from '../content';

export default function Nav({ onNavigate = () => {}, active = null }) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function go(id) {
    setOpen(false);
    onNavigate(id);
  }

  return (
    <header className="nav" data-scrolled="false" data-open={open}>
      <div className="nav__inner">
        <a
          className="nav__brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go(null);
          }}
        >
          <span className="nav__mark" aria-hidden="true">
            {site.brand.charAt(0)}
          </span>
          <span>{site.brand}</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {site.nav
            .filter((item) => item.href !== '#top')
            .map((item) => {
              const id = item.href.replace('#', '');
              return (
                <button
                  key={id}
                  type="button"
                  className="nav__link"
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => go(id)}
                >
                  {item.label}
                </button>
              );
            })}
          <button className="btn btn--sm" type="button" onClick={() => go('contact')}>
            Let&apos;s talk
            <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
              <path
                d="M3 13 13 3m0 0H5m8 0v8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </nav>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div className="nav__mobile" id="mobile-menu" hidden={!open}>
        {site.nav
          .filter((item) => item.href !== '#top')
          .map((item) => {
            const id = item.href.replace('#', '');
            return (
              <button key={id} type="button" onClick={() => go(id)}>
                {item.label}
              </button>
            );
          })}
        <button className="btn" type="button" onClick={() => go('contact')}>
          Let&apos;s talk ↗
        </button>
      </div>
    </header>
  );
}
