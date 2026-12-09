import { useState } from 'react';
import { workshops } from '../content';
import { useReveal } from '../useReveal';

export default function Workshops() {
  const ref = useReveal();
  const [active, setActive] = useState(0);
  const images = workshops.images ?? [];

  return (
    <section className="section" id="workshops">
      <div className="container" ref={ref} data-reveal>
        <div className="section__head section__head--wide">
          <p className="eyebrow">{workshops.eyebrow}</p>
          <h2 className="section__title">{workshops.heading}</h2>
        </div>

        <p className="workshop__intro">{workshops.intro}</p>

        <ul className="workshop__points">
          {workshops.points.map((point) => (
            <li key={point.title}>
              <span className="workshop__bullet" aria-hidden="true">
                ✦
              </span>
              <p>
                <strong>{point.title}:</strong> {point.text}
              </p>
            </li>
          ))}
        </ul>

        <div className="workshop__takeaway">
          <strong>Key Takeaway:</strong> {workshops.takeaway}
        </div>

        {images.length > 0 ? (
          <div className="workshop__gallery">
            <img
              key={images[active].src}
              src={images[active].src}
              alt={images[active].alt}
              loading="lazy"
              decoding="async"
            />
            {images.length > 1 ? (
              <div className="card__thumbs" role="group" aria-label="Workshop photos">
                {images.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    className={`card__thumb${i === active ? ' is-active' : ''}`}
                    aria-label={`Show photo ${i + 1} of ${images.length}`}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                  >
                    <img src={image.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
