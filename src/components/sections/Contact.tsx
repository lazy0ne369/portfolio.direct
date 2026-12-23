import type { FormEvent } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Phone, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons';
import { PROFILE } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      setSubmitted(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }
    setError('');
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something reliable."
          />

          <div className="contact-grid">
            <div className="contact__direct">
              <div>
                <span className="badge badge--sage">
                  <span className="status-dot" aria-hidden="true" />
                  {PROFILE.availability}
                </span>
              </div>
              <p className="contact__lead">
                Open to AI/ML, Backend, SDE, Full-Stack, Cloud, and Web Engineering internships.
                Reach out directly by email or connect on GitHub and LinkedIn.
              </p>

              <div className="contact__email-box">
                <a href={`mailto:${PROFILE.email}`} className="contact__email-text">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={14} color="var(--color-sage)" aria-hidden="true" />
                      <span style={{ color: 'var(--color-sage)' }}>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="contact__links">
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn--secondary btn--sm">
                  <LinkedinIcon size={14} />
                  LinkedIn
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn--secondary btn--sm">
                  <GithubIcon size={14} />
                  GitHub
                </a>
                <a href={`tel:${PROFILE.phone}`} className="btn btn--secondary btn--sm">
                  <Phone size={14} aria-hidden="true" />
                  {PROFILE.phone}
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="contact-name" className="field__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  className="field__input"
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email" className="field__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  className="field__input"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              <div className="field">
                <label htmlFor="contact-message" className="field__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="field__textarea"
                  placeholder="Role, project, or opportunity details..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error ? (
                <p className="field__error" role="alert">
                  {error}
                </p>
              ) : null}

              {submitted ? (
                <p className="form-note" role="status">
                  Opening your email client with the drafted message to {PROFILE.email}.
                </p>
              ) : null}

              <button type="submit" className="btn btn--primary" style={{ alignSelf: 'flex-start' }}>
                <Send size={14} aria-hidden="true" />
                Send Message
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
