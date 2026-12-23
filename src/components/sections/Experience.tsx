import { motion } from 'framer-motion';
import { EDUCATION, EXPERIENCE } from '../../data/experience';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Background"
            title="Experience &amp; education."
          />

          <div className="timeline">
            {EXPERIENCE.map((item) => (
              <article key={item.id} className="timeline-item">
                <div className="timeline-item__date">{item.period}</div>
                <div>
                  <h3 className="timeline-item__role">{item.role}</h3>
                  <div className="timeline-item__org">{item.org}</div>
                  <p className="timeline-item__body">{item.summary}</p>
                  <div className="timeline-item__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            <article className="timeline-item">
              <div className="timeline-item__date">{EDUCATION.period}</div>
              <div>
                <h3 className="timeline-item__role">{EDUCATION.degree}</h3>
                <div className="timeline-item__org">
                  {EDUCATION.institution} · {EDUCATION.score}
                </div>
                <p className="timeline-item__body">
                  Coursework: {EDUCATION.coursework.join(', ')}.
                </p>
              </div>
            </article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
