import { profile, socials } from '../../data/profile';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import aboutImg from '../../assets/profile/profile-about.jpg';
import './About.css';

const medium = socials.find((s) => s.id === 'medium');

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__inner">
        <Reveal className="about__media">
          <div className="about__photo-wrap">
            <img
              src={aboutImg}
              alt={`${profile.name} smiling, side profile`}
              className="about__photo"
              width="900"
              height="1200"
              loading="lazy"
            />
          </div>
          <div className="about__card">
            <span className="about__card-label">Currently</span>
            <strong>{profile.title}</strong>
            <span>{profile.company}</span>
          </div>
        </Reveal>

        <div className="about__body">
          <SectionHeading
            id="about-title"
            eyebrow="About me"
            title={
              <>
                Engineering reliable systems for <span className="text-gradient">high-volume operations</span>
              </>
            }
          />

          <Reveal as="p" className="about__text" delay={80}>
            {profile.about}
          </Reveal>

          <Reveal className="about__ai" delay={110}>
            <span className="about__ai-icon" aria-hidden="true">
              <Icon name="sparkle" size={20} />
            </span>
            <div>
              <p className="about__ai-title">{profile.aiWorkflow.title}</p>
              <p className="about__ai-text">{profile.aiWorkflow.text}</p>
              <ul className="about__ai-tools">
                {profile.aiWorkflow.tools.map((t) => (
                  <li key={t.name}>
                    <strong>{t.name}</strong> for {t.use}.
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal as="ul" className="about__facts" delay={140}>
            {profile.facts.map((f) => (
              <li key={f.text}>
                <Icon name={f.icon} size={18} />
                {f.text}
              </li>
            ))}
          </Reveal>

          <ul className="about__stats">
            {profile.highlights.map((h, i) => (
              <Reveal as="li" key={h.label} className="about__stat card" delay={180 + i * 70}>
                <span className="about__stat-value text-gradient">{h.value}</span>
                <span className="about__stat-label">{h.label}</span>
                <span className="about__stat-detail">{h.detail}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal className="about__actions" delay={300}>
            <a href={profile.cvUrl} download={profile.cvFileName} className="btn btn--primary">
              <Icon name="download" size={18} />
              Download CV
            </a>
            {medium && (
              <a href={medium.href} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                <Icon name="medium" size={18} />
                Read my blog
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
