import Icon from '../Icon/Icon';

export default function ProjectCard({ project }) {
  const { title, subtitle, featured, image, imageAlt, cover, summary, points, stats, tech, links } = project;

  return (
    <article className={`project-card card card--hover ${featured ? 'project-card--featured' : ''}`}>
      <div className="project-card__cover">
        {image ? (
          <img src={image} alt={imageAlt} className="project-card__img" loading="lazy" width="800" height="500" />
        ) : (
          <div className="project-card__art" aria-hidden="true">
            <span className="project-card__art-icon">
              <Icon name={cover?.icon} size={34} strokeWidth={1.6} />
            </span>
            <span className="project-card__art-label">{cover?.label}</span>
          </div>
        )}
        {featured && (
          <span className="project-card__badge">
            <Icon name="sparkle" size={14} />
            Featured
          </span>
        )}
      </div>

      <div className="project-card__body">
        <p className="project-card__subtitle">{subtitle}</p>
        <h3 className="project-card__title">{title}</h3>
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

        {links.length > 0 && (
          <div className="project-card__links">
            {links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
                <Icon name={l.icon ?? 'external'} size={16} />
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
