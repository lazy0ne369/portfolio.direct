import { motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionHeading
            eyebrow="Profile"
            title="Clarity in architecture, rigor in execution."
          />

          <div className="about-grid">
            <div className="about__narrative">
              <p>
                I&apos;m <strong>{PROFILE.name}</strong>, a B.Tech Computer Science &amp; Engineering
                student specializing in AI &amp; ML at {PROFILE.university}. I care about software
                that holds up past a demo—whether that means citation-grounded retrieval evaluated
                against adversarial cases, double-entry financial ledgers that stay consistent across
                microservices, or entity-resolution pipelines bounded under tight RAM budgets.
              </p>
              <p>
                Outside coursework, I build as <strong>Tech Wing Core</strong> at Forge Student Body
                and regularly lead teams through national hackathons including the{' '}
                <strong>Amazon ML Challenge 2026</strong>, <strong>AWS Hackathon</strong>, and{' '}
                <strong>ISRO Bharatiya Antariksh Hackathon</strong>.
              </p>
            </div>

            <dl className="facts-list" style={{ margin: 0 }}>
              {PROFILE.facts.map((fact) => (
                <div key={fact.label} className="fact-row">
                  <dt className="fact-row__label">{fact.label}</dt>
                  <dd className="fact-row__value" style={{ margin: 0 }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
