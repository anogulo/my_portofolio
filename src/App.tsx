/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { ProjectItem } from './data/portfolioData';

type ThemeMode = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    }
    return 'light';
  });

  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleToggleTheme = (mode?: ThemeMode) => {
    setTheme((prev) => mode ?? (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToProjects = (skillId: string) => {
    setSelectedSkillId(skillId);
    handleNavigate('projects');
  };

  const handleContactWithProject = (projectTitle: string) => {
    setActiveProject(null);
    setPrefilledSubject(projectTitle);
    setTimeout(() => {
      handleNavigate('contact');
    }, 150);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F7FB] text-slate-900 transition-colors duration-200 dark:bg-[#070A10] dark:text-slate-100">
        <Navbar onNavigate={handleNavigate} />

        <main>
          <HeroSection
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onNavigate={handleNavigate}
          />
          <AboutSection />
          <SkillsSection
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
            onJumpToProjects={handleJumpToProjects}
          />
          <ProjectsSection
            selectedSkillId={selectedSkillId}
            onClearSkillFilter={() => setSelectedSkillId(null)}
            onOpenProject={(project) => setActiveProject(project)}
          />
          <ContactSection prefilledSubject={prefilledSubject} />
        </main>

        <Footer
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
        />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onContactWithProject={handleContactWithProject}
        />
      </div>
    </MotionConfig>
  );
}
