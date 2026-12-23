import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../../data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <div className="project-card__meta">
                  <span className="project-card__index">{project.index}</span>
                  {project.status === 'In Progress' ? (
                    <span className="badge badge--warning">In Progress</span>
                  ) : (
                    <span className="badge badge--sage">Documented</span>
                  )}
                </div>
                <h3 id="project-modal-title" style={{ fontSize: '28px', marginTop: 4 }}>
                  {project.title}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14.5px', marginTop: 4 }}>
                  {project.tagline}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {project.metrics.length > 0 ? (
              <div className="modal-metrics">
                {project.metrics.map((m) => (
                  <div key={m.label} className="modal-metric-box">
                    <div className="metric-chip__value">{m.value}</div>
                    <div className="metric-chip__label">{m.label}</div>
                  </div>
                ))}
              </div>
            ) : null}

            <div>
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                Engineering highlights
              </span>
              <ul className="modal-bullets">
                {project.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                Technology stack
              </span>
              <div className="project-card__tags">
                {project.stack.map((tech) => (
                  <span key={tech} className="badge">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.extraLinks && project.extraLinks.length > 0 ? (
              <div>
                <span className="eyebrow" style={{ marginBottom: 10 }}>
                  Microservice endpoints
                </span>
                <div className="project-card__tags">
                  {project.extraLinks.map((ep) => (
                    <a
                      key={ep.url}
                      href={ep.url}
                      target="_blank"
                      rel="noreferrer"
                      className="badge badge--champagne"
                    >
                      {ep.label}
                      <ArrowUpRight size={11} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
              {project.live ? (
                <a
                  href={project.live.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  {project.live.label}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : null}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <GithubIcon size={14} />
                  View Repository
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
