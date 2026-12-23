import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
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

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Shipped & building"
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
      </div>
    </section>
  );
}
