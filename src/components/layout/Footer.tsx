import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {new Date().getFullYear()} {PROFILE.name} · Built with React, TypeScript &amp; Three.js
        </p>
        <div className="footer__right">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-link" aria-label="GitHub">
            <GithubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-link" aria-label="LinkedIn">
            <LinkedinIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${PROFILE.email}`} className="inline-link" aria-label="Email">
            <Mail size={15} aria-hidden="true" />
            <span>Email</span>
          </a>
          <a href="#top" className="inline-link" aria-label="Back to top">
            <ArrowUp size={14} aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
