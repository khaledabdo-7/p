import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { spainStoryScenes } from '../data/spainStoryData';
import TypewriterBubble from '../components/spain/TypewriterBubble';
import '../styles/spain-story.css';

export default function SpainStoryPage({ onSwitchToLevel1, onSwitchToLevel4 }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [poseIndex, setPoseIndex] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const scene = spainStoryScenes[sceneIndex];
  const currentPose = scene.poses[poseIndex] || scene.poses[0];
  const currentPhrase = currentPose.phrases[phraseIndex % currentPose.phrases.length];
  const teacherPhrase = scene.teacher
    ? scene.teacher.phrases[phraseIndex % scene.teacher.phrases.length]
    : '';

  // Sync sky tone class on html for seamless edge blending
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('spain-sky-indigo', scene.skyTone === 'indigo');
    root.classList.toggle('spain-sky-cream', scene.skyTone === 'cream');
    return () => {
      root.classList.remove('spain-sky-indigo', 'spain-sky-cream');
    };
  }, [scene.skyTone]);

  // Silently preload all scene backgrounds & poses after mount for instant switching
  useEffect(() => {
    const urls = new Set();
    spainStoryScenes.forEach((sc) => {
      urls.add(sc.bgImage);
      sc.poses.forEach((p) => urls.add(p.src));
      if (sc.teacher) urls.add(sc.teacher.src);
    });
    const timer = window.setTimeout(() => {
      urls.forEach((url) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, []);

  // Reset pose and phrase when switching scenes
  const goToScene = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(spainStoryScenes.length - 1, idx));
    setSceneIndex(clamped);
    setPoseIndex(0);
    setPhraseIndex(0);
  }, []);

  const stepCharacterState = useCallback((delta = 1) => {
    if (scene.poses.length > 1) {
      setPoseIndex((prev) => (prev + delta + scene.poses.length) % scene.poses.length);
    }
    setPhraseIndex((prev) => prev + 1);
  }, [scene.poses.length]);

  const handleCharacterClick = useCallback(() => {
    stepCharacterState(1);
  }, [stepCharacterState]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Full keyboard navigation (no mouse/scroll needed during presentation)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToScene((sceneIndex + 1) % spainStoryScenes.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToScene((sceneIndex - 1 + spainStoryScenes.length) % spainStoryScenes.length);
      } else if (e.key === 'ArrowDown' || e.key === 'p' || e.key === 'P' || e.key === 'Enter') {
        e.preventDefault();
        stepCharacterState(1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepCharacterState(-1);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        goToScene(Number(e.key) - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sceneIndex, goToScene, stepCharacterState, toggleFullscreen]);

  const isIndigo = scene.skyTone === 'indigo';
  const isCream = scene.skyTone === 'cream';
  const stageBg = isIndigo ? '#46618f' : isCream ? '#f4ede1' : '#93c4f3';

  return (
    <div
      className="relative w-full min-h-dvh overflow-x-hidden select-none transition-colors duration-500"
      style={{ backgroundColor: stageBg }}
    >
      {/* =========================================================
          DESKTOP / LANDSCAPE (>= 768px): Full-bleed edge-to-edge
          ========================================================= */}
      <div className="hidden md:block relative w-screen h-dvh overflow-hidden">
        {/* Background 2D Illustrated Scene */}
        <AnimatePresence mode="wait">
          <motion.img
            key={`d-${scene.id}`}
            src={scene.bgImage}
            alt={scene.bgAlt}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="w-full h-full object-cover object-bottom pointer-events-none select-none transition-[filter] duration-500"
            style={{ filter: scene.bgFilter || 'none' }}
            draggable={false}
          />
        </AnimatePresence>

        {/* Top Sky Overlay: Centered Pill Navbar + Editorial Headline */}
        <div className="absolute inset-x-0 top-0 z-30 flex flex-col items-center pt-5 lg:pt-6 px-6 pointer-events-none">
          <nav
            className="pointer-events-auto flex items-center gap-1.5 px-1.5 py-1 rounded-full border shadow-sm backdrop-blur-md transition-colors duration-300"
            style={{
              backgroundColor: isIndigo ? 'rgba(24, 35, 58, 0.72)' : 'rgba(255, 255, 255, 0.86)',
              borderColor: isIndigo ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 28, 46, 0.12)',
            }}
            aria-label="Spain story navigation"
          >
            <button
              onClick={onSwitchToLevel1}
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                isIndigo
                  ? 'text-slate-200 hover:bg-white/15'
                  : 'text-slate-600 hover:bg-slate-900/10 hover:text-slate-950'
              }`}
              title="Back to Level 1 Presentation"
            >
              L1
            </button>
            <button
              onClick={onSwitchToLevel4}
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                isIndigo
                  ? 'text-slate-200 hover:bg-white/15'
                  : 'text-slate-600 hover:bg-slate-900/10 hover:text-slate-950'
              }`}
              title="Open Apple Holiday Showcase"
            >
              Apple
            </button>

            <span className={`w-px h-4 mx-0.5 ${isIndigo ? 'bg-white/20' : 'bg-slate-900/15'}`} />

            {spainStoryScenes.map((item, idx) => {
              const active = idx === sceneIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => goToScene(idx)}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? isIndigo
                        ? 'bg-[#fffdf8] text-[#142235] shadow-sm'
                        : 'bg-[#142235] text-white shadow-sm'
                      : isIndigo
                        ? 'text-slate-200 hover:bg-white/15'
                        : 'text-slate-700 hover:bg-slate-900/10'
                  }`}
                >
                  <span className="opacity-65 font-mono text-[10px]">{item.number}</span>
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}

            <span className={`w-px h-4 mx-0.5 ${isIndigo ? 'bg-white/20' : 'bg-slate-900/15'}`} />

            <button
              onClick={toggleFullscreen}
              className={`inline-flex items-center justify-center p-1.5 rounded-full transition-colors cursor-pointer ${
                isIndigo
                  ? 'text-slate-200 hover:bg-white/15'
                  : 'text-slate-700 hover:bg-slate-900/10'
              }`}
              title="Toggle fullscreen (F)"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </nav>

          <AnimatePresence mode="wait">
            <motion.div
              key={`dt-${scene.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="text-center mt-6 lg:mt-7"
            >
              <h1
                className={`spain-editorial-font text-[clamp(2rem,4.1vw,3.8rem)] leading-[1.06] font-normal ${
                  isIndigo ? 'text-[#fffdf8]' : 'text-[#111f32]'
                }`}
              >
                <span className="block">{scene.titleLine1}</span>
                <span className="italic block">{scene.titleItalic}</span>
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Teacher Character Layer (Scenes 2, 3, 4) */}
        {scene.teacher && (
          <div
            className="absolute z-20 -translate-x-1/2 flex flex-col items-center h-[48dvh] bottom-[9dvh]"
            style={{ left: scene.teacher.left }}
          >
            <div className="absolute bottom-full mb-3 z-30 flex justify-center">
              <TypewriterBubble
                text={teacherPhrase}
                moodLabel={scene.teacher.moodLabel}
                bubbleKey={`dtch-${scene.id}-${phraseIndex}`}
              />
            </div>

            <button
              type="button"
              onClick={handleCharacterClick}
              className="relative h-full w-auto cursor-pointer focus:outline-none flex items-end justify-center active:scale-[0.985] transition-transform"
              title="Click or press ↑ / ↓ / Enter / P to cycle dialogue"
            >
              <div
                className="absolute bottom-[0.6%] left-1/2 -translate-x-1/2 h-[4.2%] rounded-full pointer-events-none"
                style={{
                  width: scene.teacher.shadowWidth,
                  background: 'radial-gradient(ellipse at center, rgba(24, 18, 12, 0.36) 0%, rgba(24, 18, 12, 0) 72%)',
                }}
              />
              <img
                src={scene.teacher.src}
                alt={scene.teacher.alt}
                className="relative z-10 h-full w-auto max-w-none object-contain spain-char-idle"
                draggable={false}
              />
            </button>
          </div>
        )}

        {/* Desktop Interactive 2D Character Layer */}
        <div
          className="absolute z-20 -translate-x-1/2 flex flex-col items-center h-[48dvh] bottom-[9dvh]"
          style={{ left: scene.character.left }}
        >
          <div className="absolute bottom-full mb-3 z-30 flex justify-center">
            <TypewriterBubble
              text={currentPhrase}
              moodLabel={currentPose.moodLabel}
              bubbleKey={`d-${scene.id}-${poseIndex}-${phraseIndex}`}
            />
          </div>

          <button
            type="button"
            onClick={handleCharacterClick}
            className="relative h-full w-auto cursor-pointer focus:outline-none flex items-end justify-center active:scale-[0.985] transition-transform"
            title="Click or press ↑ / ↓ / Enter / P to switch pose & phrase"
          >
            <div
              className="absolute bottom-[0.6%] left-1/2 -translate-x-1/2 h-[4.2%] rounded-full pointer-events-none"
              style={{
                width: scene.character.shadowWidth,
                background: 'radial-gradient(ellipse at center, rgba(24, 18, 12, 0.36) 0%, rgba(24, 18, 12, 0) 72%)',
              }}
            />

            <AnimatePresence mode="wait">
              <motion.img
                key={`dp-${scene.id}-${poseIndex}`}
                src={currentPose.src}
                alt={currentPose.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: 'easeOut' }}
                className="relative z-10 h-full w-auto max-w-none object-contain spain-char-idle"
                style={{ filter: currentPose.filter || 'none' }}
                draggable={false}
              />
            </AnimatePresence>
          </button>
        </div>

        {/* Desktop Bottom Dock: Prev · Single-line Keyword Strip · Next */}
        <div className="absolute inset-x-0 bottom-4 px-6 z-30 flex items-end justify-between gap-3 pointer-events-none">
          <button
            type="button"
            onClick={() => goToScene((sceneIndex - 1 + spainStoryScenes.length) % spainStoryScenes.length)}
            className="pointer-events-auto shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#142235]/85 hover:bg-[#142235] text-white text-xs font-semibold backdrop-blur-sm border border-white/15 shadow-md transition-transform hover:scale-105 cursor-pointer"
            title="Previous scene (←)"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={`dd-${scene.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-center justify-center flex-nowrap gap-x-3.5 px-4 py-1.5 rounded-full bg-[#fffdf8]/95 border-2 border-[#2b2420] shadow-[0_10px_24px_rgba(15,28,46,0.22)] backdrop-blur-sm max-w-[min(86%,940px)] overflow-x-auto"
            >
              {scene.hotspots.map((spot, idx) => (
                <div key={spot.id} className="flex items-center gap-1.5 shrink-0">
                  {idx > 0 && <span className="w-px h-4 bg-[#2b2420]/15 mr-1" />}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 whitespace-nowrap">
                    {spot.label}
                  </span>
                  <div className="flex items-center gap-1">
                    {spot.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded-full bg-[#f0ece3] text-[#142235] text-[10px] font-semibold whitespace-nowrap leading-snug"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => goToScene((sceneIndex + 1) % spainStoryScenes.length)}
            className="pointer-events-auto shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#142235]/85 hover:bg-[#142235] text-white text-xs font-semibold backdrop-blur-sm border border-white/15 shadow-md transition-transform hover:scale-105 cursor-pointer"
            title="Next scene (→ or Space)"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* =========================================================
          MOBILE / PORTRAIT (< 768px): Uncropped 16:9 scene locked
          with character + clean header & wrapped keyword cards
          ========================================================= */}
      <div className="md:hidden min-h-dvh w-full flex flex-col justify-between px-3 pt-3 pb-5 gap-4">
        {/* Top: Compact Navbar with ALL 5 scene tabs visible + Headline */}
        <div className="flex flex-col items-center gap-4">
          <nav
            className="flex items-center justify-between w-full max-w-md px-1.5 py-1 rounded-full border shadow-sm backdrop-blur-md"
            style={{
              backgroundColor: isIndigo ? 'rgba(24, 35, 58, 0.78)' : 'rgba(255, 255, 255, 0.9)',
              borderColor: isIndigo ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 28, 46, 0.12)',
            }}
            aria-label="Mobile Spain story navigation"
          >
            <div className="flex items-center gap-0.5">
              <button
                onClick={onSwitchToLevel1}
                className={`px-2 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                  isIndigo ? 'text-slate-200' : 'text-slate-600'
                }`}
              >
                L1
              </button>
              <button
                onClick={onSwitchToLevel4}
                className={`px-2 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                  isIndigo ? 'text-slate-200' : 'text-slate-600'
                }`}
              >
                Apple
              </button>
            </div>

            <div className="flex items-center gap-1">
              {spainStoryScenes.map((item, idx) => {
                const active = idx === sceneIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => goToScene(idx)}
                    aria-label={`Scene ${item.number}: ${item.shortLabel}`}
                    className={`w-7 h-7 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                      active
                        ? isIndigo
                          ? 'bg-[#fffdf8] text-[#142235] shadow-sm'
                          : 'bg-[#142235] text-white shadow-sm'
                        : isIndigo
                          ? 'text-slate-200 bg-white/10'
                          : 'text-slate-700 bg-slate-900/5'
                    }`}
                  >
                    {item.number}
                  </button>
                );
              })}
            </div>
          </nav>

          <AnimatePresence mode="wait">
            <motion.div
              key={`mt-${scene.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-center px-2"
            >
              <h1
                className={`spain-editorial-font text-[1.75rem] leading-[1.08] font-normal ${
                  isIndigo ? 'text-[#fffdf8]' : 'text-[#111f32]'
                }`}
              >
                <span className="block">{scene.titleLine1}</span>
                <span className="italic block">{scene.titleItalic}</span>
              </h1>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Middle: Full UNCROPPED 16:9 Scene (character locked mathematically to floor) */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-xl border border-black/10">
          <AnimatePresence mode="wait">
            <motion.img
              key={`m-${scene.id}`}
              src={scene.bgImage}
              alt={scene.bgAlt}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.28 }}
              className="w-full h-full object-cover pointer-events-none select-none"
              style={{ filter: scene.bgFilter || 'none' }}
              draggable={false}
            />
          </AnimatePresence>

          {/* Mobile Teacher Character Layer (locked inside 16:9 frame) */}
          {scene.teacher && (
            <div
              className="absolute z-20 -translate-x-1/2 flex flex-col items-center"
              style={{
                left: scene.teacher.left,
                bottom: '5.5%',
                height: `${scene.teacher.heightPct}%`,
              }}
            >
              <div className="absolute bottom-full mb-1 z-30 flex justify-center scale-[0.66] origin-bottom">
                <TypewriterBubble
                  text={teacherPhrase}
                  moodLabel={scene.teacher.moodLabel}
                  bubbleKey={`mtch-${scene.id}-${phraseIndex}`}
                />
              </div>

              <button
                type="button"
                onClick={handleCharacterClick}
                className="relative h-full w-auto cursor-pointer focus:outline-none flex items-end justify-center active:scale-[0.98]"
                aria-label="Tap to cycle dialogue"
              >
                <div
                  className="absolute bottom-[0.6%] left-1/2 -translate-x-1/2 h-[4.5%] rounded-full pointer-events-none"
                  style={{
                    width: scene.teacher.shadowWidth,
                    background: 'radial-gradient(ellipse at center, rgba(24, 18, 12, 0.38) 0%, rgba(24, 18, 12, 0) 72%)',
                  }}
                />
                <img
                  src={scene.teacher.src}
                  alt={scene.teacher.alt}
                  className="relative z-10 h-full w-auto max-w-none object-contain spain-char-idle"
                  draggable={false}
                />
              </button>
            </div>
          )}

          {/* Character strictly anchored inside 16:9 frame — NEVER stands on a chair/table! */}
          <div
            className="absolute z-20 -translate-x-1/2 flex flex-col items-center"
            style={{
              left: scene.character.left,
              bottom: '5.5%',
              height: `${scene.character.heightPct}%`,
            }}
          >
            <div className="absolute bottom-full mb-1 z-30 flex justify-center scale-[0.72] origin-bottom">
              <TypewriterBubble
                text={currentPhrase}
                moodLabel={currentPose.moodLabel}
                bubbleKey={`m-${scene.id}-${poseIndex}-${phraseIndex}`}
              />
            </div>

            <button
              type="button"
              onClick={handleCharacterClick}
              className="relative h-full w-auto cursor-pointer focus:outline-none flex items-end justify-center active:scale-[0.98]"
              aria-label="Tap to switch pose and message"
            >
              <div
                className="absolute bottom-[0.6%] left-1/2 -translate-x-1/2 h-[4.5%] rounded-full pointer-events-none"
                style={{
                  width: scene.character.shadowWidth,
                  background: 'radial-gradient(ellipse at center, rgba(24, 18, 12, 0.38) 0%, rgba(24, 18, 12, 0) 72%)',
                }}
              />
              <AnimatePresence mode="wait">
                <motion.img
                  key={`mp-${scene.id}-${poseIndex}`}
                  src={currentPose.src}
                  alt={currentPose.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="relative z-10 h-full w-auto max-w-none object-contain spain-char-idle"
                  style={{ filter: currentPose.filter || 'none' }}
                  draggable={false}
                />
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Bottom: Clean Wrapped Keyword Cards (ZERO truncation) + Prev / Next */}
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`md-${scene.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="w-full rounded-2xl bg-[#fffdf8]/95 border-2 border-[#2b2420] px-3.5 py-3 shadow-md flex flex-col gap-2"
            >
              {scene.hotspots.map((spot) => (
                <div key={spot.id} className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 mr-1">
                    {spot.label}:
                  </span>
                  {spot.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-full bg-[#f0ece3] text-[#142235] text-[11px] font-semibold leading-snug"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => goToScene((sceneIndex - 1 + spainStoryScenes.length) % spainStoryScenes.length)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#142235] text-white text-xs font-semibold shadow-md cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={handleCharacterClick}
              className="inline-flex items-center px-3.5 py-2 rounded-full bg-[#fffdf8] text-[#142235] border-2 border-[#2b2420] text-xs font-bold shadow-sm cursor-pointer"
            >
              Tap Pose ({poseIndex + 1}/{scene.poses.length})
            </button>

            <button
              type="button"
              onClick={() => goToScene((sceneIndex + 1) % spainStoryScenes.length)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#142235] text-white text-xs font-semibold shadow-md cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
