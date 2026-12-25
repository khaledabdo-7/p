import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Tv2, ArrowUp } from 'lucide-react';
import SnowHeader from '../components/level4/SnowHeader';
import SnowShowcaseSections from '../components/level4/SnowShowcaseSections';
import SnowPresenterModal from '../components/level4/SnowPresenterModal';
import { level4SnowData } from '../data/level4SnowData';
import '../styles/level4-snow.css';

export default function Level4SnowPage({ onSwitchToLevel1, onSwitchToSpain }) {
  const [highlightPhrases, setHighlightPhrases] = useState(true);
  const [isBlurred, setIsBlurred] = useState(false);
  const [isLiteMode, setIsLiteMode] = useState(() => {
    if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) {
      return true;
    }
    return false;
  });
  const [activeSlideSection, setActiveSlideSection] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('level4-lite-mode', isLiteMode);
    return () => {
      document.documentElement.classList.remove('level4-lite-mode');
    };
  }, [isLiteMode]);

  return (
    <MotionConfig reducedMotion={isLiteMode ? 'always' : 'user'}>
      <div className="min-h-screen bg-white text-slate-950 font-sans selection:bg-sky-200 selection:text-slate-950">
        <SnowHeader
          highlightPhrases={highlightPhrases}
          setHighlightPhrases={setHighlightPhrases}
          isBlurred={isBlurred}
          setIsBlurred={setIsBlurred}
          isLiteMode={isLiteMode}
          setIsLiteMode={setIsLiteMode}
          onOpenSlides={() => setActiveSlideSection(level4SnowData.slides[0])}
          onSwitchToLevel1={onSwitchToLevel1}
          onSwitchToSpain={onSwitchToSpain}
        />

        <main className="pb-14">
          <SnowShowcaseSections
            highlightPhrases={highlightPhrases}
            isBlurred={isBlurred}
            isLiteMode={isLiteMode}
          />
        </main>

        <SnowPresenterModal
          activeSection={activeSlideSection}
          allSections={level4SnowData.slides}
          onSelectSection={(sec) => setActiveSlideSection(sec)}
          onClose={() => setActiveSlideSection(null)}
        />

        <footer className="border-t border-slate-200 bg-[#f7f8fc] text-slate-600 py-8">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-950">Khaled's Level 4 Presentation</span>
              <span>•</span>
              <span>Apple Holiday Snow Showcase (Topic 1)</span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setActiveSlideSection(level4SnowData.slides[0])}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-semibold transition-colors cursor-pointer"
              >
                <Tv2 className="w-3.5 h-3.5" />
                <span>Present Slides</span>
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: isLiteMode ? 'auto' : 'smooth' })}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-medium transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Top</span>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
