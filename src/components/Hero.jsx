import { hero, site } from '../content';
import { useReveal } from '../useReveal';
import { gmailLink } from '../mail';
import { downloadFile } from '../download';

const focusItems = [
  { label: 'Design', tone: 'planet-dot--cyan' },
  { label: 'Analysis', tone: 'planet-dot--pink' },
  { label: 'Build', tone: 'planet-dot--violet' },
];

function Icon({ name, viewBox = '0 0 24 24' }) {
  return (
    <svg viewBox={viewBox} width="18" height="18" aria-hidden="true">
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}

export default function Hero({ onPage = () => {} }) {
  const ref = useReveal();

  return (
    <section className="hero hero--planet" id="top">
      <div className="container hero__shell" ref={ref} data-reveal>
        <div className="planet-tabs" aria-hidden="true">
          <span className="planet-tab planet-tab--active">Projects</span>
          <span className="planet-tab">Achievements</span>
        </div>

        <div className="planet-stage">
          <div className="planet-copy">
            <p className="planet-eyebrow">{site.availability}</p>
            <h1 className="planet-headline">
              {hero.display.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="planet-tagline">{hero.tagline}</p>
            <p className="planet-ident">
              {site.name} <span aria-hidden="true">·</span> {site.role}
            </p>
          </div>

          <div className="planet-art">
            <span className="planet-word" aria-hidden="true">{hero.wordmark}</span>
            <span className="planet-ring planet-ring--outer" aria-hidden="true" />
            <span className="planet-ring planet-ring--inner" aria-hidden="true" />

            <button
              className="planet-core-button"
              type="button"
              aria-label="Go to the Explore page"
              onClick={() => onPage('explore')}
            >
              <span className="planet-core-cue" aria-hidden="true">
                Tap to explore ↗
              </span>
              <svg className="planet-core" viewBox="0 0 400 400" aria-hidden="true">
              <defs>
                <linearGradient id="planet-blade" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.6" />
                </linearGradient>
                <radialGradient id="planet-glow" cx="50%" cy="42%" r="60%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="60%" stopColor="#f5d0fe" />
                  <stop offset="100%" stopColor="#a855f7" />
                </radialGradient>
                <path
                  id="planet-blade-shape"
                  d="M200 72 L236 150 L200 180 L164 150 Z"
                  fill="url(#planet-blade)"
                />
              </defs>

              <g className="planet-core__blades">
                {Array.from({ length: 8 }, (_, i) => (
                  <use key={i} href="#planet-blade-shape" transform={`rotate(${i * 45} 200 200)`} />
                ))}
              </g>

              <circle cx="200" cy="200" r="54" fill="#2a0a4a" opacity="0.9" />
              <circle cx="200" cy="200" r="42" fill="url(#planet-glow)" />
              <circle cx="200" cy="200" r="16" fill="#150a2e" />
              <circle cx="200" cy="200" r="6" fill="#ffffff" />
              <circle
                cx="200"
                cy="200"
                r="150"
                fill="none"
                stroke="rgba(255,255,255,0.38)"
                strokeWidth="1"
                strokeDasharray="4 9"
              />
              </svg>
            </button>

            <span className="planet-chip planet-chip--1" aria-hidden="true">CAD</span>
            <span className="planet-chip planet-chip--2" aria-hidden="true">FEA</span>
            <span className="planet-chip planet-chip--3" aria-hidden="true">CAM</span>
          </div>

          <aside className="planet-panel">
            <p className="planet-panel__label">Choose your focus</p>
            <div className="planet-dots">
              {focusItems.map((item) => (
                <span key={item.label} className={`planet-dot ${item.tone}`} title={item.label} />
              ))}
            </div>
            <p className="planet-panel__caption">{focusItems.map((item) => item.label).join(' · ')}</p>
            <div className="planet-pills">
              <span>CAD</span>
              <span>CAM</span>
              <span>CAE</span>
            </div>
          </aside>
        </div>

        <div className="planet-bottom">
          <div className="planet-socials">
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin-icon" />
            </a>
            <a href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github-icon" viewBox="0 0 19 19" />
            </a>
            <a
              href={gmailLink(site.email)}
              target="_blank"
              rel="noreferrer"
              aria-label="Email"
            >
              <Icon name="mail-icon" />
            </a>
          </div>

          <button className="planet-scroll" type="button" onClick={() => onPage('explore')}>
            <span aria-hidden="true" />
            Scroll to explore
            <span aria-hidden="true" />
          </button>

          <button
            className="planet-resume"
            type="button"
            onClick={() => downloadFile(site.resume, 'Sanjay_Raam_C_Resume.pdf')}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Download résumé
          </button>
        </div>
      </div>
    </section>
  );
}
