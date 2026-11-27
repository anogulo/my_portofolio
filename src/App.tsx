/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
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

export default function App() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string>('');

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
      <div className="min-h-screen bg-[#090B0E] text-slate-100">
        <Navbar onNavigate={handleNavigate} />

        <main>
          <HeroSection onNavigate={handleNavigate} />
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

        <Footer onNavigate={handleNavigate} />

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onContactWithProject={handleContactWithProject}
        />
      </div>
    </MotionConfig>
  );
}
