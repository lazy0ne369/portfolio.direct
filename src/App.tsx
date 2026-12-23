import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Project } from './data/projects';
import { Navbar, NAV_ITEMS } from './components/layout/Navbar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { StarryFlowBackground } from './components/ui/StarryFlowBackground';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeDrawer } from './components/ui/ResumeDrawer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <StarryFlowBackground />
      <Navbar
        activeSection={activeSection}
        onOpenResumes={() => setResumeOpen(true)}
        onOpenMobile={() => setMobileOpen(true)}
      />
      <ScrollProgress />

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenResumes={() => setResumeOpen(true)}
      />

      <main>
        <Hero />
        <About />
        <Projects onSelectProject={setSelectedProject} />
        <Skills />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeDrawer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </MotionConfig>
  );
}
