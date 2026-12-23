import type { MouseEvent } from 'react';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || window.innerWidth < 768) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 11;
    const rotateX = (0.5 - py) * 11;

    el.style.setProperty('--spot-x', `${x}px`);
    el.style.setProperty('--spot-y', `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      className="project-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-card__head project-card__depth-lg">
        <div>
          <div className="project-card__meta">
            <span className="project-card__index">{project.index}</span>
            {project.status === 'In Progress' ? (
              <span className="badge badge--warning">In Progress</span>
            ) : (
              <span className="badge">{project.categories[0]}</span>
            )}
          </div>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__tagline">{project.tagline}</p>
        </div>
      </div>

      <p className="project-card__summary project-card__depth-sm">{project.summary}</p>

      {project.metrics.length > 0 ? (
        <div className="project-card__metrics project-card__depth-sm">
          {project.metrics.map((m) => (
            <div key={m.label} className="metric-chip">
              <span className="metric-chip__value">{m.value}</span>
              <span className="metric-chip__label">{m.label}</span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="project-card__tags project-card__depth-sm">
        {project.stack.slice(0, 5).map((item) => (
          <span key={item} className="badge">
            {item}
          </span>
        ))}
        {project.stack.length > 5 ? (
          <span className="badge">+{project.stack.length - 5}</span>
        ) : null}
      </div>

      <div className="project-card__foot project-card__depth-sm">
        <div className="project-card__links">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-link"
              aria-label={`${project.title} source code on GitHub`}
            >
              <GithubIcon size={14} />
              <span>Code</span>
            </a>
          ) : null}
          {project.live ? (
            <a
              href={project.live.url}
              target="_blank"
              rel="noreferrer"
              className="inline-link"
              aria-label={`${project.title} ${project.live.label}`}
            >
              <span>{project.live.label}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <button
          type="button"
          className="details-btn"
          onClick={() => onSelect(project)}
          aria-label={`View details for ${project.title}`}
        >
          Details
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
