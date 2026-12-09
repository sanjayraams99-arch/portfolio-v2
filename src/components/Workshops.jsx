import { workshops } from '../content';
import { useReveal } from '../useReveal';

export default function Workshops() {
  const ref = useReveal();

  return (
    <section className="section" id="workshops">
      <div className="container" ref={ref} data-reveal>
        <div className="section__head section__head--wide">
          <p className="eyebrow">{workshops.eyebrow}</p>
          <h2 className="section__title">{workshops.heading}</h2>
        </div>

        <ul className="checklist checklist--workshops">
          {workshops.items.map((item) => (
            <li key={item}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                <path
                  d="M3 8.5l3.2 3L13 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
