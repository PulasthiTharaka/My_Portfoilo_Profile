import { profile, socials } from '../../data/profile';
import useTypewriter from '../../hooks/useTypewriter';
import Icon from '../Icon/Icon';
import heroImg from '../../assets/profile/profile-hero.jpg';
import './Hero.css';

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__glow hero__glow--1" />
        <span className="hero__glow hero__glow--2" />
        <span className="hero__orbit" />
        <span className="hero__float hero__float--1">{'</>'}</span>
        <span className="hero__float hero__float--2">SQL</span>
        <span className="hero__float hero__float--3">API</span>
        <span className="hero__float hero__float--4">Azure</span>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__status">
            <span className="hero__pulse" aria-hidden="true" />
            {profile.title} at CBL Group
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__hello">Hi, I’m</span>{' '}
            <span className="hero__name">{profile.name}</span>
          </h1>

          <p className="hero__role">
            <span className="visually-hidden">{profile.roles.join(', ')}</span>
            <span aria-hidden="true">
              <span className="hero__role-prefix">&gt;</span> {typed}
              <span className="hero__caret" />
            </span>
          </p>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__ctas">
            <a href="#projects" className="btn btn--primary">
              View Projects
              <Icon name="arrowRight" size={18} />
            </a>
            <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn--ghost">
              <Icon name="download" size={18} />
              Download CV
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Icon name="mail" size={18} />
              Contact Me
            </a>
          </div>

          <ul className="hero__socials" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  className="icon-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                >
                  <Icon name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src={heroImg}
              alt={`Portrait of ${profile.name}`}
              className="hero__photo"
              width="900"
              height="1200"
              fetchPriority="high"
            />
          </div>

          <div className="hero__badge hero__badge--top">
            <span className="hero__badge-icon">
              <Icon name="briefcase" size={18} />
            </span>
            <span>
              <strong>4+ years</strong>
              <small>Enterprise software</small>
            </span>
          </div>

          <div className="hero__badge hero__badge--bottom">
            <span className="hero__badge-icon">
              <Icon name="database" size={18} />
            </span>
            <span>
              <strong>APIs &amp; SQL</strong>
              <small>PostgreSQL · MSSQL · MySQL</small>
            </span>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to the About section">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </a>
    </section>
  );
}
