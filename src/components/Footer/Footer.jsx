import { navigation } from '../../data/navigation';
import { profile, socials } from '../../data/profile';
import Icon from '../Icon/Icon';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            {profile.name}
            <span className="text-accent">.</span>
          </a>
          <p className="footer__tagline">{profile.title} · {profile.shortLocation}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer__nav">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer__socials" aria-label="Social profiles">
          {socials.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                <Icon name={s.icon} size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>Built with React &amp; Vite</p>
      </div>
    </footer>
  );
}
