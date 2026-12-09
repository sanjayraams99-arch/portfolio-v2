import { useEffect } from 'react';
import About from './About';
import Achievements from './Achievements';
import Work from './Work';
import Skills from './Skills';
import Contact from './Contact';
import Workshops from './Workshops';

const panels = {
  about: { title: 'About', Component: About },
  achievements: { title: 'Achievements', Component: Achievements },
  work: { title: 'Projects', Component: Work },
  skills: { title: 'Skills', Component: Skills },
  workshops: { title: 'Workshops & Training', Component: Workshops },
  contact: { title: 'Contact', Component: Contact },
};

export default function BubblePanel({ id, lastId, onClose = () => {} }) {
  useEffect(() => {
    if (!id) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [id, onClose]);

  const panel = panels[lastId] ?? null;
  const Component = panel?.Component;

  return (
    <div
      className="bubble-panel"
      data-open={Boolean(id)}
      role="dialog"
      aria-modal="true"
      aria-hidden={!id}
      aria-label={panel ? `${panel.title} details` : 'Details'}
    >
      <button
        className="bubble-panel__backdrop"
        type="button"
        aria-label="Close panel"
        tabIndex={id ? 0 : -1}
        onClick={onClose}
      />

      <div className="bubble-panel__card">
        <button
          className="bubble-panel__close"
          type="button"
          aria-label="Close panel"
          tabIndex={id ? 0 : -1}
          onClick={onClose}
        >
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <path
              d="m5 5 10 10M15 5 5 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {panel ? (
          <>
            <p className="eyebrow bubble-panel__eyebrow">{panel.title}</p>
            <div className="bubble-panel__body">
              <Component />
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
