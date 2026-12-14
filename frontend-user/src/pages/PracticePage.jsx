import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import TypingTest from '../components/Typing/TypingTest';
import { khmerLessons } from '../data/typingData';
import { saveTypingResult } from '../services/typingService';

const STORAGE_LESSON_KEY = 'khmer_typing_last_lesson_id';

/* ── Floating Khmer letters ── */
const FLOATING_GLYPHS = [
  { char: 'ក', top: '8%',  left: '6%',  size: 'text-7xl', delay: '0s',    duration: '14s', z: -80 },
  { char: 'ខ', top: '22%', left: '92%', size: 'text-5xl', delay: '2s',    duration: '16s', z: -40 },
  { char: 'គ', top: '58%', left: '4%',  size: 'text-8xl', delay: '1s',    duration: '18s', z: -120 },
  { char: 'ឃ', top: '74%', left: '88%', size: 'text-5xl', delay: '3s',    duration: '15s', z: -60 },
  { char: 'ង', top: '40%', left: '96%', size: 'text-4xl', delay: '4s',    duration: '17s', z: -30 },
  { char: 'ច', top: '88%', left: '12%', size: 'text-6xl', delay: '2.5s',  duration: '19s', z: -90 },
  { char: 'ជ', top: '14%', left: '48%', size: 'text-4xl', delay: '1.5s',  duration: '13s', z: -50 },
  { char: 'ញ', top: '66%', left: '52%', size: 'text-5xl', delay: '3.5s',  duration: '20s', z: -70 },
];

const DOTS = Array.from({ length: 18 }, (_, i) => ({
  top: `${(i * 37) % 100}%`,
  left: `${(i * 53) % 100}%`,
  size: i % 3 === 0 ? 'h-1.5 w-1.5' : i % 3 === 1 ? 'h-1 w-1' : 'h-2 w-2',
  delay: `${(i * 0.4) % 5}s`,
  duration: `${4 + (i % 4)}s`,
}));

const SPARKLES = Array.from({ length: 14 }, (_, i) => ({
  top: `${(i * 29 + 5) % 100}%`,
  left: `${(i * 41 + 3) % 100}%`,
  delay: `${(i * 0.6) % 8}s`,
  duration: `${6 + (i % 4)}s`,
  size: i % 2 === 0 ? 10 : 6,
  color: i % 3 === 0 ? '251,191,36' : i % 3 === 1 ? '244,114,182' : '56,189,248',
}));

/* ── NEW: MARQUEE Khmer letters ── */
const MARQUEE_CHARS = 'កខគឃងចឆជឈញដឋឌឍណតថទធនបផពភមយរលវសហឡអ';

const COACH_MESSAGES = [
  'ល្អណាស់! បន្តទៀត 🎉',
  'ព្យាយាមម្តងទៀត 💪',
  'អ្នកពូកែណាស់! ⭐',
  'រក្សាចង្វាក់បានល្អ 🔥',
  'ជិតរួចហើយ! ✨',
  'ស្អាតណាស់! 🎯',
];

const KEYBOARD_ROWS = [
  [
    { code: '`', kh: '«', shiftKh: '»' }, { code: '1', kh: '១', shiftKh: '!' }, { code: '2', kh: '២', shiftKh: 'ៗ' },
    { code: '3', kh: '៣', shiftKh: '"' }, { code: '4', kh: '៤', shiftKh: '៛' }, { code: '5', kh: '៥', shiftKh: '%' },
    { code: '6', kh: '៦', shiftKh: '៍' }, { code: '7', kh: '៧', shiftKh: '័' }, { code: '8', kh: '៨', shiftKh: '៏' },
    { code: '9', kh: '៩', shiftKh: '(' }, { code: '0', kh: '០', shiftKh: ')' }, { code: '-', kh: '-', shiftKh: '៌' },
    { code: '=', kh: '=', shiftKh: '៎' }, { code: 'Backspace', kh: 'លុប', shiftKh: 'លុប', flex: 'flex-[2]' },
  ],
  [
    { code: 'Tab', kh: 'Tab', shiftKh: 'Tab', flex: 'flex-[1.5]' },
    { code: 'q', kh: 'ឆ', shiftKh: 'ឈ' }, { code: 'w', kh: 'ឹ', shiftKh: 'ឺ' }, { code: 'e', kh: 'ើ', shiftKh: 'ែ' },
    { code: 'r', kh: 'ភ', shiftKh: 'ឬ' }, { code: 't', kh: 'រ', shiftKh: 'ឫ' }, { code: 'y', kh: 'ត', shiftKh: 'ទ' },
    { code: 'u', kh: 'យ', shiftKh: 'ូ' }, { code: 'i', kh: 'ុ', shiftKh: 'ី' }, { code: 'o', kh: 'វ', shiftKh: 'ៅ' },
    { code: 'p', kh: 'ប', shiftKh: 'ផ' }, { code: '[', kh: 'ន', shiftKh: 'ៀ' }, { code: ']', kh: 'ម', shiftKh: 'ឿ' },
    { code: '\\', kh: '្', shiftKh: '៖', flex: 'flex-[1.5]' },
  ],
  [
    { code: 'CapsLock', kh: 'Caps', shiftKh: 'Caps', flex: 'flex-[1.8]' },
    { code: 'a', kh: 'អ', shiftKh: 'ាំ' }, { code: 's', kh: '់', shiftKh: 'ៃ' }, { code: 'd', kh: 'ិ', shiftKh: 'ី' },
    { code: 'f', kh: 'ទ', shiftKh: 'ធ' }, { code: 'g', kh: 'ផ', shiftKh: 'ព' }, { code: 'h', kh: '។', shiftKh: 'ហ' },
    { code: 'j', kh: 'ស', shiftKh: '្ស' }, { code: 'k', kh: 'ដ', shiftKh: 'ឌ' }, { code: 'l', kh: 'ថ', shiftKh: 'ឋ' },
    { code: ';', kh: 'ង', shiftKh: 'ញ' }, { code: "'", kh: 'ហ', shiftKh: '៉' },
    { code: 'Enter', kh: 'បញ្ចូល', shiftKh: 'បញ្ចូល', flex: 'flex-[2.2]' },
  ],
  [
    { code: 'Shift', kh: 'Shift', shiftKh: 'Shift', flex: 'flex-[2.3]' },
    { code: 'z', kh: 'ព', shiftKh: 'ឍ' }, { code: 'x', kh: 'ោ', shiftKh: 'ៅ' }, { code: 'c', kh: 'ះ', shiftKh: 'ច' },
    { code: 'v', kh: 'ឫ', shiftKh: 'ឬ' }, { code: 'b', kh: 'ឈ', shiftKh: 'ញ' }, { code: 'n', kh: 'ខ', shiftKh: 'ខ្' },
    { code: 'm', kh: 'ៃ', shiftKh: 'ំ' }, { code: ',', kh: 'ច', shiftKh: '៖' }, { code: '.', kh: 'ហ', shiftKh: '។' },
    { code: '/', kh: '។', shiftKh: '៊' },
    { code: 'ShiftRight', kh: 'Shift', shiftKh: 'Shift', flex: 'flex-[2.7]' },
  ],
  [
    { code: 'Control', kh: 'Ctrl', shiftKh: 'Ctrl', flex: 'flex-[1.5]' },
    { code: 'Alt', kh: 'Alt', shiftKh: 'Alt', flex: 'flex-[1.2]' },
    { code: 'Meta', kh: 'Win', shiftKh: 'Win', flex: 'flex-[1.2]' },
    { code: ' ', kh: 'ចន្លោះ', shiftKh: 'ចន្លោះ', flex: 'flex-[6]' },
    { code: 'AltRight', kh: 'Alt', shiftKh: 'Alt', flex: 'flex-[1.2]' },
    { code: 'ControlRight', kh: 'Ctrl', shiftKh: 'Ctrl', flex: 'flex-[1.5]' },
  ],
];

