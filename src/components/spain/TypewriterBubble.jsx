import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function TypewriterText({ text }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!text) return undefined;
    const timer = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 48);

    return () => window.clearInterval(timer);
  }, [text]);

  const displayed = text ? text.slice(0, count) : '';
  const isTyping = count < (text?.length || 0);

  return (
    <div className="text-xs sm:text-sm md:text-[15px] font-semibold tracking-tight text-[#142235] leading-tight min-h-[1.2em]">
      <span>{displayed}</span>
      {isTyping ? <span className="spain-caret" /> : null}
    </div>
  );
}

export default function TypewriterBubble({ text, bubbleKey, moodLabel }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={bubbleKey}
        initial={{ opacity: 0, y: 10, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 6, scale: 0.92 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="pointer-events-none select-none flex flex-col items-center"
      >
        <div
          className="spain-speech-bubble relative px-3.5 py-2 sm:px-4 sm:py-2.5 text-center whitespace-nowrap"
          role="status"
          aria-live="polite"
        >
          {moodLabel && (
            <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-amber-700 leading-none mb-1">
              {moodLabel}
            </div>
          )}
          <TypewriterText key={bubbleKey} text={text} />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
