import { useState } from 'react';
import { work } from '../content';
import { useReveal } from '../useReveal';

/** Accepts a list of paths or { src, alt } objects, so content.js stays simple. */
function normaliseImages(item) {
  const raw = item.images ?? (item.image ? [item.image] : []);
  return raw.map((entry, i) =>
    typeof entry === 'string'
      ? { src: entry, alt: `${item.title} — photo ${i + 1}` }
      : entry,
  );
}

function ProjectCard({ item, index }) {
  const ref = useReveal();
  const images = normaliseImages(item);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  function toggle() {
    setOpen((v) => !v);
  }

  function onKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  }

  return (
    <article
      className={`card card--flip${open ? ' is-open' : ''}`}
      ref={ref}
      data-reveal
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${item.title} — ${open ? 'hide' : 'show'} project details`}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target.closest('button')) return;
        toggle();
      }}
      style={{ '--delay': `${index * 80}ms` }}
    >
      <div className="card__flipper">
        {/* Front: image + title. Hover or tap flips it. */}
        <div className="card__face card__face--front">
          <div className="card__media">
            {images.length > 0 ? (
              <img
                key={images[active].src}
                src={images[active].src}
                alt={images[active].alt}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="card__placeholder" aria-hidden="true">
                <span>{item.title.charAt(0)}</span>
              </div>
            )}
            <span className="card__shade" aria-hidden="true" />
          </div>

          <div className="card__front-copy">
            <div className="card__meta">
              <span>{item.category}</span>
              <span>{item.year}</span>
            </div>
            <h3 className="card__title">{item.title}</h3>
            <p className="card__tap">
              Tap to explore <span aria-hidden="true">↗</span>
            </p>
          </div>
        </div>

        {/* Back: the cool side with details and a photo switcher. */}
        <div className="card__face card__face--back">
          <div className="card__back-top">
            <span>{item.year}</span>
            <span>{item.category}</span>
          </div>

          <h3 className="card__back-title">{item.title}</h3>
          <p className="card__text">{item.description}</p>

          <ul className="tags">
            {item.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {item.link ? (
            <a
              className="card__link"
              href={item.link}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
            >
              View LinkedIn post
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
            </a>
          ) : null}

          <div className="card__gallery">
            {images.length > 0 ? (
              <>
                <img
                  key={images[active].src}
                  src={images[active].src}
                  alt={images[active].alt}
                  loading="lazy"
                  decoding="async"
                  className="card__gallery-main"
                />
                {images.length > 1 ? (
                  <div className="card__thumbs" role="group" aria-label={`${item.title} photos`}>
                    {images.map((image, i) => (
                      <button
                        key={image.src}
                        type="button"
                        className={`card__thumb${i === active ? ' is-active' : ''}`}
                        aria-label={`Show photo ${i + 1} of ${images.length}`}
                        aria-pressed={i === active}
                        onClick={(event) => {
                          event.stopPropagation();
                          setActive(i);
                        }}
                      >
                        <img src={image.src} alt="" loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                ) : null}
              </>
            ) : (
              <p className="card__noimg">No photos for this project yet.</p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="section section--flush" id="work">
      <div className="container">
        <div className="section__head section__head--wide">
          <p className="eyebrow">{work.eyebrow}</p>
          <h2 className="section__title">{work.heading}</h2>
        </div>

        <div className="cards">
          {work.items.map((item, i) => (
            <ProjectCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