const COPY = {
  KH: {
    badge: 'មេរៀនហ្វឹកហាត់',
    title: 'ហ្វឹកហាត់វាយអក្សរខ្មែរតាមលំដាប់',
    subtitle: 'ជ្រើសរើសមេរៀន ហើយវាយតាមអត្ថបទ ដើម្បីវាស់ល្បឿន និងភាពត្រឹមត្រូវរបស់អ្នក។',
    progressLabel: 'វឌ្ឍនភាពមេរៀន', wpmLabel: 'ល្បឿន (WPM)', accuracyLabel: 'ភាពត្រឹមត្រូវ',
    correctCharsLabel: 'តួអក្សរត្រឹមត្រូវ', pickLesson: 'ជ្រើសរើសមេរៀន', goalPrefix: 'គោលដៅ',
    practicing: 'កំពុងហាត់', startLesson: 'ចាប់ផ្តើម →', prevLesson: '← មេរៀនមុន', nextLesson: 'មេរៀនបន្ទាប់ →',
    savedNotice: 'បានរក្សាទុកលទ្ធផលហ្វឹកហាត់រួចរាល់!', tryKeyboard: 'សាកល្បងចុចលើក្តារចុចរបស់អ្នក',
    shiftHint: 'សង្កត់ Shift ដើម្បីមើលជួរលើ', saveError: 'មិនអាចរក្សាទុកលទ្ធផលបានទេ។',
    comboLabel: 'ជាប់គ្នា', typingActive: 'កំពុងវាយ…',
  },
  EN: {
    badge: 'Practice Lessons', title: 'Progressive Khmer Typing Practice',
    subtitle: 'Select a lesson and type along to build speed and accuracy.',
    progressLabel: 'Lesson Progress', wpmLabel: 'Speed (WPM)', accuracyLabel: 'Accuracy',
    correctCharsLabel: 'Correct Chars', pickLesson: 'Choose a Lesson', goalPrefix: 'Target',
    practicing: 'Active', startLesson: 'Start →', prevLesson: '← Previous', nextLesson: 'Next Lesson →',
    savedNotice: 'Practice result saved!', tryKeyboard: 'Try pressing keys on your keyboard',
    shiftHint: 'Hold Shift for upper layer', saveError: 'Unable to save result.',
    comboLabel: 'combo', typingActive: 'Typing…',
  },
};

function CornerOrnament({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`h-8 w-8 text-primary-400/50 ${className}`} aria-hidden="true">
      <path d="M2 2 L2 12 M2 2 L12 2 M2 2 L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="2" cy="2" r="1.5" fill="currentColor" />
    </svg>
  );
}

