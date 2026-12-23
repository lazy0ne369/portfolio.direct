import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../../data/skills';
import { SectionHeading } from '../ui/SectionHeading';

export function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Technology"
            title="Tools I build and ship with."
            description="Grouped by layer rather than proficiency bars—champagne highlights mark primary daily tools."
          />

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="skill-group">
                <h3 className="skill-group__title">{group.title}</h3>
                <div className="skill-group__items">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className={`skill-pill ${item.featured ? 'skill-pill--featured' : ''}`}
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
