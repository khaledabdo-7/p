import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, Sparkles, Copy, Check, ArrowRight, Star } from 'lucide-react';
import { level4SnowData } from '../../data/level4SnowData';

function renderSnowTokens(tokens, plainText, highlightPhrases) {
  if (!highlightPhrases) return plainText;
  return tokens.map((token, idx) =>
    token.isHighlight ? (
      <span
        key={idx}
        title={token.note || 'Key commercial phrase'}
        className="font-bold text-sky-900 bg-sky-100 border-b-2 border-sky-400 px-1.5 py-0.5 rounded cursor-help"
      >
        {token.text}
      </span>
    ) : (
      <span key={idx}>{token.text}</span>
    )
  );
}

export default function SnowShowcaseSections({ highlightPhrases, isBlurred, isLiteMode }) {
  const [selectedAppleId, setSelectedAppleId] = useState('iphone-pro');
  const [selectedBrandId, setSelectedBrandId] = useState('samsung');
  const [copiedKey, setCopiedKey] = useState(null);

  const selectedApple =
    level4SnowData.appleLineup.find((item) => item.id === selectedAppleId) ||
    level4SnowData.appleLineup[0];

  const selectedBrand =
    level4SnowData.otherBrands.find((b) => b.id === selectedBrandId) ||
    level4SnowData.otherBrands[0];

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: isLiteMode ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10 sm:space-y-14">
      {/* =================================================================
          BANNER 1: HERO SNOW DIORAMA ("Holiday memories made here")
         ================================================================= */}
      <section id="snow-hero" className="pt-4">
        <div className="relative rounded-[2rem] overflow-hidden bg-[#f3f5fa] border border-slate-200/80 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[460px] lg:min-h-[540px]">
            <img
              src={level4SnowData.heroBanner.image}
              alt="Apple Holiday Snow Showcase featuring iPhone 18 Pro, iPhone Fold, Apple Watch, and AirPods Pro"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover object-right"
            />

            <div
              className="hidden lg:block absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(248,250,255,0.96) 0%, rgba(248,250,255,0.88) 40%, rgba(248,250,255,0.12) 64%, rgba(248,250,255,0) 100%)',
              }}
            />

            {/* Left Typography & Ad Hook */}
            <div className="lg:col-span-6 relative z-10 p-7 sm:p-12 lg:p-14 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>{level4SnowData.heroBanner.eyebrow}</span>
              </div>

              <h1 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
                {level4SnowData.heroBanner.title}
              </h1>

              <p className="text-base sm:text-xl text-slate-700 leading-relaxed max-w-xl">
                {level4SnowData.heroBanner.subtitle}
              </p>

              {/* Crisp Pill Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToSection('snow-apple')}
                  className="px-6 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  Recommend iPhone 18 Pro
                </button>
                <button
                  onClick={() => scrollToSection('snow-brands')}
                  className="px-5 py-2.5 rounded-full border border-slate-900 text-slate-950 hover:bg-slate-950 hover:text-white text-sm font-semibold transition-all cursor-pointer"
                >
                  Explore Other Brands
                </button>
              </div>

              {/* Spoken Ad Opening Card */}
              <div className="snow-card-glass rounded-2xl p-4 sm:p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  <span>Opening Ad Script • Khaled</span>
                  <button
                    onClick={() => handleCopy('hero', level4SnowData.heroBanner.adHookText)}
                    className="flex items-center gap-1 text-slate-600 hover:text-slate-950 cursor-pointer"
                  >
                    {copiedKey === 'hero' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedKey === 'hero' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p
                  className={`text-base sm:text-lg text-slate-900 font-medium leading-relaxed transition-all ${
                    isBlurred ? 'blur-sm hover:blur-none select-none' : ''
                  }`}
                >
                  {renderSnowTokens(
                    level4SnowData.heroBanner.highlightTokens,
                    level4SnowData.heroBanner.adHookText,
                    highlightPhrases
                  )}
                </p>
              </div>
            </div>

            {/* Mobile Diorama Image */}
            <div className="lg:hidden px-4 pb-6">
              <img
                src={level4SnowData.heroBanner.image}
                alt="Apple Holiday Snow Showcase"
                className="w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* 4 Clean Category Preview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
          {level4SnowData.appleLineup.map((item) => {
            const isSelected = item.id === selectedAppleId;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSelectedAppleId(item.id);
                  scrollToSection('snow-apple');
                }}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#f4f7fc] border-slate-900 shadow-sm'
                    : 'bg-[#f7f8fc] hover:bg-[#eff3fa] border-slate-200/80'
                }`}
              >
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-700 mb-1">
                  {item.badge}
                </div>
                <div className="font-['Outfit'] font-bold text-base sm:text-lg text-slate-950">
                  {item.name}
                </div>
                <div className="text-xs text-slate-600 mt-1 line-clamp-2">{item.tagline}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          BANNER 2: APPLE LINEUP IN THE SNOW ("Give more than a gift")
         ================================================================= */}
      <section id="snow-apple" className="space-y-5">
        <div className="relative rounded-[2rem] overflow-hidden bg-[#eef1f8] border border-slate-200/80 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px] lg:min-h-[540px]">
            <img
              src={level4SnowData.giftBanner.image}
              alt="iPhone 18 Pro, iPhone Fold, and Apple Watch in crisp winter snow"
              className="hidden lg:block absolute inset-0 w-full h-full object-cover object-right"
            />
            <div
              className="hidden lg:block absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(242,245,252,0.96) 0%, rgba(242,245,252,0.82) 34%, rgba(242,245,252,0.08) 50%, rgba(242,245,252,0) 100%)',
              }}
            />

            <div className="lg:col-span-5 relative z-10 p-6 sm:p-10 lg:p-12 space-y-5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
                {level4SnowData.giftBanner.eyebrow}
              </div>

              <h2 className="font-['Outfit'] text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
                {level4SnowData.giftBanner.title}
              </h2>

              <p className="text-base sm:text-lg text-slate-700">
                {level4SnowData.giftBanner.subtitle}
              </p>

              {/* Interactive Device Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {level4SnowData.appleLineup.map((item) => {
                  const active = item.id === selectedAppleId;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedAppleId(item.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-slate-950 border-slate-950 text-white'
                          : 'bg-white/90 border-slate-300 text-slate-800 hover:border-slate-900'
                      }`}
                    >
                      {item.id === 'iphone-pro' ? '★ ' : ''}
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {/* Frosted Snow Pitch Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedApple.id}
                  initial={isLiteMode ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={isLiteMode ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: isLiteMode ? 0 : 0.2 }}
                  className="snow-card-glass rounded-2xl p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold uppercase tracking-wider text-sky-800">
                        {selectedApple.id === 'iphone-pro' && (
                          <Star className="w-3 h-3 fill-current text-amber-500" />
                        )}
                        {selectedApple.badge}
                      </span>
                      <h3 className="font-['Outfit'] text-xl font-bold text-slate-950">
                        {selectedApple.name}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleCopy(selectedApple.id, selectedApple.text)}
                      className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      title="Copy script"
                    >
                      {copiedKey === selectedApple.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedKey === selectedApple.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selectedApple.specs.map((spec) => (
                      <span
                        key={spec}
                        className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium border border-slate-200"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <p
                    className={`text-base sm:text-xl text-slate-900 font-medium leading-relaxed transition-all ${
                      isBlurred ? 'blur-sm hover:blur-none select-none' : ''
                    }`}
                  >
                    {renderSnowTokens(
                      selectedApple.highlightTokens,
                      selectedApple.text,
                      highlightPhrases
                    )}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile Banner Image */}
            <div className="lg:hidden px-4 pb-6">
              <img
                src={level4SnowData.giftBanner.image}
                alt="iPhone 18 Pro, iPhone Fold & Apple Watch Snow Scene"
                className="w-full rounded-2xl object-cover shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          BANNER 3: OTHER BRANDS (SAMSUNG & XIAOMI — 2 FEATURES EACH)
         ================================================================= */}
      <section id="snow-brands" className="space-y-6">
        <div className="rounded-[2rem] overflow-hidden bg-[#f1f3fa] border border-slate-200/80 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
                  {level4SnowData.otherBrandsBanner.eyebrow}
                </div>
                <h2 className="font-['Outfit'] text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                  {level4SnowData.otherBrandsBanner.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-700">
                  {level4SnowData.otherBrandsBanner.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {level4SnowData.otherBrands.map((brand) => {
                  const isActive = brand.id === selectedBrandId;
                  return (
                    <div
                      key={brand.id}
                      onClick={() => setSelectedBrandId(brand.id)}
                      className={`rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer space-y-3 ${
                        isActive
                          ? 'bg-white border-slate-950 shadow-md'
                          : 'bg-white/75 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-sky-800">
                          {brand.brand}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {brand.tagline}
                        </span>
                      </div>
                      <h3 className="font-['Outfit'] text-lg font-bold text-slate-950">
                        {brand.model}
                      </h3>

                      <div className="space-y-2">
                        {brand.features.map((f) => (
                          <div key={f.number} className="text-xs text-slate-700 leading-relaxed">
                            <span className="font-bold text-slate-950">
                              {f.number}. {f.title}:
                            </span>{' '}
                            {f.detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Active Brand Spoken Script */}
              <div className="snow-card-glass rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
                    Spoken Pitch • {selectedBrand.brand} ({selectedBrand.model})
                  </span>
                  <button
                    onClick={() => handleCopy(selectedBrand.id, selectedBrand.text)}
                    className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedKey === selectedBrand.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedKey === selectedBrand.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <p
                  className={`text-base sm:text-xl text-slate-900 font-medium leading-relaxed transition-all ${
                    isBlurred ? 'blur-sm hover:blur-none select-none' : ''
                  }`}
                >
                  {renderSnowTokens(
                    selectedBrand.highlightTokens,
                    selectedBrand.text,
                    highlightPhrases
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 p-4 lg:p-6 h-full flex items-center">
              <img
                src={level4SnowData.otherBrandsBanner.image}
                alt="Samsung flagship with stylus and Xiaomi flagship with circular camera in snow"
                className="w-full h-full max-h-[460px] object-cover rounded-2xl border border-white shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Closing Snow Finale Strip */}
        <div className="rounded-[2rem] bg-gradient-to-r from-[#eef2fa] via-[#f7f9fd] to-[#eef2fa] border border-slate-200 p-7 sm:p-10 text-center space-y-5">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
            {level4SnowData.finale.eyebrow}
          </span>
          <h3 className="font-['Outfit'] text-2xl sm:text-4xl font-extrabold text-slate-950 max-w-3xl mx-auto leading-tight">
            {level4SnowData.finale.title}
          </h3>
          <p
            className={`text-base sm:text-xl text-slate-800 max-w-3xl mx-auto leading-relaxed transition-all ${
              isBlurred ? 'blur-sm hover:blur-none select-none' : ''
            }`}
          >
            {renderSnowTokens(
              level4SnowData.finale.highlightTokens,
              level4SnowData.finale.text,
              highlightPhrases
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              iPhone 18 Pro Recommended
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Samsung: 2 Features
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Xiaomi: 2 Features
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => handleCopy('finale', level4SnowData.finale.text)}
              className="px-5 py-2.5 rounded-full border border-slate-900 text-slate-950 hover:bg-slate-950 hover:text-white text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer"
            >
              {copiedKey === 'finale' ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>{copiedKey === 'finale' ? 'Copied Closing' : 'Copy Closing'}</span>
            </button>
            <button
              onClick={() => {
                if (!isLiteMode) {
                  confetti({ particleCount: 55, spread: 70, origin: { y: 0.7 } });
                }
              }}
              className="px-6 py-2.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Finish Presentation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