/* ══════════════════════════════════════════════
   🎨 ANIMATED TYPIST MASCOT
══════════════════════════════════════════════ */
function AnimatedTypist({ isTyping }) {
  return (
    <div className="pointer-events-none relative h-full w-full" aria-hidden="true">
      <svg viewBox="0 0 220 210" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="ttBodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <radialGradient id="ttGlowGrad">
            <stop offset="0%" stopColor="rgba(251,191,36,0.4)" />
            <stop offset="100%" stopColor="rgba(251,191,36,0)" />
          </radialGradient>
        </defs>

        <circle cx="110" cy="120" r="100" fill="url(#ttGlowGrad)" />
        <rect x="40" y="156" width="140" height="26" rx="6" fill="#27272a" stroke="#52525b" strokeWidth="2" />
        <g fill="#52525b">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <rect key={i} x={48 + i * 14.5} y="163" width="11" height="10" rx="1.5" />
          ))}
        </g>
        <path d="M64 156 Q64 108 110 108 Q156 108 156 156 Z" fill="url(#ttBodyGrad)" stroke="#92400e" strokeWidth="2" />
        <text x="110" y="140" fontSize="22" fontWeight="900" fill="#78350f" textAnchor="middle" opacity="0.85">ក</text>

        <g style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'ttHeadBob 2.5s ease-in-out infinite' }}>
          <circle cx="110" cy="76" r="32" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
          <path d="M80 66 Q84 42 110 40 Q136 42 140 66 Q130 56 110 54 Q90 56 80 66 Z" fill="#78350f" />
          <g style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: 'ttBlink 3.5s ease-in-out infinite' }}>
            <circle cx="98" cy="80" r="3.5" fill="#1f2937" />
            <circle cx="122" cy="80" r="3.5" fill="#1f2937" />
          </g>
          <circle cx="88" cy="88" r="3.5" fill="#fca5a5" opacity="0.75" />
          <circle cx="132" cy="88" r="3.5" fill="#fca5a5" opacity="0.75" />
          <path d="M98 92 Q110 100 122 92" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>

        <g style={{ animation: isTyping ? 'ttHandTap 0.35s ease-in-out infinite' : 'none' }}>
          <path d="M80 132 Q70 144 78 158" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="78" cy="162" rx="8" ry="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        </g>
        <g style={{ animation: isTyping ? 'ttHandTap 0.35s ease-in-out 0.18s infinite' : 'none' }}>
          <path d="M140 132 Q150 144 142 158" stroke="#f59e0b" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="142" cy="162" rx="8" ry="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
        </g>

        {isTyping && (
          <rect x="182" y="150" width="3" height="18" fill="#fbbf24"
            style={{ animation: 'cursorBlink 0.7s ease-in-out infinite' }} />
        )}

        {[
          { x: 44, y: 122, ch: 'ក', color: '#fbbf24', delay: '0s' },
          { x: 172, y: 118, ch: 'ខ', color: '#f472b6', delay: '0.5s' },
          { x: 52, y: 96, ch: 'គ', color: '#38bdf8', delay: '1s' },
          { x: 172, y: 92, ch: 'ឃ', color: '#a78bfa', delay: '1.5s' },
        ].map((g, i) => (
          <g key={i} style={{ transformBox: 'fill-box', transformOrigin: 'center', animation: `ttCharRise 2.4s ease-out ${g.delay} infinite` }}>
            <text x={g.x} y={g.y} fontSize="20" fontWeight="900" fill={g.color}>{g.ch}</text>
          </g>
        ))}
      </svg>

      <style>{`
        @keyframes ttHeadBob { 0%,100% { transform: translateY(0) rotate(-2.5deg); } 50% { transform: translateY(-4px) rotate(2.5deg); } }
        @keyframes ttBlink   { 0%,44%,56%,100% { transform: scaleY(1); } 50% { transform: scaleY(0.15); } }
        @keyframes ttHandTap { 0%,100% { transform: translateY(0); } 50% { transform: translateY(4px); } }
        @keyframes ttCharRise {
          0%   { opacity: 0; transform: translateY(12px) scale(0.4) rotate(-10deg); }
          20%  { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
          80%  { opacity: 1; transform: translateY(-28px) scale(1) rotate(6deg); }
          100% { opacity: 0; transform: translateY(-44px) scale(0.6) rotate(12deg); }
        }
        @keyframes cursorBlink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          [style*="ttHeadBob"], [style*="ttBlink"], [style*="ttHandTap"],
          [style*="ttCharRise"], [style*="cursorBlink"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════════════════════
   🎨 FLOATING 3D CUBE
══════════════════════════════════════════════ */
function FloatingCube({ size = 64, delay = '0s', duration = '20s', color = '251,191,36', top, left, chars = ['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច'] }) {
  const half = size / 2;
  const face = (transform, ch) => (
    <div
      style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform,
        background: `linear-gradient(135deg, rgba(${color},0.28), rgba(${color},0.08))`,
        border: `2px solid rgba(${color},0.55)`,
        borderRadius: Math.round(size / 8),
        boxShadow: `inset 0 0 22px rgba(${color},0.32), 0 0 20px rgba(${color},0.2)`,
        color: `rgba(${color},0.95)`, fontWeight: 900, fontSize: size * 0.42,
        fontFamily: 'inherit', backdropFilter: 'blur(3px)',
        textShadow: `0 0 8px rgba(${color},0.7)`,
      }}
    >
      {ch}
    </div>
  );

  return (
    <div className="pointer-events-none absolute z-[1]" style={{ top, left, perspective: '700px', width: size, height: size }} aria-hidden="true">
      <div className="absolute rounded-full" style={{
        inset: -size * 0.35,
        background: `radial-gradient(circle, rgba(${color},0.22) 0%, rgba(${color},0) 70%)`,
        animation: `cubeGlowPulse 3s ease-in-out ${delay} infinite`,
      }} />
      <div style={{
        width: size, height: size, position: 'relative', transformStyle: 'preserve-3d',
        animation: `cubeSpin ${duration} linear ${delay} infinite`,
      }}>
        {face(`translateZ(${half}px)`, chars[0])}
        {face(`rotateY(180deg) translateZ(${half}px)`, chars[1])}
        {face(`rotateY(90deg) translateZ(${half}px)`, chars[2])}
        {face(`rotateY(-90deg) translateZ(${half}px)`, chars[3])}
        {face(`rotateX(90deg) translateZ(${half}px)`, chars[4])}
        {face(`rotateX(-90deg) translateZ(${half}px)`, chars[5])}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   🆕 SOUND WAVE
══════════════════════════════════════════════ */
function SoundWave({ isTyping, bars = 16 }) {
  return (
    <div className="pointer-events-none flex h-8 items-end gap-[3px]" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 rounded-full bg-gradient-to-t from-primary-500 to-primary-300"
          style={{
            height: 28, transformOrigin: 'bottom',
            transform: isTyping ? undefined : 'scaleY(0.12)',
            opacity: isTyping ? 1 : 0.25,
            animation: isTyping ? `soundWave 0.85s ease-in-out ${i * 0.05}s infinite` : 'none',
          }}
        />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════
   🆕 ANIMATED KHMER SHOWCASE
══════════════════════════════════════════════ */
function AnimatedKhmerShowcase({ char = 'ក' }) {
  return (
    <div className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 md:block" aria-hidden="true">
      <div style={{
        fontSize: 300, lineHeight: 1, fontWeight: 900, fontFamily: 'inherit',
        color: 'transparent',
        WebkitTextStroke: '2px rgba(251,191,36,0.35)',
        animation: 'khmerPulse 5s ease-in-out infinite',
      }}>
        {char}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   🆕 SPARKLE
══════════════════════════════════════════════ */
function Sparkle({ size = 10, color = '251,191,36' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill={`rgba(${color},0.9)`}
        style={{ filter: `drop-shadow(0 0 6px rgba(${color},0.8))` }} />
    </svg>
  );
}

/* ══════════════════════════════════════════════
   🆕 MARQUEE — scrolling Khmer letters
══════════════════════════════════════════════ */
function KhmerMarquee({ direction = 'left', duration = '40s', opacity = 0.06, reverse = false }) {
  const text = Array(6).fill(MARQUEE_CHARS).join(' ');
  return (
    <div
      className="pointer-events-none absolute left-0 right-0 overflow-hidden whitespace-nowrap select-none"
      style={{
        top: direction === 'left' ? '32%' : '72%',
        transform: `rotate(${direction === 'left' ? '-3deg' : '2deg'}) scale(1.2)`,
        opacity,
        animation: reverse ? `marqueeReverse ${duration} linear infinite` : `marqueeForward ${duration} linear infinite`,
      }}
      aria-hidden="true"
    >
      <span
        className="inline-block font-black tracking-[0.4em] text-primary-200"
        style={{ fontSize: 88, textShadow: '0 0 40px rgba(251,191,36,0.5)' }}
      >
        {text} {text}
      </span>
    </div>
  );
}

/* ══════════════════════════════════════════════
   🆕 MORPHING BLOBS — organic background shapes
══════════════════════════════════════════════ */
function MorphingBlob({ color = '251,191,36', top, left, size = 300, delay = '0s', duration = '20s' }) {
  return (
    <div
      className="pointer-events-none absolute blur-3xl"
      style={{
        top, left, width: size, height: size,
        background: `radial-gradient(circle at 30% 30%, rgba(${color},0.4), rgba(${color},0.05) 70%, transparent)`,
        borderRadius: '45% 55% 70% 30% / 45% 45% 55% 55%',
        animation: `blobMorph ${duration} ease-in-out ${delay} infinite`,
        mixBlendMode: 'screen',
      }}
      aria-hidden="true"
    />
  );
}

/* ══════════════════════════════════════════════
   🆕 COACH SPEECH BUBBLE
══════════════════════════════════════════════ */
function CoachBubble({ show, message }) {
  if (!show) return null;
  return (
    <div
      className="pointer-events-none absolute -top-12 right-6 z-30 rounded-2xl border border-primary-400/50 bg-gradient-to-br from-primary-500/30 to-crimson-500/20 px-4 py-2 text-sm font-bold text-primary-50 shadow-[0_0_30px_rgba(251,191,36,0.4)] backdrop-blur-md"
      style={{ animation: 'bubblePop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
    >
      {message}
      <div className="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 border-b border-r border-primary-400/50 bg-crimson-500/20" />
    </div>
  );
}

/* ══════════════════════════════════════════════
   🆕 CONFETTI — celebration burst
══════════════════════════════════════════════ */
function Confetti({ active, onDone }) {
  const pieces = useMemo(
    () => Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: 50,
      y: 50,
      dx: (Math.random() - 0.5) * 900,
      dy: (Math.random() - 0.5) * 700 - 100,
      rot: Math.random() * 720 - 360,
      color: ['#fbbf24', '#f472b6', '#38bdf8', '#a78bfa', '#34d399', '#fb7185'][i % 6],
      size: 6 + Math.random() * 8,
      duration: 1.8 + Math.random() * 1.2,
    })),
    [] // ✅ បានកែហើយ៖ ដក active ចេញ ដើម្បីកុំឱ្យ ESLint Error
  );

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => onDone?.(), 2600);
    return () => clearTimeout(t);
  }, [active, onDone]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size * 1.6,
            background: p.color,
            borderRadius: p.id % 3 === 0 ? '50%' : '2px',
            boxShadow: `0 0 12px ${p.color}`,
            '--dx': `${p.dx}px`, '--dy': `${p.dy}px`, '--rot': `${p.rot}deg`,
            animation: `confettiBurst ${p.duration}s cubic-bezier(0.2, 0.8, 0.3, 1) forwards`,
          }}
        />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════════════
   🆕 ROTATING CONIC BORDER
══════════════════════════════════════════════ */
function ConicBorder({ active }) {
  return (
    <div
      className="pointer-events-none absolute -inset-[1.5px] rounded-3xl"
      style={{
        padding: '2px',
        background: active
          ? 'conic-gradient(from 0deg, #fbbf24, #f472b6, #38bdf8, #a78bfa, #fbbf24)'
          : 'conic-gradient(from 0deg, rgba(251,191,36,0.3), rgba(244,114,182,0.3), rgba(56,189,248,0.3), rgba(167,139,250,0.3), rgba(251,191,36,0.3))',
        WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        animation: `conicSpin ${active ? '3s' : '8s'} linear infinite`,
        opacity: active ? 1 : 0.6,
        transition: 'opacity 0.3s',
      }}
      aria-hidden="true"
    />
  );
}

/* ══════════════════════════════════════════════
   3D TILT HOOK
══════════════════════════════════════════════ */
function use3DTilt(maxDeg = 10) {
  const handleMove = useCallback((e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * maxDeg}deg) rotateY(${x * maxDeg}deg) translateZ(10px)`;
  }, [maxDeg]);
  const handleLeave = useCallback((e) => { e.currentTarget.style.transform = ''; }, []);
  return { onMouseMove: handleMove, onMouseLeave: handleLeave };
}

