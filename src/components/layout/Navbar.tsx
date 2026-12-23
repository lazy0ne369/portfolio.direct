import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Menu } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Recognition' },
] as const;

interface NavbarProps {
  activeSection: string;
  onOpenResumes: () => void;
  onOpenMobile: () => void;
}

export function Navbar({ activeSection, onOpenResumes, onOpenMobile }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Monogram + section links anchored on the LEFT */}
        <div className="navbar__left">
          <a href="#top" className="brand" aria-label="Sohan Kumar Sahu home">
            <span className="brand__mark" aria-hidden="true">
              {PROFILE.monogram}
            </span>
            <span>Sohan</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                    >
                      {item.label}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-underline"
                          className="nav-link__indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Quiet Resume + Contact CTA on the right */}
        <div className="navbar__right">
          <button type="button" className="nav-resume-btn" onClick={onOpenResumes}>
            <FileText size={14} aria-hidden="true" />
            <span>Resumes</span>
          </button>
          <a href="#contact" className="btn btn--primary nav-contact-btn">
            Contact
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
