import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PresentationSection from './components/PresentationSection';
import PresenterModal from './components/PresenterModal';
import Footer from './components/Footer';
import Level4SnowPage from './pages/Level4SnowPage';
import SpainStoryPage from './pages/SpainStoryPage';
import { presentationData } from './data/presentationData';

function detectPageFromUrl() {
  if (typeof window === 'undefined') return 'level1';
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash.startsWith('#/spain') || path.endsWith('/spain')) {
    return 'spain';
  }
  if (hash.startsWith('#/level4') || path.endsWith('/level4')) {
    return 'level4';
  }
  return 'level1';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(detectPageFromUrl);
  const [activeSection, setActiveSection] = useState('house');
  const [highlightVerbs, setHighlightVerbs] = useState(true);
  const [isProjectorMode, setIsProjectorMode] = useState(false);
  const [isLiteMode, setIsLiteMode] = useState(() => {
    if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) {
      return true;
    }
    return false;
  });
  const [activeSlideSection, setActiveSlideSection] = useState(null);

  useEffect(() => {
    const syncRoute = () => setCurrentPage(detectPageFromUrl());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Completely isolate Level 4 & Spain Story themes from Level 1's dark theme
  useEffect(() => {
    const root = document.documentElement;
    if (currentPage === 'spain') {
      root.classList.add('spain-story-theme');
      root.classList.remove('level4-snow-theme', 'projector-mode', 'lite-mode');
      document.title = 'Spain & Alhambra Story • Khaled';
    } else if (currentPage === 'level4') {
      root.classList.add('level4-snow-theme');
      root.classList.remove('spain-story-theme', 'projector-mode', 'lite-mode');
      document.title = 'Apple Holiday Showcase • Level 4';
    } else {
      root.classList.remove('level4-snow-theme', 'spain-story-theme');
      root.classList.toggle('projector-mode', isProjectorMode);
      root.classList.toggle('lite-mode', isLiteMode);
      document.title = 'My English Presentation • Khaled';
    }
  }, [currentPage, isProjectorMode, isLiteMode]);

  const navigateToPage = (page) => {
    if (page === 'spain') {
      window.history.pushState({}, '', '#/spain');
    } else if (page === 'level4') {
      window.history.pushState({}, '', '#/level4');
    } else {
      window.history.pushState({}, '', window.location.pathname === '/level4' || window.location.pathname === '/spain' ? '/' : '#/');
    }
    setCurrentPage(page);
    setActiveSlideSection(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffect(() => {
    if (currentPage !== 'level1') return;
    const sectionIds = ['hero', 'house', 'freetime', 'event'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentPage]);

  if (currentPage === 'spain') {
    return (
      <SpainStoryPage
        onSwitchToLevel1={() => navigateToPage('level1')}
        onSwitchToLevel4={() => navigateToPage('level4')}
      />
    );
  }

  if (currentPage === 'level4') {
    return (
      <Level4SnowPage
        onSwitchToLevel1={() => navigateToPage('level1')}
        onSwitchToSpain={() => navigateToPage('spain')}
      />
    );
  }

  const handleOpenCurrentSlides = () => {
    const current = presentationData.sections.find((s) => s.id === activeSection) || presentationData.sections[0];
    setActiveSlideSection(current);
  };

  return (
    <MotionConfig reducedMotion={isLiteMode ? 'always' : 'user'}>
      <div className="min-h-screen bg-[#090d1a] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
        <Navbar
          activeSection={activeSection}
          highlightVerbs={highlightVerbs}
          setHighlightVerbs={setHighlightVerbs}
          isProjectorMode={isProjectorMode}
          setIsProjectorMode={setIsProjectorMode}
          isLiteMode={isLiteMode}
          setIsLiteMode={setIsLiteMode}
          onOpenCurrentSlides={handleOpenCurrentSlides}
          onOpenLevel4={() => navigateToPage('level4')}
          onOpenSpain={() => navigateToPage('spain')}
        />

        <main>
          <HeroSection
            data={presentationData.hero}
            sections={presentationData.sections}
            onOpenSlides={(sec) => setActiveSlideSection(sec)}
          />

          {presentationData.sections.map((section) => (
            <PresentationSection
              key={section.id}
              section={section}
              highlightVerbs={highlightVerbs}
              isLiteMode={isLiteMode}
              onOpenSlides={(sec) => setActiveSlideSection(sec)}
            />
          ))}
        </main>

        <PresenterModal
          activeSection={activeSlideSection}
          allSections={presentationData.sections}
          onSelectSection={(sec) => setActiveSlideSection(sec)}
          onClose={() => setActiveSlideSection(null)}
        />

        <Footer
          onStartSlides={() => setActiveSlideSection(presentationData.sections[0])}
        />
      </div>
    </MotionConfig>
  );
}
