import { useEffect, useState } from 'react';
import { site } from '../content';

export default function Nav({ page, onPage = () => {} }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function go(next, panel = null) {
    setOpen(false);
    onPage(next, panel);
  }

  return (
    <header className="nav" data-scrolled="false" data-open={open}>
      <div className="nav__inner">
        <a
          className="nav__brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
        >
          <span className="nav__mark" aria-hidden="true">
            {site.brand.charAt(0)}
          </span>
          <span>{site.brand}</span>
        </a>

        <nav className="nav__links" aria-label="Main">
          <button
            type="button"
            className="nav__link"
            aria-current={page === 'home' ? 'page' : undefined}
            onClick={() => go('home')}
          >
            Home
          </button>
          <button
            type="button"
            className="nav__link"
            aria-current={page === 'explore' ? 'page' : undefined}
            onClick={() => go('explore')}
          >
            Explore
          </button>
          <button className="btn btn--sm" type="button" onClick={() => go('explore', 'contact')}>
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
        <button type="button" onClick={() => go('home')}>
          Home
        </button>
        <button type="button" onClick={() => go('explore')}>
          Explore
        </button>
        <button className="btn" type="button" onClick={() => go('explore', 'contact')}>
          Let&apos;s talk ↗
        </button>
      </div>
    </header>
  );
}
