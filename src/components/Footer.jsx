import { footer, site } from '../content';
import { gmailLink } from '../mail';
import { downloadFile } from '../download';

const socials = [
  { key: 'github', label: 'GitHub', icon: 'github-icon', viewBox: '0 0 19 19' },
  { key: 'linkedin', label: 'LinkedIn', icon: 'linkedin-icon' },
].filter((s) => site.links[s.key]);

function Icon({ name, viewBox = '0 0 24 24' }) {
  return (
    <svg viewBox={viewBox} width="16" height="16" aria-hidden="true">
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="nav__mark" aria-hidden="true">
            {site.brand.charAt(0)}
          </span>
          <div>
            <p className="footer__name">{site.name}</p>
            <p className="footer__role">{site.role}</p>
          </div>
        </div>

        <ul className="footer__links">
          {socials.map((s) => (
            <li key={s.key}>
              <a href={site.links[s.key]} target="_blank" rel="noreferrer noopener">
                <Icon name={s.icon} viewBox={s.viewBox} />
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={gmailLink(site.email)} target="_blank" rel="noreferrer">
              <Icon name="mail-icon" />
              Email
            </a>
          </li>
          <li>
            <button
              className="footer__download"
              type="button"
              onClick={() => downloadFile(site.resume, 'Sanjay_Raam_C_Resume.pdf')}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path
                  d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Résumé
            </button>
          </li>
        </ul>
      </div>

      <div className="container footer__base">
        <p>
          © {YEAR} {site.name}. All rights reserved.
        </p>
        <p>{footer.note}</p>
      </div>
    </footer>
  );
}
