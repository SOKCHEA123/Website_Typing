import React from 'react';

export default function Doll3DMascot({ isHopping }) {
  return (
    <div
      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-300 via-primary-400 to-amber-700 shadow-[0_8px_20px_rgba(245,158,11,0.45),inset_0_2px_4px_rgba(255,255,255,0.65)] transition-transform duration-150 ${
        isHopping ? '-translate-y-2 scale-110 rotate-3' : 'translate-y-0 scale-100 rotate-0'
      }`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10 drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="dollHeadGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
          <linearGradient id="dollBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="60%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="24" r="14" fill="url(#dollHeadGrad)" stroke="#FEF3C7" strokeWidth="1.5" />
        <ellipse cx="27" cy="23" rx="2.4" ry="3.4" fill="#291507" />
        <circle cx="26.2" cy="21.8" r="1" fill="#FFFFFF" />
        <ellipse cx="37" cy="23" rx="2.4" ry="3.4" fill="#291507" />
        <circle cx="36.2" cy="21.8" r="1" fill="#FFFFFF" />
        <ellipse cx="22.5" cy="27" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.7" />
        <ellipse cx="41.5" cy="27" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.7" />
        <path d="M28 29.5 Q32 33 36 29.5" fill="none" stroke="#291507" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M20 42 Q32 37 44 42 L47 56 Q32 60 17 56 Z" fill="url(#dollBodyGrad)" stroke="#FDE68A" strokeWidth="1.2" />
        <path d="M19 43 Q11 39 10 32" fill="none" stroke="#FCD34D" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M45 43 Q53 39 54 32" fill="none" stroke="#FCD34D" strokeWidth="4.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
