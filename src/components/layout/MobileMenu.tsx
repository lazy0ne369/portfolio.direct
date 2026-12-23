import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { NAV_ITEMS } from './Navbar';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onOpenResumes: () => void;
}

export function MobileMenu({ open, onClose, onOpenResumes }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            className="mobile-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-panel__top">
              <span className="brand">
                <span className="brand__mark">{PROFILE.monogram}</span>
                <span>{PROFILE.name}</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div style={{ marginBottom: 18 }}>
              <span className="badge badge--sage">
                <span className="status-dot" aria-hidden="true" />
                {PROFILE.availability}
              </span>
            </div>

            <ul className="mobile-panel__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="mobile-panel__link" onClick={onClose}>
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} color="var(--color-text-subtle)" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mobile-panel__actions">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  onClose();
                  onOpenResumes();
                }}
              >
                <FileText size={15} aria-hidden="true" />
                View Role-Tailored Resumes
              </button>
              <a href="#contact" className="btn btn--primary" onClick={onClose}>
                Get in Touch
              </a>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