/* ══════════════════════════════════════════════
   TYPING FEEDBACK HOOK
══════════════════════════════════════════════ */
function useTypingFeedback(idleMs = 1400) {
  const [isTyping, setIsTyping] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bursts, setBursts] = useState([]);
  const lastTimeRef = useRef(0);
  const idleTimer = useRef(null);
  const burstIdRef = useRef(0);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const isChar = e.key.length === 1;
      const isBackspace = e.key === 'Backspace';
      if (!isChar && !isBackspace) return;

      const now = performance.now();
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;

      setIsTyping(true);
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => { setIsTyping(false); setStreak(0); }, idleMs);
      setStreak((s) => (delta < 1500 ? Math.min(99, s + 1) : 1));

      const id = ++burstIdRef.current;
      const burst = {
        id,
        char: isBackspace ? '⌫' : e.key === ' ' ? '␣' : e.key,
        isBackspace,
        x: 20 + Math.random() * 60, y: 50 + Math.random() * 30,
        dx: (Math.random() - 0.5) * 80, dy: -90 - Math.random() * 60,
        rot: (Math.random() - 0.5) * 60,
      };
      setBursts((prev) => [...prev.slice(-18), burst]);
      window.setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== id)), 1200);
    };

    window.addEventListener('keydown', handleKey);
    return () => { window.removeEventListener('keydown', handleKey); clearTimeout(idleTimer.current); };
  }, [idleMs]);

  return { isTyping, streak, bursts };
}

