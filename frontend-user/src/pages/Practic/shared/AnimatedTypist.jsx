import React from 'react';
import { motion } from 'framer-motion';

export function AnimatedTypist({ isTyping }) {
  return (
    <div className="pointer-events-none relative h-full w-full" aria-hidden="true">
      <svg viewBox="0 0 220 210" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Keyboard Base */}
        <rect x="40" y="156" width="140" height="26" rx="6" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
        <g fill="#3f3f46">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect key={i} x={48 + i * 14.5} y="163" width="11" height="10" rx="1.5" />
          ))}
        </g>

        {/* Body */}
        <path d="M64 156 Q64 108 110 108 Q156 108 156 156 Z" fill="url(#bodyGrad)" stroke="#92400e" strokeWidth="2" />
        <text x="110" y="140" fontSize="22" fontWeight="900" fill="#78350f" textAnchor="middle" opacity="0.85">ក</text>

        {/* Head with Framer Motion */}
        <motion.g
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="110" cy="76" r="32" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
          <path d="M80 66 Q84 42 110 40 Q136 42 140 66 Q130 56 110 54 Q90 56 80 66 Z" fill="#78350f" />
          <motion.g
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            animate={{ scaleY: [1, 1, 0.15, 1, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
          >
            <circle cx="98" cy="80" r="3.5" fill="#1f2937" />
            <circle cx="122" cy="80" r="3.5" fill="#1f2937" />
          </motion.g>
          <circle cx="88" cy="88" r="3.5" fill="#fca5a5" opacity="0.75" />
          <circle cx="132" cy="88" r="3.5" fill="#fca5a5" opacity="0.75" />
          <path d="M98 92 Q110 100 122 92" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
        </motion.g>

        {/* Hands */}
        <motion.g
          animate={isTyping ? { y: [0, 4, 0] } : {}}
          transition={{ duration: 0.3, repeat: Infinity }}
        >
          <path d="M80 132 Q70 144 78 158" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="78" cy="162" rx="8" ry="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        </motion.g>
        <motion.g
          animate={isTyping ? { y: [0, 4, 0] } : {}}
          transition={{ duration: 0.3, repeat: Infinity, delay: 0.15 }}
        >
          <path d="M140 132 Q150 144 142 158" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="142" cy="162" rx="8" ry="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        </motion.g>

        {/* Floating Chars when typing */}
        {isTyping && [
          { x: 44, y: 122, ch: 'ក', color: '#fbbf24', delay: 0 },
          { x: 172, y: 118, ch: 'ខ', color: '#f472b6', delay: 0.4 },
          { x: 52, y: 96, ch: 'គ', color: '#38bdf8', delay: 0.8 },
          { x: 172, y: 92, ch: 'ឃ', color: '#a78bfa', delay: 1.2 },
        ].map((g, i) => (
          <motion.text
            key={i}
            x={g.x}
            y={g.y}
            fontSize="20"
            fontWeight="900"
            fill={g.color}
            initial={{ opacity: 0, y: 12, scale: 0.5 }}
            animate={{ opacity: [0, 1, 1, 0], y: [12, 0, -24, -40], scale: [0.5, 1, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: g.delay, ease: 'easeOut' }}
          >
            {g.ch}
          </motion.text>
        ))}
      </svg>
    </div>
  );
}