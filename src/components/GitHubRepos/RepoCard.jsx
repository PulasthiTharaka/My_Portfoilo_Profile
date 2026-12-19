import Icon from '../Icon/Icon';

// GitHub's own language colours for the languages likely to appear.
const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  Kotlin: '#a97bff',
  PHP: '#4f5d95',
  Python: '#3572a5',
  'C#': '#178600',
  C: '#555555',
  'C++': '#f34b7d',
  Dart: '#00b4ab',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Blade: '#f7523f',
  Vue: '#41b883',
  Shell: '#89e051',
};

const prettyName = (name) => name.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim();

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export default function RepoCard({ repo }) {
  const language = repo.language ?? 'Other';
  const homepage = repo.homepage && /^https?:\/\//.test(repo.homepage) ? repo.homepage : null;

  return (
    <article className="repo-card card card--hover">
      <header className="repo-card__header">
        <Icon name="code" size={18} className="repo-card__icon" />
        <h3 className="repo-card__name">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
            {prettyName(repo.name)}
          </a>
        </h3>
        {repo.archived && <span className="tag tag--neutral">Archived</span>}
      </header>

      <p className={`repo-card__desc ${repo.description ? '' : 'is-empty'}`}>
        {repo.description || 'No description yet.'}
      </p>

      {repo.topics.length > 0 && (
        <ul className="repo-card__topics">
          {repo.topics.slice(0, 4).map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="repo-card__meta">
        <span className="repo-card__lang">
          <span className="repo-card__lang-dot" style={{ background: LANGUAGE_COLORS[language] ?? 'var(--text-dim)' }} />
          {language}
        </span>
        <span title="Stars">
          <Icon name="star" size={14} /> {repo.stargazers_count}
        </span>
        <span title="Forks">
          <Icon name="fork" size={14} /> {repo.forks_count}
        </span>
        <span title="Last updated">
          <Icon name="clock" size={14} /> {formatDate(repo.pushed_at ?? repo.updated_at)}
        </span>
      </div>

      <div className="repo-card__links">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-card__link">
          <Icon name="github" size={15} />
          Code
        </a>
        {homepage && (
          <a href={homepage} target="_blank" rel="noopener noreferrer" className="repo-card__link">
            <Icon name="external" size={15} />
            Live demo
          </a>
        )}
      </div>
    </article>
  );
}
