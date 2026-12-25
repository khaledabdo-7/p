import React, { useState } from 'react';
import { Sparkles, Eye, EyeOff, Tv2, ArrowLeft, Menu, X, Zap } from 'lucide-react';
import { level4SnowData } from '../../data/level4SnowData';

export default function SnowHeader({
  highlightPhrases,
  setHighlightPhrases,
  isBlurred,
  setIsBlurred,
  isLiteMode,
  setIsLiteMode,
  onOpenSlides,
  onSwitchToLevel1,
  onSwitchToSpain,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'snow-hero', label: 'Holiday' },
    { id: 'snow-apple', label: 'Apple Lineup' },
    { id: 'snow-brands', label: 'Other Brands' },
  ];

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: isLiteMode ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark + Top Nav */}
        <div className="flex items-center gap-7">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: isLiteMode ? 'auto' : 'smooth' })}
            className="flex items-center gap-2 text-left cursor-pointer focus:outline-none"
          >
            <span className="font-['Outfit'] font-black text-lg sm:text-xl tracking-tight text-slate-950">
              {level4SnowData.brandHeader.storeName}
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              {level4SnowData.brandHeader.level}
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium text-slate-700 hover:text-black transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right: Minimalist Controls */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={onSwitchToLevel1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Switch to Level 1 Presentation Page"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Level 1</span>
          </button>

          {onSwitchToSpain && (
            <button
              onClick={onSwitchToSpain}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 whitespace-nowrap transition-colors cursor-pointer"
              title="Open Spain & Alhambra 2D Story Page"
            >
              <span>Spain →</span>
            </button>
          )}

          <button
            onClick={() => setIsLiteMode(!isLiteMode)}
            title="Lighter mode for mobile processors (removes blur & shadows, keeps exact layout)"
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              isLiteMode
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isLiteMode ? 'Fast: ON' : 'Fast'}</span>
          </button>

          <button
            onClick={() => setHighlightPhrases(!highlightPhrases)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              highlightPhrases
                ? 'bg-sky-50 border-sky-300 text-sky-900'
                : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Phrases</span>
          </button>

          <button
            onClick={() => setIsBlurred(!isBlurred)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              isBlurred
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'
            }`}
          >
            {isBlurred ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{isBlurred ? 'Practice: ON' : 'Practice'}</span>
          </button>

          <button
            onClick={onOpenSlides}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-slate-950 hover:bg-slate-800 text-white transition-all cursor-pointer"
          >
            <Tv2 className="w-3.5 h-3.5" />
            <span>Present Slides</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setIsLiteMode(!isLiteMode)}
            className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1 ${
              isLiteMode
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-slate-300 text-slate-700'
            }`}
            title="Fast Mode"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isLiteMode ? 'Fast' : 'Lite'}</span>
          </button>
          <button
            onClick={onOpenSlides}
            className="px-3 py-1.5 rounded-full bg-slate-950 text-white text-xs font-semibold flex items-center gap-1"
          >
            <Tv2 className="w-3.5 h-3.5" />
            <span>Slides</span>
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-full border border-slate-200 text-slate-700"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-2">
            <button
              onClick={() => setIsLiteMode(!isLiteMode)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                isLiteMode ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'border-slate-300 text-slate-800'
              }`}
            >
              Fast: {isLiteMode ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => setHighlightPhrases(!highlightPhrases)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-300 text-slate-800"
            >
              Phrases: {highlightPhrases ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => setIsBlurred(!isBlurred)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-300 text-slate-800"
            >
              Practice: {isBlurred ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={onSwitchToLevel1}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-300 text-slate-800"
            >
              ← Level 1
            </button>
            {onSwitchToSpain && (
              <button
                onClick={onSwitchToSpain}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-50 border border-amber-300 text-amber-900 whitespace-nowrap"
              >
                Spain →
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
