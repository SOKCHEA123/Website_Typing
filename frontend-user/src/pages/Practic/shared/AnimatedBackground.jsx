import React from 'react';
import { motion } from 'framer-motion';

const GLYPHS = ['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច', 'ជ', 'ញ'];
const PARTICLES = Array.from({ length: 18 }, (_, index) => ({
  top: `${8 + ((index * 37) % 84)}%`,
  left: `${5 + ((index * 53) % 90)}%`,
  delay: index * 0.32,
  duration: 4 + (index % 4),
}));

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#172554_0%,#09090b_58%,#09090b_100%)]" />

      <div
        className="absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(251,191,36,.34) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,.34) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <motion.div
        className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-amber-500/10 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 blur-[120px]"
        animate={{ x: [0, -40, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-sky-500/10 blur-[120px]"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="absolute inset-5 rounded-[2rem] border border-amber-300/[0.08] sm:inset-8 sm:rounded-[2.5rem]" />
      <div className="absolute inset-8 rounded-[1.7rem] border border-sky-300/[0.06] sm:inset-12 sm:rounded-[2rem]" />

      <svg
        viewBox="0 0 1200 360"
        className="absolute inset-x-0 bottom-0 h-48 w-full text-amber-200/[0.12] sm:h-64"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="2">
          <path d="M110 344h980M190 344v-78h820v78M260 266v-54h680v54M340 212v-66h520v66M445 146v-62h310v62M535 84V52h130v32M600 52V24" />
          <path d="M224 266l36-34 36 34m608 0 36-34 36 34M316 212l24-28 24 28m496 0 24-28 24 28M422 146l23-28 23 28m264 0 23-28 23 28M520 84l15-18 15 18m100 0 15-18 15 18" />
          <path d="M300 344v-42h72v42m456 0v-42h72v42M480 212v-44h48v44m144 0v-44h48v44M568 344v-56h64v56" />
        </g>
      </svg>

      {PARTICLES.map((particle, index) => (
        <motion.span
          key={`particle-${index}`}
          className="absolute h-1 w-1 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
          style={{ top: particle.top, left: particle.left }}
          animate={{ opacity: [0.12, 0.85, 0.12], y: [0, -14, 0], scale: [0.7, 1.25, 0.7] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {GLYPHS.map((char, i) => (
        <motion.span
          key={i}
          className="absolute select-none font-bold text-amber-100/[0.045]"
          style={{
            top: `${10 + (i * 11) % 80}%`,
            left: `${6 + (i * 17) % 88}%`,
            fontSize: `${64 + (i % 3) * 32}px`,
          }}
          animate={{ y: [0, -24, 0], rotate: [0, i % 2 === 0 ? 6 : -6, 0] }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.8,
          }}
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
}