import { education } from '../../data/education';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import './Education.css';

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
      </div>
    </section>
  );
}
