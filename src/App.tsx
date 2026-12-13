import React, { useCallback, useEffect } from 'react';
import { ExperienceProvider } from './context/ExperienceContext';
import { Navigation } from './components/navigation/Navigation';
import { HeroSection } from './components/hero/HeroSection';
import { Chapter02About } from './components/narrative/Chapter02_About';
import { Chapter04Projects } from './components/narrative/Chapter04_Projects';
import { Chapter05Experience } from './components/narrative/Chapter05_Experience';
import { Chapter06Education } from './components/narrative/Chapter06_Education';
import { Chapter06Achievements } from './components/narrative/Chapter06_Achievements';
import { Chapter07Certifications } from './components/narrative/Chapter07_Certifications';
import { Chapter08Activities } from './components/narrative/Chapter08_Activities';
import { Chapter09Skills } from './components/narrative/Chapter09_Skills';
import { Chapter10CV } from './components/narrative/Chapter10_CV';
import { Chapter11Contact } from './components/narrative/Chapter11_Contact';
import { ContactModal } from './components/modals/ContactModal';
import { WelcomeMusicModal } from './components/modals/WelcomeMusicModal';
import { ToastNotification } from './components/ui/ToastNotification';
import { CursorGlow } from './components/effects/CursorGlow';
import { useAmbientAudio } from './hooks/useAmbientAudio';

const PortfolioExperience: React.FC = () => {
  // Initialize Web Audio listener
  useAmbientAudio();

  // Support direct hash links (e.g. /#projects or /about#achievements) on initial load
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const handleExploreWork = useCallback(() => {
    const el = document.getElementById('projects') || document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleDiscoverStory = useCallback(() => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="portfolio-app" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Luminous Fluid Trail & Sparkle Cursor */}
      <CursorGlow />

      {/* Translucent Floating Navigation Bar */}
      <Navigation />

      {/* Main Portfolio Content */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        {/* Opening 2D Introduction */}
        <HeroSection
          onExploreWork={handleExploreWork}
          onDiscoverStory={handleDiscoverStory}
        />

        {/* Chapter 02 — About */}
        <Chapter02About onExploreWork={handleExploreWork} />

        {/* Chapter 03 — Projects (Selected Flagship Work & Case Studies) */}
        <Chapter04Projects />

        {/* Chapter 05 — Experience (Internships & Evidence Flip Cards) */}
        <Chapter05Experience />

        {/* Chapter 06 — Achievements (The Railway of Milestones) */}
        <Chapter06Achievements />

        {/* Chapter 07 — Education (Academic History & ID Cards) */}
        <Chapter06Education />

        {/* Chapter 08 — Certificates (Credential Archive) */}
        <Chapter07Certifications />

        {/* Chapter 08.5 / Activities (Technical Initiatives & Sprints) */}
        <Chapter08Activities />

        {/* Chapter 09 — Skills (Structured Systems Matrix) */}
        <Chapter09Skills />

        {/* Chapter 10 — CV (Request by Email) */}
        <Chapter10CV />

        {/* Chapter 11 — Contact (Botanical Display & Destinations) */}
        <Chapter11Contact />
      </main>

      {/* Welcome Music Choice Modal (once per session) */}
      <WelcomeMusicModal />

      {/* Fast Contact Modal Drawer */}
      <ContactModal />

      {/* Contextual Toast Notifications */}
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <ExperienceProvider>
      <PortfolioExperience />
    </ExperienceProvider>
  );
}
