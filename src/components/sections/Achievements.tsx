import { motion } from 'framer-motion';
import { Award, Trophy, Users } from 'lucide-react';
import {
  CERTIFICATIONS,
  COMPETITIVE_AND_HACKATHONS,
  LEADERSHIP,
} from '../../data/achievements';
import { SectionHeading } from '../ui/SectionHeading';

export function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Recognition"
            title="Competitions, certifications &amp; leadership."
          />

          <div className="ach-grid">
            <article className="ach-card">
              <div className="ach-card__head">
                <h3 className="ach-card__title">Competitive &amp; Hackathons</h3>
                <Trophy size={18} color="var(--color-accent)" aria-hidden="true" />
              </div>
              <ul className="ach-list">
                {COMPETITIVE_AND_HACKATHONS.map((item) => (
                  <li key={item.primary} className="ach-list__item">
                    <span className="ach-list__primary">{item.primary}</span>
                    <span className="ach-list__secondary">{item.secondary}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="ach-card">
              <div className="ach-card__head">
                <h3 className="ach-card__title">Certifications</h3>
                <Award size={18} color="var(--color-accent)" aria-hidden="true" />
              </div>
              <ul className="ach-list">
                {CERTIFICATIONS.map((item) => (
                  <li key={item.primary} className="ach-list__item">
                    <span className="ach-list__primary">{item.primary}</span>
                    <span className="ach-list__secondary">{item.secondary}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="ach-card" style={{ marginTop: 22 }}>
            <div className="ach-card__head">
              <h3 className="ach-card__title">Leadership &amp; Communities</h3>
              <Users size={18} color="var(--color-accent)" aria-hidden="true" />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 16,
              }}
            >
              {LEADERSHIP.map((item) => (
                <div key={item.primary} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="ach-list__primary">{item.primary}</span>
                  <span className="ach-list__secondary">{item.secondary}</span>
                </div>
              ))}
            </div>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
