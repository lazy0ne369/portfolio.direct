import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface ResumeDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeDrawer({ open, onClose }: ResumeDrawerProps) {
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
        <motion.div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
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
                <span className="eyebrow">Role-tailored PDFs · 1 page each</span>
                <h3 id="resume-modal-title" style={{ fontSize: '26px', marginTop: 6 }}>
                  Resumes
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginTop: 4 }}>
                  Pick the version tailored to the role you are hiring for.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close resume selector"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="resume-grid">
              {PROFILE.resumes.map((r) => (
                <div key={r.file} className="resume-item">
                  <div className="resume-item__role">{r.role}</div>
                  <p className="resume-item__focus">{r.focus}</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 'auto', paddingTop: 6 }}>
                    <a
                      href={r.file}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-link"
                    >
                      View
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a href={r.file} download className="inline-link" style={{ color: 'var(--color-accent)' }}>
                      <Download size={13} aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
