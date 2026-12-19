import { projectCategories } from '../../data/projects';
import Icon from '../Icon/Icon';

const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.id, c.label]));

export default function ProjectCard({ project, index }) {
  const { title, context, role, featured, categories, summary, points, stats, tech } = project;

  return (
    <article className={`project-card card card--hover ${featured ? 'project-card--featured' : ''}`}>
      <span className="project-card__index" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="project-card__top">
        <ul className="project-card__cats" aria-label="Categories">
          {featured && (
            <li className="project-card__pill project-card__pill--featured">
              <Icon name="sparkle" size={12} />
              Featured
            </li>
          )}
          {categories.map((c) => (
            <li key={c} className="project-card__pill">
              {categoryLabel[c]}
            </li>
          ))}
        </ul>
      </div>

      <p className="project-card__context">{context}</p>
      <h3 className="project-card__title">{title}</h3>

      <p className="project-card__role">
        <Icon name="briefcase" size={14} />
        {role}
      </p>

      <p className="project-card__summary">{summary}</p>

      {points.length > 0 && (
        <ul className="project-card__points">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}

      {stats.length > 0 && (
        <dl className="project-card__stats">
          {stats.map((s) => (
            <div key={s.label} className="project-card__stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <ul className="project-card__tech" aria-label="Technologies">
        {tech.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}
