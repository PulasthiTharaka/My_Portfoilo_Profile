import { skillGroups } from '../../data/skills';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section section--alt skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Skills"
          title="Tools and technologies"
          subtitle="What I use day to day to build and run enterprise systems."
        />

        <ul className="skills__grid">
          {skillGroups.map((group, i) => (
            <Reveal
              as="li"
              key={group.id}
              delay={(i % 3) * 80}
              className={`skills__item ${group.id === 'databases' || group.id === 'frameworks' ? 'skills__item--wide' : ''}`}
            >
              <article className="skill-card card card--hover">
                <header className="skill-card__header">
                  <span className="skill-card__icon">
                    <Icon name={group.icon} size={20} />
                  </span>
                  <h3 className="skill-card__title">{group.title}</h3>
                  <span className="skill-card__count">{String(group.items.length).padStart(2, '0')}</span>
                </header>
                <ul className="skill-card__list">
                  {group.items.map((item) => (
                    <li key={item} className="skill-card__badge">
                      {item}
                    </li>
                  ))}
                </ul>
                {group.note && <p className="skill-card__note">{group.note}</p>}
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