/* ══════════════════════════════════════════════
   🆕 MOUSE PARALLAX HOOK
══════════════════════════════════════════════ */
function useMouseParallax() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setPos({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return pos;
}

/* ══════════════════════════════════════════════
   ANIMATED NUMBER
══════════════════════════════════════════════ */
function AnimatedNumber({ value, decimals = 0 }) {
  const [display, setDisplay] = useState(0);
  const fromRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const target = Number(value) || 0;
    const from = fromRef.current;
    if (from === target) return;
    const duration = 550;
    const t0 = performance.now();
    cancelAnimationFrame(rafRef.current);
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (target - from) * eased;
      setDisplay(current);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  return <>{Number(display).toFixed(decimals)}</>;
}

/* ══════════════════════════════════════════════
   TYPING STAGE
══════════════════════════════════════════════ */
function TypingStage({ isTyping, streak, bursts, comboLabel, children, coachMsg, showCoach }) {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-4 rounded-[36px] transition-all duration-500"
        style={{
          background: isTyping
            ? 'radial-gradient(ellipse at center, rgba(251,191,36,0.28), rgba(244,63,94,0.1) 45%, transparent 70%)'
            : 'radial-gradient(ellipse at center, rgba(251,191,36,0.08), transparent 70%)',
          filter: isTyping ? 'blur(28px)' : 'blur(18px)',
          opacity: isTyping ? 1 : 0.55,
          animation: isTyping ? 'breathe 2.4s ease-in-out infinite' : 'breathe 6s ease-in-out infinite',
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 z-20 overflow-visible" aria-hidden="true">
        {bursts.map((b) => (
          <span
            key={b.id}
            className="absolute select-none font-bold"
            style={{
              left: `${b.x}%`, top: `${b.y}%`,
              '--tx': `${b.dx}px`, '--ty': `${b.dy}px`, '--rot': `${b.rot}deg`,
              color: b.isBackspace ? 'rgba(248,113,113,0.9)' : 'rgba(251,191,36,0.95)',
              textShadow: b.isBackspace ? '0 0 14px rgba(248,113,113,0.8)' : '0 0 14px rgba(251,191,36,0.8)',
              fontSize: 16,
              animation: 'burstFloat 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
              willChange: 'transform, opacity',
            }}
          >
            {b.char}
          </span>
        ))}
      </div>

      {streak > 3 && (
        <div
          key={streak}
          className="pointer-events-none absolute -top-5 right-4 z-30 rounded-full border border-primary-400/60 bg-gradient-to-r from-primary-500/40 to-crimson-500/40 px-3.5 py-1.5 text-xs font-extrabold text-primary-50 shadow-[0_0_24px_rgba(251,191,36,0.55)] backdrop-blur-md"
          style={{ animation: 'streakPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
        >
          ⚡ {streak} {comboLabel}
        </div>
      )}

      <CoachBubble show={showCoach} message={coachMsg} />

      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════
   INTERACTIVE KEYBOARD
══════════════════════════════════════════════ */
function InteractiveKeyboard({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const [activeKeys, setActiveKeys] = useState(new Set());
  const [shiftPressed, setShiftPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  const addRipple = useCallback((code) => {
    const id = `${code}-${Date.now()}-${Math.random()}`;
    setRipples((prev) => [...prev.slice(-20), { id, code }]);
    window.setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 650);
  }, []);

  const normalizeKey = (e) => {
    let keyName = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (keyName === 'Shift' && e.location === 2) keyName = 'ShiftRight';
    if (keyName === 'Control' && e.location === 2) keyName = 'ControlRight';
    if (keyName === 'Alt' && e.location === 2) keyName = 'AltRight';
    return keyName;
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Shift') setShiftPressed(true);
      const keyName = normalizeKey(e);
      setActiveKeys((prev) => new Set(prev).add(keyName));
      addRipple(keyName);
    };
    const handleKeyUp = (e) => {
      if (e.key === 'Shift') setShiftPressed(false);
      const keyName = normalizeKey(e);
      setActiveKeys((prev) => { const n = new Set(prev); n.delete(keyName); return n; });
    };
    const handleBlur = () => { setActiveKeys(new Set()); setShiftPressed(false); };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [addRipple]);

  const isShiftActive = shiftPressed || activeKeys.has('Shift') || activeKeys.has('ShiftRight');

  const handleMouseDown = (code) => {
    if (code === 'Shift' || code === 'ShiftRight') setShiftPressed(true);
    setActiveKeys((prev) => new Set(prev).add(code));
    addRipple(code);
  };
  const handleMouseUp = (code) => {
    if (code === 'Shift' || code === 'ShiftRight') setShiftPressed(false);
    setActiveKeys((prev) => { const n = new Set(prev); n.delete(code); return n; });
  };

  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-[#333] bg-[#18181b] p-3.5 shadow-2xl shadow-black/50" style={{ perspective: '1400px' }}>
      <div className="mb-3 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-primary-300/60">
        <span className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 16h8" strokeLinecap="round" />
          </svg>
          {t.tryKeyboard}
        </span>
        <span className="hidden sm:inline">{isShiftActive ? 'Shift Layer Active' : t.shiftHint}</span>
      </div>

      <div className="min-w-[700px] space-y-1.5" style={{ transformStyle: 'preserve-3d' }}>
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5" style={{ transformStyle: 'preserve-3d' }}>
            {row.map((key, keyIndex) => {
              const isActive = activeKeys.has(key.code);
              const displayChar = isShiftActive ? key.shiftKh : key.kh;
              const keyRipples = ripples.filter((r) => r.code === key.code);
              return (
                <button
                  key={`${rowIndex}-${keyIndex}`}
                  type="button"
                  onMouseDown={() => handleMouseDown(key.code)}
                  onMouseUp={() => handleMouseUp(key.code)}
                  onMouseLeave={() => handleMouseUp(key.code)}
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isActive ? 'translateZ(0) translateY(3px)' : 'translateZ(6px)',
                    transition: 'transform 80ms ease-out, box-shadow 80ms, background 150ms, border-color 150ms',
                  }}
                  className={`relative flex h-11 select-none items-center justify-center overflow-visible rounded-lg border text-sm font-bold ${key.flex || 'flex-1'} ${
                    isActive
                      ? 'border-primary-400 bg-primary-500/25 text-primary-100 shadow-[0_0_18px_rgba(251,191,36,0.45),inset_0_0_12px_rgba(251,191,36,0.25)]'
                      : 'border-[#3f3f46] bg-gradient-to-b from-[#2c2c30] to-[#232326] text-[#e4e4e7] shadow-[0_4px_0_#141416,0_6px_10px_rgba(0,0,0,0.5)] hover:from-[#343438] hover:to-[#2a2a2e] hover:border-[#5a5a63]'
                  }`}
                >
                  {key.code.length === 1 && (
                    <span className="absolute top-1 left-1.5 text-[9px] font-normal text-[#71717a]">{key.code.toUpperCase()}</span>
                  )}
                  <span className={key.code.length === 1 ? 'mt-1' : ''}>{displayChar}</span>
                  {keyRipples.map((r) => (
                    <span
                      key={r.id}
                      className="pointer-events-none absolute inset-0 rounded-lg"
                      style={{
                        border: '2px solid rgba(251,191,36,0.75)',
                        boxShadow: '0 0 18px rgba(251,191,36,0.6)',
                        animation: 'keyRipple 0.6s ease-out forwards',
                      }}
                      aria-hidden="true"
                    />
                  ))}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
function PracticePage({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const typingAreaRef = useRef(null);
  const cardTilt = use3DTilt(9);
  const statTilt = use3DTilt(6);
  const { isTyping, streak, bursts } = useTypingFeedback(1400);
  const mouse = useMouseParallax();

  const [selectedLesson, setSelectedLesson] = useState(() => {
    try {
      const savedId = window.localStorage.getItem(STORAGE_LESSON_KEY);
      return khmerLessons.find((l) => String(l.id) === String(savedId)) || khmerLessons[0];
    } catch { return khmerLessons[0]; }
  });

  const [liveStats, setLiveStats] = useState({ wpm: 0, accuracy: 0, correctChars: 0 });
  const [saveError, setSaveError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  /* 🆕 confetti state */
  const [confettiActive, setConfettiActive] = useState(false);

  /* 🆕 coach bubble state */
  const [coach, setCoach] = useState({ show: false, msg: '' });
  const coachTimerRef = useRef(null);

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_LESSON_KEY, String(selectedLesson.id)); } catch {}
  }, [selectedLesson.id]);

  /* 🆕 show coach bubble periodically (every 12s) */
  useEffect(() => {
    const loop = () => {
      const msg = COACH_MESSAGES[Math.floor(Math.random() * COACH_MESSAGES.length)];
      setCoach({ show: true, msg });
      coachTimerRef.current = setTimeout(() => setCoach({ show: false, msg: '' }), 2600);
    };
    const interval = setInterval(loop, 12000);
    return () => { clearInterval(interval); clearTimeout(coachTimerRef.current); };
  }, []);

  const selectedIndex = Math.max(0, khmerLessons.findIndex((l) => l.id === selectedLesson.id));
  const progress = ((selectedIndex + 1) / Math.max(khmerLessons.length, 1)) * 100;

  const handleSelectLesson = useCallback((lesson, shouldScroll = false) => {
    if (!lesson) return;
    setSelectedLesson(lesson);
    setLiveStats({ wpm: 0, accuracy: 0, correctChars: 0 });
    setSaveError('');
    setSavedNotice(false);
    if (shouldScroll && typingAreaRef.current) {
      typingAreaRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  const handlePrevLesson = useCallback(() => {
    const prevIdx = (selectedIndex - 1 + khmerLessons.length) % khmerLessons.length;
    handleSelectLesson(khmerLessons[prevIdx], true);
  }, [selectedIndex, handleSelectLesson]);

  const handleNextLesson = useCallback(() => {
    const nextIdx = (selectedIndex + 1) % khmerLessons.length;
    handleSelectLesson(khmerLessons[nextIdx], true);
  }, [selectedIndex, handleSelectLesson]);

  const handleComplete = useCallback((result) => {
    setLiveStats({
      wpm: Number(result?.wpm) || 0,
      accuracy: Number(result?.accuracy) || 0,
      correctChars: Number(result?.correctChars) || 0,
    });
    /* 🆕 trigger confetti */
    setConfettiActive(true);
    try {
      saveTypingResult({ ...result, lessonId: selectedLesson.id, lessonTitle: selectedLesson.title, mode: 'practice' });
      setSaveError('');
      setSavedNotice(true);
    } catch (error) {
      setSavedNotice(false);
      setSaveError(error instanceof Error ? error.message : t.saveError);
    }
  }, [selectedLesson, t.saveError]);

  const stats = useMemo(() => [
    { label: t.wpmLabel, numeric: liveStats.wpm, suffix: '' },
    { label: t.accuracyLabel, numeric: liveStats.accuracy, suffix: '%' },
    { label: t.correctCharsLabel, numeric: liveStats.correctChars, suffix: '' },
  ], [liveStats, t.wpmLabel, t.accuracyLabel, t.correctCharsLabel]);

  return (
    <section className={`arena-page-background relative min-h-screen overflow-hidden py-10 text-primary-50 sm:py-14 ${lang === 'EN' ? 'font-sans' : 'font-khmer'}`}>
      {/* ═══════ DECORATIVE 3D LAYER (mouse parallax) ═══════ */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          perspective: '1200px',
          transformStyle: 'preserve-3d',
          transform: `translate3d(${mouse.x * 8}px, ${mouse.y * 8}px, 0)`,
          transition: 'transform 0.3s ease-out',
        }}
        aria-hidden="true"
      >
        {/* 🆕 MORPHING BLOBS */}
        <MorphingBlob color="251,191,36" top="-10%" left="-5%" size={420} delay="0s" duration="22s" />
        <MorphingBlob color="244,114,182" top="30%" left="80%" size={380} delay="4s" duration="26s" />
        <MorphingBlob color="56,189,248" top="70%" left="10%" size={340} delay="8s" duration="24s" />

        {/* Orbs */}
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary-500/25 blur-3xl" style={{ animation: 'orbFloat 12s ease-in-out infinite' }} />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-crimson-500/20 blur-3xl" style={{ animation: 'orbFloat 15s ease-in-out 2s infinite reverse' }} />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-400/15 blur-3xl" style={{ animation: 'orbFloat 18s ease-in-out 1s infinite' }} />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            color: 'rgb(var(--primary-200, 186 230 253))',
            transform: 'translateZ(-200px)',
          }}
        />

        {/* Floating glyphs */}
        {FLOATING_GLYPHS.map((g, i) => (
          <span
            key={i}
            className={`absolute select-none font-bold text-primary-400/[0.25] ${g.size}`}
            style={{
              top: g.top, left: g.left,
              transformStyle: 'preserve-3d',
              '--z': `${g.z}px`,
              animation: `floatGlyph3D ${g.duration} ease-in-out ${g.delay} infinite`,
              textShadow: '0 0 30px rgba(251,191,36,0.3)',
            }}
          >
            {g.char}
          </span>
        ))}

        {/* Dots */}
        {DOTS.map((d, i) => (
          <span key={i} className={`absolute rounded-full bg-primary-300/60 ${d.size}`}
            style={{ top: d.top, left: d.left, animation: `twinkle ${d.duration} ease-in-out ${d.delay} infinite` }} />
        ))}

        {/* Sparkles */}
        {SPARKLES.map((s, i) => (
          <span key={`sp-${i}`} className="absolute"
            style={{ top: s.top, left: s.left, animation: `sparkleFloat ${s.duration} ease-in-out ${s.delay} infinite` }}>
            <Sparkle size={s.size} color={s.color} />
          </span>
        ))}
      </div>

      {/* 🆕 MARQUEE — scrolling Khmer letters (2 layers, opposite directions) */}
      <KhmerMarquee direction="left" duration="45s" opacity={0.05} />
      <KhmerMarquee direction="right" duration="55s" opacity={0.04} reverse />

      {/* 3D CUBES */}
      <FloatingCube top="6%"  left="3%"  size={72} delay="0s"    duration="22s" color="251,191,36" />
      <FloatingCube top="12%" left="88%" size={60} delay="3s"    duration="18s" color="244,114,182" chars={['ខ', 'គ', 'ឃ', 'ង', 'ច', 'ឆ']} />
      <FloatingCube top="75%" left="82%" size={64} delay="6s"    duration="26s" color="56,189,248" chars={['គ', 'ឃ', 'ង', 'ច', 'ឆ', 'ជ']} />
      <FloatingCube top="82%" left="6%"  size={56} delay="9s"    duration="20s" color="167,139,250" chars={['ឃ', 'ង', 'ច', 'ឆ', 'ជ', 'ញ']} />

      <AnimatedKhmerShowcase char="ក" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-400/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />

      {/* ═══════ CONTENT ═══════ */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between" style={{ animation: 'fadeSlideUp 0.7s ease-out both' }}>
          <div className="max-w-2xl">
            <span className={`inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-primary-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-300 shadow-[0_0_20px_-6px] shadow-primary-500/50 ${lang === 'EN' ? '' : 'font-moul leading-relaxed'}`}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
              </span>
              {t.badge}
            </span>

            {/* 🆕 Title with shine sweep */}
            <h1
              className={`relative mt-4 bg-gradient-to-r from-primary-50 via-primary-100 to-primary-300 bg-clip-text text-3xl text-transparent sm:text-4xl lg:text-5xl ${lang === 'EN' ? 'font-extrabold leading-tight' : 'font-ancient leading-[1.45]'}`}
              style={{ backgroundSize: '200% 100%', animation: 'gradientShift 5s ease-in-out infinite' }}
            >
              {t.title}
              {/* shine sweep overlay */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent bg-clip-text text-transparent"
                style={{ backgroundSize: '200% 100%', animation: 'shineSweep 3.5s ease-in-out infinite' }}
              >
                {t.title}
              </span>
            </h1>

            <p className="mt-3 max-w-xl leading-7 text-primary-100/70">{t.subtitle}</p>
          </div>

          <div className="flex items-end gap-3">
            <div className="hidden h-44 w-44 shrink-0 sm:block">
              <AnimatedTypist isTyping={isTyping} />
            </div>

            <div
              className="group relative w-full rounded-2xl border border-primary-500/20 bg-crimson-900/40 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-primary-400/40 md:w-auto md:min-w-[240px]"
              style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
              {...statTilt}
            >
              <CornerOrnament className="absolute -top-1 -left-1" />
              <CornerOrnament className="absolute -top-1 -right-1 rotate-90" />
              <CornerOrnament className="absolute -bottom-1 -left-1 -rotate-90" />
              <CornerOrnament className="absolute -bottom-1 -right-1 rotate-180" />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-300/80">{t.progressLabel}</p>
                  <p className="mt-1 font-sans text-2xl font-extrabold text-primary-50">
                    {selectedIndex + 1}
                    <span className="text-base font-bold text-primary-300/60">/{khmerLessons.length}</span>
                  </p>
                </div>
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/15 text-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                  style={{ transform: 'translateZ(20px)', animation: 'iconBounce 2.5s ease-in-out infinite' }}
                >
                  ⌨️
                </div>
              </div>
              <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-primary-900/60">
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-primary-400 via-primary-300 to-primary-400 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%`, backgroundSize: '200% 100%', animation: 'shimmer 2s linear infinite' }}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-4" style={{ perspective: '1000px', animation: 'fadeSlideUp 0.7s ease-out 0.1s both' }}>
          {stats.map((s, i) => (
            <div
              key={i}
              {...statTilt}
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.15s ease-out, box-shadow 0.3s',
                animation: isTyping ? 'statPulse 1.2s ease-in-out infinite' : 'none',
                animationDelay: `${i * 0.15}s`,
              }}
              className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-3.5 text-center backdrop-blur-sm transition-all duration-300 ${
                isTyping
                  ? 'border-primary-400/50 bg-crimson-900/70 shadow-[0_0_28px_-8px_rgba(251,191,36,0.5)]'
                  : 'border-primary-500/20 bg-crimson-900/50'
              }`}
            >
              <span className="text-xs font-bold text-primary-200/80 sm:text-sm">{s.label}</span>
              <span
                key={s.numeric}
                className="mt-1 font-sans text-xl font-extrabold text-primary-300 sm:text-2xl"
                style={{ transform: 'translateZ(14px)', animation: 'numberPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              >
                <AnimatedNumber value={s.numeric} />{s.suffix}
              </span>
            </div>
          ))}
        </div>

        {/* Lesson picker */}
        <div className="mb-6" style={{ animation: 'fadeSlideUp 0.7s ease-out 0.2s both' }}>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-gradient-to-b from-primary-400 to-primary-300" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary-200/80">{t.pickLesson}</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-primary-500/30 to-transparent" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: '1200px' }}>
            {khmerLessons.map((lesson, idx) => {
              const isSelected = selectedLesson.id === lesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson, false)}
                  onMouseMove={cardTilt.onMouseMove}
                  onMouseLeave={cardTilt.onMouseLeave}
                  aria-pressed={isSelected}
                  style={{
                    transformStyle: 'preserve-3d',
                    transition: 'transform 0.15s ease-out, border-color 0.3s, box-shadow 0.3s',
                    animation: `fadeSlideUp 0.6s ease-out ${0.3 + idx * 0.08}s both${isSelected ? ', selectBounce 0.5s ease-out' : ''}`,
                  }}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 text-left ${
                    isSelected
                      ? 'border-primary-400/70 bg-gradient-to-br from-primary-500/20 to-primary-500/5 shadow-[0_0_30px_-10px] shadow-primary-400/50'
                      : 'border-primary-500/15 bg-crimson-900/50 hover:border-primary-400/40 hover:bg-crimson-900/70 hover:shadow-lg hover:shadow-black/20'
                  }`}
                >
                  {isSelected && <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary-400 to-transparent" />}
                  <span className="pointer-events-none absolute -top-1/2 left-0 h-full w-full -translate-x-full rotate-12 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <div className="flex items-start justify-between gap-3" style={{ transform: 'translateZ(18px)' }}>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-sans text-[11px] font-bold ${isSelected ? 'bg-primary-400 text-crimson-950' : 'bg-primary-500/15 text-primary-300'}`}>{idx + 1}</span>
                        <span className="truncate text-[11px] font-bold uppercase tracking-wider text-primary-400">{lesson.level}</span>
                      </div>
                      <span className="mt-2 block truncate font-bold text-primary-50">{lesson.title}</span>
                    </div>
                    {isSelected && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-400 text-crimson-950" style={{ animation: 'checkPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2" style={{ transform: 'translateZ(12px)' }}>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary-500/10 px-2 py-1 text-[10px] font-semibold text-primary-200/80">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3 text-primary-400">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      {t.goalPrefix} <span className="font-sans">{lesson.targetWpm} WPM</span>
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider transition-opacity ${isSelected ? 'text-primary-300' : 'text-primary-400/60 opacity-0 group-hover:opacity-100'}`}>
                      {isSelected ? t.practicing : t.startLesson}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Typing stage */}
        <div ref={typingAreaRef} className="relative" style={{ perspective: '1400px', animation: 'fadeSlideUp 0.7s ease-out 0.35s both' }}>
          <TypingStage
            isTyping={isTyping}
            streak={streak}
            bursts={bursts}
            comboLabel={t.comboLabel}
            coachMsg={coach.msg}
            showCoach={coach.show}
          >
            <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary-500/10 via-transparent to-primary-500/10 blur-xl" />

            {/* 🆕 Wrapper with rotating conic border */}
            <div className="relative">
              <ConicBorder active={isTyping} />
              <div
                className={`relative rounded-3xl border bg-crimson-900/30 p-1 shadow-2xl backdrop-blur-sm transition-all duration-500 ${isTyping ? 'border-primary-400/45' : 'border-primary-500/15'}`}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'translateZ(10px)',
                  boxShadow: isTyping
                    ? '0 0 50px -10px rgba(251,191,36,0.35), 0 25px 50px -12px rgba(0,0,0,0.55)'
                    : '0 25px 50px -12px rgba(0,0,0,0.5)',
                  animation: isTyping ? 'panelPulse 1.8s ease-in-out infinite' : 'none',
                }}
              >
                <CornerOrnament className="absolute -top-1 -left-1 z-10 h-6 w-6 text-primary-400/60" />
                <CornerOrnament className="absolute -top-1 -right-1 z-10 h-6 w-6 rotate-90 text-primary-400/60" />
                <CornerOrnament className="absolute -bottom-1 -left-1 z-10 h-6 w-6 -rotate-90 text-primary-400/60" />
                <CornerOrnament className="absolute -bottom-1 -right-1 z-10 h-6 w-6 rotate-180 text-primary-400/60" />

                <TypingTest
                  key={selectedLesson.id}
                  targetText={selectedLesson.text}
                  mode="practice"
                  eyebrow={selectedLesson.level}
                  heading={selectedLesson.title}
                  onComplete={handleComplete}
                />
              </div>
            </div>
          </TypingStage>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <SoundWave isTyping={isTyping} />
              <p className={`text-xs transition-all duration-300 ${isTyping ? 'text-primary-300' : 'text-primary-200/75'}`}>
                {isTyping ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-flex h-1.5 w-1.5 animate-pulse rounded-full bg-primary-400" />
                    {t.typingActive}
                  </span>
                ) : (savedNotice ? t.savedNotice : '')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={handlePrevLesson}
                className="cursor-pointer rounded-full border border-primary-500/30 bg-black/35 px-4 py-1.5 text-xs font-bold text-primary-200 transition hover:-translate-y-0.5 hover:border-primary-400/50 hover:bg-primary-500/10 active:translate-y-0 active:scale-95">
                {t.prevLesson}
              </button>
              <button type="button" onClick={handleNextLesson}
                className="cursor-pointer rounded-full border border-primary-400/40 bg-primary-500/15 px-4 py-1.5 text-xs font-bold text-primary-200 transition hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-500/25 active:translate-y-0 active:scale-95">
                {t.nextLesson}
              </button>
            </div>
          </div>

          <InteractiveKeyboard lang={lang} />
        </div>

        {saveError && (
          <div role="alert" className="mt-4 flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-950/40 p-3 text-sm text-red-200 shadow-lg shadow-red-950/20" style={{ animation: 'fadeSlideUp 0.4s ease-out both' }}>
            <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0 text-red-400">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{saveError}</span>
          </div>
        )}

        <div className="mt-10 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-primary-400/40" />
          <span className="flex items-center gap-1.5 text-primary-400/50">
            <span className="h-1 w-1 rounded-full bg-current" style={{ animation: 'dotWave 1.5s ease-in-out infinite' }} />
            <span className="h-1.5 w-1.5 rounded-full bg-current" style={{ animation: 'dotWave 1.5s ease-in-out 0.15s infinite' }} />
            <span className="h-1 w-1 rounded-full bg-current" style={{ animation: 'dotWave 1.5s ease-in-out 0.3s infinite' }} />
          </span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-primary-400/40" />
        </div>
      </div>

      {/* 🆕 Confetti layer */}
      <Confetti active={confettiActive} onDone={() => setConfettiActive(false)} />

      {/* Keyframes */}
      <style>{`
        @keyframes floatGlyph3D {
          0%, 100% { transform: translate3d(0, 0, var(--z, -40px)) rotate3d(1, 1, 0, 0deg); }
          33%      { transform: translate3d(10px, -24px, calc(var(--z, -40px) + 30px)) rotate3d(1, 1, 1, 18deg); }
          66%      { transform: translate3d(-8px, -12px, var(--z, -40px)) rotate3d(1, -1, 1, -12deg); }
        }
        @keyframes cubeSpin { 0% { transform: rotateX(0deg) rotateY(0deg); } 100% { transform: rotateX(360deg) rotateY(360deg); } }
        @keyframes cubeGlowPulse { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.9; transform: scale(1.15); } }
        @keyframes orbFloat { 0%, 100% { transform: translate3d(0, 0, 0) scale(1); } 50% { transform: translate3d(24px, -32px, 40px) scale(1.08); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.8) translateZ(0); } 50% { opacity: 0.75; transform: scale(1.15) translateZ(20px); } }
        @keyframes sparkleFloat { 0%, 100% { opacity: 0; transform: translateY(0) scale(0.4) rotate(0deg); } 50% { opacity: 1; transform: translateY(-18px) scale(1) rotate(180deg); } }
        @keyframes breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
        @keyframes burstFloat { 0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 1; } 60% { opacity: 0.9; } 100% { transform: translate(var(--tx), var(--ty)) scale(0.4) rotate(var(--rot)); opacity: 0; } }
        @keyframes streakPop { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.12); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
        @keyframes keyRipple { 0% { transform: scale(1); opacity: 0.9; } 100% { transform: scale(1.55); opacity: 0; } }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes gradientShift { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes iconBounce { 0%, 100% { transform: translateZ(20px) translateY(0); } 50% { transform: translateZ(20px) translateY(-4px); } }
        @keyframes statPulse { 0%, 100% { box-shadow: 0 0 28px -8px rgba(251,191,36,0.5); } 50% { box-shadow: 0 0 42px -4px rgba(251,191,36,0.7); } }
        @keyframes panelPulse { 0%, 100% { box-shadow: 0 0 50px -10px rgba(251,191,36,0.35), 0 25px 50px -12px rgba(0,0,0,0.55); } 50% { box-shadow: 0 0 70px -6px rgba(251,191,36,0.55), 0 25px 50px -12px rgba(0,0,0,0.55); } }
        @keyframes selectBounce { 0% { transform: scale(1); } 40% { transform: scale(1.04); } 100% { transform: scale(1); } }
        @keyframes checkPop { 0% { transform: scale(0) rotate(-180deg); } 60% { transform: scale(1.2) rotate(10deg); } 100% { transform: scale(1) rotate(0); } }
        @keyframes dotWave { 0%, 100% { transform: translateY(0); opacity: 0.5; } 50% { transform: translateY(-4px); opacity: 1; } }
        /* 🆕 */
        @keyframes marqueeForward { 0% { transform: translateX(0) rotate(-3deg) scale(1.2); } 100% { transform: translateX(-50%) rotate(-3deg) scale(1.2); } }
        @keyframes marqueeReverse { 0% { transform: translateX(-50%) rotate(2deg) scale(1.2); } 100% { transform: translateX(0) rotate(2deg) scale(1.2); } }
        @keyframes blobMorph {
          0%, 100% { border-radius: 45% 55% 70% 30% / 45% 45% 55% 55%; transform: translate(0, 0) scale(1) rotate(0deg); }
          33%      { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; transform: translate(40px, -30px) scale(1.1) rotate(60deg); }
          66%      { border-radius: 30% 60% 40% 70% / 50% 60% 40% 50%; transform: translate(-30px, 40px) scale(0.95) rotate(-40deg); }
        }
        @keyframes bubblePop { 0% { opacity: 0; transform: scale(0.4) translateY(10px); } 60% { opacity: 1; transform: scale(1.08) translateY(-4px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes confettiBurst {
          0%   { transform: translate(0, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); opacity: 0; }
        }
        @keyframes conicSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes shineSweep {
          0%   { background-position: 200% 50%; opacity: 0; }
          40%  { opacity: 1; }
          100% { background-position: -200% 50%; opacity: 0; }
        }
        @keyframes numberPop {
          0%   { transform: translateZ(14px) scale(1); }
          40%  { transform: translateZ(14px) scale(1.18); }
          100% { transform: translateZ(14px) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="floatGlyph3D"], [style*="cubeSpin"], [style*="cubeGlowPulse"],
          [style*="orbFloat"], [style*="twinkle"], [style*="sparkleFloat"],
          [style*="breathe"], [style*="burstFloat"], [style*="streakPop"],
          [style*="keyRipple"], [style*="fadeSlideUp"], [style*="gradientShift"],
          [style*="shimmer"], [style*="iconBounce"], [style*="statPulse"],
          [style*="panelPulse"], [style*="selectBounce"], [style*="checkPop"],
          [style*="dotWave"], [style*="ttHeadBob"], [style*="ttBlink"],
          [style*="ttHandTap"], [style*="ttCharRise"], [style*="soundWave"],
          [style*="khmerPulse"], [style*="cursorBlink"], [style*="marqueeForward"],
          [style*="marqueeReverse"], [style*="blobMorph"], [style*="bubblePop"],
          [style*="confettiBurst"], [style*="conicSpin"], [style*="shineSweep"],
          [style*="numberPop"] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

export default PracticePage;