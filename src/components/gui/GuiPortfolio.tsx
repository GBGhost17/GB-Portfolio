import React from 'react';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';
import { EducationSection } from './EducationSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { CursorSpotlight } from './CursorSpotlight';
import { PortfolioChatWidget } from './PortfolioChatWidget';

export const GuiPortfolio: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-primary bg-emerald-grid text-text-primary">
      <CursorSpotlight />
      <Navbar />
      <main>
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <PortfolioChatWidget />
    </div>
  );
};
