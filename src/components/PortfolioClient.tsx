'use client';

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS, type SectionId } from '@/data/portfolio';
import { InteractiveBackground } from '@/components/ui/InteractiveBackground';
import { ScrollControls } from '@/components/ui/ScrollControls';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { AchievementsSection } from '@/components/sections/AchievementsSection';
import { ResumeSection } from '@/components/sections/ResumeSection';
import { ContactSection } from '@/components/sections/ContactSection';

const TRACKED_SECTIONS: SectionId[] = ['hero', ...NAV_ITEMS.map((item) => item.id)];

export function PortfolioClient() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0);
      setIsScrolled(scrollTop > 40);

      const triggerPoint = scrollTop + window.innerHeight * 0.35;
      let current = 'hero';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerPoint) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <InteractiveBackground />
        <Navbar
          activeSection={activeSection}
          isScrolled={isScrolled}
          onNavigate={handleNavigate}
        />
        <ScrollControls scrollProgress={scrollProgress} isScrolled={isScrolled} />

        <main>
          <HeroSection onNavigate={handleNavigate} />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
          </div>

          <AboutSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
          </div>

          <SkillsSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
          </div>

          <ProjectsSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
          </div>

          <EducationSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
          </div>

          <CertificationsSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
          </div>

          <AchievementsSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />
          </div>

          <ResumeSection />

          <div className="mx-auto max-w-6xl px-4 sm:px-6" aria-hidden="true">
            <div className="h-px w-full bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
          </div>

          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
