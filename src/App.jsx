import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS, PERSONAL_INFO } from './data/portfolioData';
import {
  BackToTop,
  CustomCursor,
  LoadingScreen,
  ParticleBackground,
  ScrollProgress,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';

/**
 * Root Application Component
 * - Wraps everything in <MotionConfig reducedMotion="user"> for accessibility.
 * - Manages persisted dark/light theme and active section highlighting.
 */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeSection, setActiveSection] = useState('hero');

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  // Highlight active navbar link based on visible section
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-xl focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Initial animated name reveal preloader */}
      <LoadingScreen name={PERSONAL_INFO.shortName} />

      {/* Top scroll progress indicator */}
      <ScrollProgress />

      {/* Desktop mouse-following glow cursor */}
      <CustomCursor />

      {/* Floating gradient blobs + particle network */}
      <ParticleBackground />

      {/* Sticky glass navigation */}
      <Navbar theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />

      {/* Main page sections */}
      <main id="main-content" className="relative z-10 overflow-x-clip">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <TimelineSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactFooter />
      </main>

      {/* Back to top button */}
      <BackToTop />
    </MotionConfig>
  );
}
