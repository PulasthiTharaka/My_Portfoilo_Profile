import { useMemo, useState } from 'react';
import { projects, projectCategories } from '../../data/projects';
import useFadeOnChange from '../../hooks/useFadeOnChange';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import Icon from '../Icon/Icon';
import ProjectCard from './ProjectCard';
import './Projects.css';

const filters = [
  { id: 'all', label: 'All', count: projects.length },
  ...projectCategories.map((c) => ({
    ...c,
    count: projects.filter((p) => p.categories.includes(c.id)).length,
  })),
];

// Technologies match anywhere ("sql" finds PostgreSQL). Other text matches from the start
// of a word, so "sap" finds SAP but not "WhatsApp".
const searchIndex = new Map(
  projects.map((p) => [
    p.id,
    {
      tech: p.tech.join(' ').toLowerCase(),
      words: [p.title, p.context, p.role, p.summary, ...p.points].join(' ').toLowerCase().split(/[\s()/,&“”—–-]+/),
    },
  ]),
);

const matches = (project, term) => {
  const { tech, words } = searchIndex.get(project.id);
  return tech.includes(term) || words.some((w) => w.startsWith(term));
};

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const resultsRef = useFadeOnChange(filter);

  // Every word typed has to match, in any order ("azure node" finds both).
  const visible = useMemo(() => {
    const terms = query.toLowerCase().split(/[\s()/,&“”—–-]+/).filter(Boolean);
    return projects.filter(
      (p) => (filter === 'all' || p.categories.includes(filter)) && terms.every((t) => matches(p, t)),
    );
  }, [filter, query]);

  // Featured cards sit two per row, so a last odd one takes the full row.
  const featured = visible.filter((p) => p.featured);
  const fullRowId = featured.length % 2 ? featured.at(-1).id : null;

  const itemClass = (p) =>
    ['projects__item', p.featured && 'projects__item--featured', p.id === fullRowId && 'projects__item--full']
      .filter(Boolean)
      .join(' ');

  const reset = () => {
    setQuery('');
    setFilter('all');
  };

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured work"
          title="Projects I’ve built and led"
          subtitle="Enterprise work at CBL Group, live products, open source, and research and university projects."
        />

        <Reveal className="projects__search">
          <label className="search-box">
            <Icon name="search" size={18} />
            <span className="visually-hidden">Search projects</span>
            <input
              type="search"
              placeholder="Search projects or technologies…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </Reveal>

        <Reveal className="projects__filters" role="group" aria-label="Filter projects by category" delay={30}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${filter === f.id ? 'is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className="chip__count">{f.count}</span>
            </button>
          ))}
        </Reveal>

        <p className="projects__count" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>

        <div ref={resultsRef}>
          {visible.length ? (
            <ul className="projects__grid">
              {visible.map((project, i) => (
                <Reveal as="li" key={project.id} delay={(i % 3) * 80} className={itemClass(project)}>
                  <ProjectCard project={project} index={projects.indexOf(project)} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="empty-state card">
              <Icon name="search" size={26} />
              <p>No projects match</p>
              <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
                Reset search and filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
