import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles, Copy, Check, Tv2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SnowPresenterModal({
  activeSection,
  allSections,
  onSelectSection,
  onClose,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [highlightPhrases, setHighlightPhrases] = useState(true);
  const [copied, setCopied] = useState(false);

  const cards = activeSection?.cards || [];

  useEffect(() => {
    if (!activeSection) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev + 1 < cards.length ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, cards.length, onClose]);

  if (!activeSection || cards.length === 0) return null;

  const currentCard = cards[currentIndex];
  const progressPercent = ((currentIndex + 1) / cards.length) * 100;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${currentCard.title}: ${currentCard.text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-md p-4 sm:p-8">
      <div className="relative w-full max-w-5xl bg-gradient-to-b from-white to-[#f2f5fb] border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden max-h-[92vh]">
        {/* Top Progress Bar */}
        <div className="h-1.5 bg-slate-200 w-full">
          <div
            className="h-full bg-slate-950 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Top Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-3.5 border-b border-slate-200 bg-white gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {allSections.map((sec) => {
              const isActive = sec.id === activeSection.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    setCurrentIndex(0);
                    onSelectSection(sec);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>{sec.navLabel}</span>
                  <span
                    className={`text-[10px] px-1.5 rounded-full ${
                      isActive ? 'bg-slate-800 text-white' : 'bg-white text-slate-600'
                    }`}
                  >
                    {sec.cards.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <span className="flex items-center gap-1.5 text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
              <Tv2 className="w-3.5 h-3.5" />
              SLIDE {currentIndex + 1} OF {cards.length}
            </span>

            <button
              onClick={() => setHighlightPhrases(!highlightPhrases)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                highlightPhrases
                  ? 'bg-sky-50 border-sky-300 text-sky-900'
                  : 'bg-white border-slate-300 text-slate-600'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Phrases</span>
            </button>

            <button
              onClick={handleCopy}
              className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
              title="Copy slide text"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 transition-colors cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Slide Body */}
        <div className="p-8 sm:p-12 md:p-16 flex-1 flex flex-col justify-center text-center overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSection.id}-${currentCard.id}`}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-white text-sky-800 border border-slate-200 font-mono">
                {activeSection.title} • Card {currentCard.cardNumber}
              </div>

              <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-slate-950 tracking-tight font-['Outfit']">
                {currentCard.title}
              </h2>

              <div className="max-w-4xl mx-auto py-3">
                <p className="text-xl sm:text-3xl md:text-4xl text-slate-800 font-medium leading-snug">
                  {highlightPhrases
                    ? currentCard.highlightTokens.map((token, i) =>
                        token.isVerb ? (
                          <span
                            key={i}
                            className="font-bold text-sky-900 bg-sky-100 border-b-2 border-sky-400 px-1.5 py-0.5 rounded"
                          >
                            {token.text}
                          </span>
                        ) : (
                          <span key={i}>{token.text}</span>
                        )
                      )
                    : currentCard.text}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
                {currentCard.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-white text-slate-700 border border-slate-200 font-mono"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-between">
          <button
            onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-2">
            {cards.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all rounded-full cursor-pointer ${
                  idx === currentIndex ? 'w-7 h-2.5 bg-slate-950' : 'w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => currentIndex + 1 < cards.length && setCurrentIndex(currentIndex + 1)}
            disabled={currentIndex === cards.length - 1}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold bg-slate-950 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-all cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
