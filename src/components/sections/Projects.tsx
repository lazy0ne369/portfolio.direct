import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  ARCHIVED_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../../data/projects';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [showArchive, setShowArchive] = useState(false);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects built around real constraints."
          description="Filter by domain or open any card for full engineering highlights, documented metrics, and deployment endpoints."
        />

        <div className="projects-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="filter-tab__bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  ) : null}
                  <span className="filter-tab__label">{category}</span>
                </button>
              );
            })}
          </div>
          <span className="projects-count">
            Showing {filtered.length} of {PROJECTS.length}
          </span>
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} onSelect={onSelectProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="archive-wrap">
          <button
            type="button"
            className="archive-toggle"
            aria-expanded={showArchive}
            onClick={() => setShowArchive((v) => !v)}
          >
            <span>Archived &amp; earlier builds ({ARCHIVED_PROJECTS.length})</span>
            {showArchive ? (
              <ChevronUp size={15} aria-hidden="true" />
            ) : (
              <ChevronDown size={15} aria-hidden="true" />
            )}
          </button>

          <AnimatePresence>
            {showArchive ? (
              <motion.div
                className="archive-list"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
              >
                {ARCHIVED_PROJECTS.map((item) => (
                  <article key={item.id} className="archive-item">
                    <h3 className="archive-item__title">{item.title}</h3>
                    <span className="archive-item__meta">
                      {item.context} · {item.stack}
                    </span>
                    <p className="archive-item__desc">{item.description}</p>
                  </article>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
