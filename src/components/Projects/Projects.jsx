import { useMemo, useState } from 'react';
import { projects, projectCategories } from '../../data/projects';
import SectionHeading from '../SectionHeading/SectionHeading';
import Reveal from '../Reveal/Reveal';
import ProjectCard from './ProjectCard';
import './Projects.css';

const filters = [
  { id: 'all', label: 'All', count: projects.length },
  ...projectCategories.map((c) => ({
    ...c,
    count: projects.filter((p) => p.categories.includes(c.id)).length,
  })),
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured work"
          title="Projects I’ve built and led"
          subtitle="Enterprise work at CBL Group, live products, open source, and research and university projects."
        />

        <Reveal className="projects__filters" role="group" aria-label="Filter projects by category">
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

        <p className="visually-hidden" aria-live="polite">
          Showing {visible.length} project{visible.length === 1 ? '' : 's'}
        </p>

        <ul className="projects__grid">
          {visible.map((project, i) => (
            <Reveal
              as="li"
              key={project.id}
              delay={(i % 3) * 80}
              className={`projects__item ${project.featured ? 'projects__item--featured' : ''}`}
            >
              <ProjectCard project={project} index={projects.indexOf(project)} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
