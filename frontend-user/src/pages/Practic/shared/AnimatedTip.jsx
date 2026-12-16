import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { COPY, FINGER_GUIDE } from '../utils/constants';

export function AnimatedTip({ fingerInfo, lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const tips = t.typingTips;
  const [tipIndex, setTipIndex] = useState(0);
  const activeFinger = fingerInfo?.fingerId ? FINGER_GUIDE[fingerInfo.fingerId] : null;

  useEffect(() => {
    if (tips.length < 2) return undefined;
    const timerId = window.setInterval(() => {
      setTipIndex((current) => (current + 1) % tips.length);
    }, 5000);
    return () => window.clearInterval(timerId);
  }, [tips.length]);

  return (
    <aside className="mt-5 grid gap-3 rounded-2xl border border-amber-300/25 bg-gradient-to-br from-blue-950/85 via-slate-950/90 to-amber-950/30 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.4)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:p-5">
      <div
        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3"
        aria-live="polite"
      >
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 text-lg font-black text-white shadow-lg"
          style={{
            backgroundColor: activeFinger ? `${activeFinger.color}55` : 'rgba(251,191,36,.12)',
            boxShadow: activeFinger ? `0 0 22px ${activeFinger.color}44` : undefined,
          }}
        >
          {fingerInfo?.keyLabel || <Sparkles className="h-5 w-5 text-amber-300" />}
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-200/70">
            {t.activeFingerLabel}
          </p>
          <p className="mt-1 truncate text-sm font-bold text-white">
            {activeFinger ? activeFinger[lang] : t.guideTitle}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
            {activeFinger ? t.fingerInstruction : t.pressKeyHint}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-amber-200/10 bg-black/20 p-3">
        <Sparkles className="h-5 w-5 shrink-0 text-amber-300" />
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-200/70">
            {t.typingTipsTitle}
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={tipIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22 }}
              className="mt-1 text-sm leading-relaxed text-slate-200"
              aria-live="polite"
            >
              {tips[tipIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}
