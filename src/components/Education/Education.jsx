import { education } from '../../data/education';
import { certifications } from '../../data/certifications';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import './Education.css';

const issuerInitials = (issuer) =>
  issuer
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .map((w) => w[0])
    .slice(0, 3)
    .join('');

export default function Education() {
  return (
    <section id="education" className="section section--alt education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading id="education-title" eyebrow="Education" title="Academic background" />

        <ul className="education__grid">
          {education.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 90} className="education__item">
              <article className="edu-card card card--hover">
                <div className="edu-card__top">
                  <span className="edu-card__icon">
                    <Icon name="graduation" size={22} />
                  </span>
                  <span className="edu-card__period">{item.period}</span>
                </div>
                <h3 className="edu-card__qualification">{item.qualification}</h3>
                <p className="edu-card__detail">{item.detail}</p>
                <p className="edu-card__institution">{item.institution}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="certs" aria-labelledby="certs-title">
          <Reveal className="certs__head">
            <h3 className="certs__title" id="certs-title">
              <Icon name="check" size={20} />
              Licenses &amp; certifications
            </h3>
            <span className="certs__count">{certifications.length} credentials</span>
          </Reveal>

          <ul className="certs__grid">
            {certifications.map((cert, i) => (
              <Reveal as="li" key={cert.id} delay={i * 70} className="certs__item">
                <article className="cert-card card card--hover">
                  <span className="cert-card__logo" aria-hidden="true">
                    {issuerInitials(cert.issuer)}
                  </span>
                  <div className="cert-card__body">
                    <h4 className="cert-card__title">{cert.title}</h4>
                    <p className="cert-card__issuer">{cert.issuer}</p>
                    <p className="cert-card__meta">Issued {cert.issued}</p>
                    {cert.credentialId && (
                      <p className="cert-card__id">
                        <span>Credential ID</span> {cert.credentialId}
                      </p>
                    )}
                    {cert.skills && (
                      <ul className="cert-card__skills" aria-label="Skills">
                        {cert.skills.map((s) => (
                          <li key={s} className="tag tag--neutral">
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
