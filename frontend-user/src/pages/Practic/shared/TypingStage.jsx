import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Sparkles, Target, Gauge, AlertTriangle } from 'lucide-react';

export function TypingStage({
  isTyping,
  streak,
  bursts = [],
  comboLabel,
  children,
  coachMsg,
  showCoach,
  currentCharacter,
  progress,
  wpm = 0,
  accuracy = 0,
  errors = 0,
  labels = {},
  lang = 'KH',
}) {
  const stageProgress = Math.min(100, Math.max(0, Number(progress) || 0));
  const hasMetrics = typeof progress === 'number';

  return (
    <div className="relative">
      {/* Subtle Ambient Glow when typing */}
      <motion.div
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-r from-amber-500/10 via-rose-500/5 to-sky-500/10 blur-2xl"
        animate={{ opacity: isTyping ? 0.9 : 0.3 }}
        transition={{ duration: 0.4 }}
      />

      {/* Floating Key Bursts */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-visible">
        <AnimatePresence>
          {bursts.map((b) => (
            <motion.span
              key={b.id}
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{
                opacity: 0,
                x: b.dx,
                y: b.dy,
                scale: 0.5,
                rotate: b.rot,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute select-none text-sm font-bold"
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                color: b.isBackspace ? '#f87171' : '#fbbf24',
              }}
            >
              {b.char}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* Streak Badge */}
      <AnimatePresence>
        {streak > 3 && (
          <motion.div
            key={streak}
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="pointer-events-none absolute -top-4 right-4 z-30 flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-zinc-900/90 px-3 py-1 text-xs font-bold text-amber-300 shadow-lg backdrop-blur-md"
          >
            <Zap className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {streak} {comboLabel}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Coach Bubble */}
      <AnimatePresence>
        {showCoach && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="pointer-events-none absolute -top-12 right-6 z-30 flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-zinc-100 shadow-xl backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            {coachMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {hasMetrics && (
        <div className="relative z-10 mb-4 rounded-2xl border border-amber-300/20 bg-gradient-to-r from-blue-950/85 via-slate-950/90 to-amber-950/35 p-4 shadow-lg sm:p-5">
          <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200/30 bg-amber-300/10 font-khmer text-2xl font-black text-amber-100 shadow-[0_0_22px_rgba(251,191,36,0.12)]">
                {currentCharacter === ' ' ? '␣' : currentCharacter || '✓'}
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200/70">
                  {labels.currentTargetLabel || (lang === 'EN' ? 'Next character' : 'តួអក្សរបន្ទាប់')}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {lang === 'EN' ? 'Keep your eyes on the target.' : 'សូមផ្តោតលើតួអក្សរគោលដៅ។'}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-300">
                  <Target className="h-3.5 w-3.5 text-amber-300" />
                  {labels.progressLabel || (lang === 'EN' ? 'Progress' : 'វឌ្ឍនភាព')}
                </span>
                <span className="font-mono font-bold text-amber-200">{stageProgress}%</span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-label={labels.progressLabel || (lang === 'EN' ? 'Progress' : 'វឌ្ឍនភាព')}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stageProgress}
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-amber-100"
                  animate={{ width: `${stageProgress}%` }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              {
                label: labels.wpmLabel || 'WPM',
                value: wpm,
                icon: Gauge,
                color: 'text-sky-300',
              },
              {
                label: labels.accuracyLabel || (lang === 'EN' ? 'Accuracy' : 'ភាពត្រឹមត្រូវ'),
                value: `${accuracy}%`,
                icon: Target,
                color: 'text-emerald-300',
              },
              {
                label: labels.errorsLabel || (lang === 'EN' ? 'Errors' : 'កំហុស'),
                value: errors,
                icon: AlertTriangle,
                color: 'text-rose-300',
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2.5"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 sm:text-xs">
                    <Icon className={`h-3.5 w-3.5 ${stat.color}`} />
                    {stat.label}
                  </div>
                  <p className={`mt-1 font-mono text-lg font-black sm:text-xl ${stat.color}`}>
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}