import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';
import { HeroSculpture } from '../ui/HeroSculpture';

interface HeroProps {
  onOpenResumes: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onOpenResumes }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <motion.div
            className="hero__status-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span className="badge badge--sage">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </span>
            <span className="mono" style={{ fontSize: '11.5px', color: 'var(--color-text-subtle)' }}>
              {PROFILE.roleLine}
            </span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          >
            Engineering <span className="hero__accent">resilient</span> systems &amp; applied AI.
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
          >
            {PROFILE.heroLead}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
          >
            <a href="#projects" className="btn btn--primary">
              Selected Work
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <button type="button" className="btn btn--secondary" onClick={onOpenResumes}>
              <FileText size={15} aria-hidden="true" />
              Resumes (6 Roles)
            </button>
          </motion.div>

          <motion.div
            className="hero__meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34, ease: EASE }}
          >
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hero__social-link">
              <GithubIcon size={14} />
              <span>GitHub</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hero__social-link">
              <LinkedinIcon size={14} />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hero__social-link">
              <Mail size={14} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.14, ease: EASE }}
        >
          <HeroSculpture />
        </motion.div>
      </div>
    </section>
  );
}
