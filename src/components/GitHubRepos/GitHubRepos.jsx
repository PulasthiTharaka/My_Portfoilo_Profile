import { useMemo, useState } from 'react';
import { profile } from '../../data/profile';
import useGithubRepos from '../../hooks/useGithubRepos';
import useFadeOnChange from '../../hooks/useFadeOnChange';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import RepoCard from './RepoCard';
import { extraRepos, excludedRepos } from '../../data/extraRepos';
import { showcasedRepoNames } from '../../data/projects';
import './GitHubRepos.css';

const SOURCE_TEXT = {
  live: 'Live from GitHub',
  cache: 'From GitHub (cached)',
  snapshot: 'Saved snapshot',
};

const timeAgo = (ts) => {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
};

const VISIBILITY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'public', label: 'Public' },
  { id: 'private-org', label: 'Private & Org' },
];

const matchesVisibility = (repo, filter) =>
  filter === 'all' || (filter === 'public' ? repo.visibility === 'public' : repo.visibility !== 'public');

// Small beginner projects: always listed after everything else, whatever the sort order.
const LISTED_LAST = new Set(['Temperature-Converter-Mobile-App']);
const listedLast = (r) => Number(LISTED_LAST.has(r.name));

// Repositories already shown as project cards, plus the ones that should never be listed.
const hiddenNames = new Set([...showcasedRepoNames, ...excludedRepos.map((n) => n.toLowerCase())]);
const isListed = (r) => !hiddenNames.has(r.name.toLowerCase());

const timeOf = (r) => Date.parse(r.pushed_at ?? r.updated_at ?? '') || 0;

export default function GitHubRepos() {
  const { repos: liveRepos, source, updatedAt, loading, refresh } = useGithubRepos(profile.githubUser);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('all');
  const [visibility, setVisibility] = useState('all');
  const [sort, setSort] = useState('updated');
  const resultsRef = useFadeOnChange(`${visibility}|${language}|${sort}`);

  // Live public repos + curated team/org and private entries (skipping any that went public since).
  const repos = useMemo(() => {
    const live = liveRepos.map((r) => ({ ...r, visibility: 'public' }));
    const liveNames = new Set(live.map((r) => r.name.toLowerCase()));
    const extra = extraRepos
      .filter((r) => !(r.owner === profile.githubUser && liveNames.has(r.name.toLowerCase())))
      .map((r) => ({ stargazers_count: 0, forks_count: 0, topics: [], ...r }));
    return [...live, ...extra].filter(isListed);
  }, [liveRepos]);

  const visibilityCounts = useMemo(
    () => Object.fromEntries(VISIBILITY_FILTERS.map((f) => [f.id, repos.filter((r) => matchesVisibility(r, f.id)).length])),
    [repos],
  );

  const languages = useMemo(() => {
    const counts = new Map();
    repos.forEach((r) => {
      const lang = r.language ?? 'Other';
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [repos]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos
      .filter((r) => matchesVisibility(r, visibility))
      .filter((r) => language === 'all' || (r.language ?? 'Other') === language)
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          (r.description ?? '').toLowerCase().includes(q) ||
          (r.owner ?? '').toLowerCase().includes(q) ||
          r.topics.some((t) => t.includes(q)),
      )
      .sort(
        (a, b) =>
          listedLast(a) - listedLast(b) ||
          (sort === 'stars' && b.stargazers_count - a.stargazers_count) ||
          timeOf(b) - timeOf(a),
      );
  }, [repos, query, language, visibility, sort]);

  const activeLanguage = languages.some(([l]) => l === language) ? language : 'all';

  return (
    <section id="github" className="section github" aria-labelledby="github-title">
      <div className="container">
        <SectionHeading
          id="github-title"
          eyebrow="Open source"
          title="More GitHub repositories"
          subtitle="More of my work, beyond the projects above. Public repositories load live from GitHub, so new ones appear automatically. Private ones are listed without a link."
        />

        <Reveal className="github__toolbar">
          <label className="search-box">
            <Icon name="search" size={18} />
            <span className="visually-hidden">Search repositories</span>
            <input
              type="search"
              placeholder="Search repositories…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <label className="github__sort">
            <span className="visually-hidden">Sort repositories</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="updated">Recently updated</option>
              <option value="stars">Most stars</option>
            </select>
          </label>
        </Reveal>

        <Reveal className="github__visibility" role="group" aria-label="Filter by visibility" delay={30}>
          {VISIBILITY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`github__seg ${visibility === f.id ? 'is-active' : ''}`}
              aria-pressed={visibility === f.id}
              onClick={() => setVisibility(f.id)}
            >
              {f.id === 'private-org' && <Icon name="eyeOff" size={14} />}
              {f.id === 'public' && <Icon name="eye" size={14} />}
              {f.label}
              <span className="chip__count">{visibilityCounts[f.id]}</span>
            </button>
          ))}
        </Reveal>

        <Reveal className="github__chips" role="group" aria-label="Filter by language" delay={60}>
          <button
            type="button"
            className={`chip ${activeLanguage === 'all' ? 'is-active' : ''}`}
            aria-pressed={activeLanguage === 'all'}
            onClick={() => setLanguage('all')}
          >
            All <span className="chip__count">{repos.length}</span>
          </button>
          {languages.map(([lang, count]) => (
            <button
              key={lang}
              type="button"
              className={`chip ${activeLanguage === lang ? 'is-active' : ''}`}
              aria-pressed={activeLanguage === lang}
              onClick={() => setLanguage(lang)}
            >
              {lang} <span className="chip__count">{count}</span>
            </button>
          ))}
        </Reveal>

        <div className="github__status" aria-live="polite">
          <span className={`github__dot github__dot--${source}`} aria-hidden="true" />
          {loading ? 'Checking GitHub for updates…' : `${SOURCE_TEXT[source]} · updated ${timeAgo(updatedAt)}`}
          <span className="github__count">
            {visible.length} of {repos.length} additional repositories
          </span>
          <button type="button" className="github__refresh" onClick={refresh} disabled={loading} aria-label="Refresh from GitHub">
            <Icon name="refresh" size={15} className={loading ? 'is-spinning' : ''} />
          </button>
        </div>

        <div ref={resultsRef}>
          {visible.length ? (
            <ul className="github__grid">
              {visible.map((repo, i) => (
                <Reveal as="li" key={repo.id} delay={(i % 3) * 60} className="github__item">
                  <RepoCard repo={repo} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="empty-state card">
              <Icon name="search" size={26} />
              <p>No repositories match your search.</p>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setQuery('');
                  setLanguage('all');
                  setVisibility('all');
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        <div className="github__more">
          <a
            href={`https://github.com/${profile.githubUser}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
          >
            <Icon name="github" size={18} />
            View all on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
