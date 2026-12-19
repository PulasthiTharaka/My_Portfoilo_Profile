import { experience } from '../../data/experience';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section section--alt experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience"
          title="Career journey"
          subtitle="From intern to Senior Software Engineer at Ceylon Biscuits Limited (CBL Group)."
        />

        <ol className="timeline">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.id} className="timeline__item" delay={i * 90}>
              <span className={`timeline__marker ${job.current ? 'is-current' : ''}`} aria-hidden="true">
                <Icon name="briefcase" size={16} />
              </span>

              <article className={`timeline__card card ${job.points.length ? 'card--hover' : 'timeline__card--compact'}`}>
                <header className="timeline__header">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="timeline__period">{job.period}</span>
                    {job.current && <span className="timeline__badge">Current</span>}
                  </div>
                </header>

                {job.points.length > 0 && (
                  <ul className="timeline__points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
