import { site } from '../content';

const bubbles = [
  { id: 'about', label: 'About', icon: '✦', size: 78, x: '12%', y: '26%', delay: '0s' },
  { id: 'achievements', label: 'Awards', icon: '★', size: 64, x: '31%', y: '62%', delay: '-2.2s' },
  { id: 'work', label: 'Work', icon: '◈', size: 88, x: '50%', y: '22%', delay: '-4.1s' },
  { id: 'skills', label: 'Skills', icon: '⌘', size: 68, x: '70%', y: '60%', delay: '-1.3s' },
  { id: 'contact', label: 'Contact', icon: '✉', size: 72, x: '88%', y: '28%', delay: '-3.4s' },
];

export default function Bubbles({ onOpen = () => {}, onPage = () => {}, active = null }) {
  return (
    <section className="bubbles" id="bubbles" aria-label="Explore sections">
      <button className="bubbles__back" type="button" onClick={() => onPage('home')}>
        <span aria-hidden="true">←</span> Back to home
      </button>

      <div className="bubbles__intro">
        <p className="eyebrow">Explore</p>
        <p className="bubbles__hint">Tap a bubble to explore — it opens right here.</p>
      </div>

      <div className="bubbles__stage">
        {bubbles.map((b) => {
          const label = site.nav.find((item) => item.href === `#${b.id}`)?.label ?? b.label;
          return (
            <button
              key={b.id}
              type="button"
              className="bubble"
              data-active={active === b.id}
              aria-label={`Open ${label}`}
              onClick={() => onOpen(b.id)}
              style={{
                '--x': b.x,
                '--y': b.y,
                '--size': `${b.size}px`,
                '--delay': b.delay,
              }}
            >
              <span className="bubble__float">
                <span className="bubble__gloss" aria-hidden="true" />
                <span className="bubble__dot" aria-hidden="true" />
                <span className="bubble__icon" aria-hidden="true">
                  {b.icon}
                </span>
                <span className="bubble__label">{label}</span>
              </span>
              <span className="bubble__tap" aria-hidden="true">
                Tap to open ↗
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
