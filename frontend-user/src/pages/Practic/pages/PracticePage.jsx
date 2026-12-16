import { useEffect, useRef, useState, useCallback } from 'react';
import StatCard from '../components/ui/StatCard';
import TextDisplay from '../components/ui/TextDisplay';
import KeyboardView from '../components/ui/KeyboardView';
import AchievementPanel from '../components/ui/AchievementPanel';
import { calcStats, getFingerHint, mapKeyToKhmer } from '../utils/khmerKeys';
import { khmerLessons } from '../../../data/typingData';
import '../components/ui/practice.css';

const DURATION = 60;
const KHMER_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];

function playKhmerNote(ctx, freq) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.035, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.55);
}

function playClick(ok = true) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = ok ? 'triangle' : 'sawtooth';
    osc.frequency.value = ok ? 520 : 180;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  } catch {}
}

export default function PracticePage({ onHome }) {
  const [lessonIdx, setLessonIdx] = useState(null);
  const activeLesson = lessonIdx !== null ? khmerLessons[lessonIdx] : null;
  const text = activeLesson?.text || '';
  const chars = Array.from(text);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [errors, setErrors] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [music, setMusic] = useState(true);

  const finished = index >= chars.length || left <= 0;

  useEffect(() => {
    if (!music || lessonIdx === null || paused) return;
    let step = 0;
    let ctx;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return;
    }
    const id = setInterval(() => {
      if (ctx.state === 'suspended') ctx.resume();
      playKhmerNote(ctx, KHMER_NOTES[step % KHMER_NOTES.length]);
      step += 1;
    }, 600);
    return () => {
      clearInterval(id);
      ctx.close().catch(() => {});
    };
  }, [music, lessonIdx, paused]);

  useEffect(() => {
    if (!started || paused || finished) return;
    const t = setInterval(() => setLeft(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [started, paused, finished]);

  const onKey = useCallback((e) => {
    if (lessonIdx === null || paused || finished || e.key.length > 2 || e.ctrlKey || e.metaKey) return;
    if (!started) setStarted(true);
    const typedChar = mapKeyToKhmer(e.key);
    if (typedChar === chars[index]) {
      if (music) playClick(true);
      setWrong(false);
      setIndex(i => i + 1);
      setTyped(n => n + 1);
    } else {
      if (music) playClick(false);
      setErrors(n => n + 1);
      setWrong(true);
      setTimeout(() => setWrong(false), 220);
    }
  }, [lessonIdx, started, paused, finished, index, chars, music]);

  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  const restart = () => { setIndex(0); setTyped(0); setErrors(0); setLeft(DURATION); setPaused(false); setStarted(false); setWrong(false); };
  const selectLesson = (idx) => {
    setLessonIdx(idx);
    restart();
  };

  if (lessonIdx === null) {
    return (
      <div className="kta-page">
        <div
          className="kta-bg"
          style={{ backgroundImage: `linear-gradient(#e0743c15, #1b0a0acc), url(${process.env.PUBLIC_URL}/angkor-bg.jpg)` }}
        />
        <div className="kta-lessons-wrap">
          <div className="kta-title" lang="km">ជ្រើសរើសមេរៀន - Select Khmer Lesson</div>
          <div className="kta-lessons-grid">
            {khmerLessons.map((lesson, idx) => (
              <button
                key={lesson.id || idx}
                type="button"
                className="kta-panel kta-lesson-card"
                onClick={() => selectLesson(idx)}
              >
                <div className="kta-km" lang="km">មេរៀនទី {idx + 1}</div>
                <strong>{lesson.title || `Lesson ${idx + 1}`}</strong>
                <p lang="km">{lesson.text}</p>
                <span className="kta-start-pill">▶ ចាប់ផ្តើមហាត់</span>
              </button>
            ))}
          </div>
          {onHome && (
            <button type="button" className="kta-back-home" onClick={onHome}>
              ← ត្រឡប់ទៅទំព័រដើម (Home)
            </button>
          )}
        </div>
      </div>
    );
  }
  const { cpm, accuracy } = calcStats({ typed, errors, elapsed: DURATION - left });

  return (
    <div className="kta-page">
      <div
        className="kta-bg"
        style={{ backgroundImage: `linear-gradient(#e0743c15, #1b0a0acc), url(${process.env.PUBLIC_URL}/angkor-bg.jpg)` }}
      />
      <main className="kta-main">
        <section className="kta-stats">
          <StatCard km="ពេលវេលា" en="Time" value={left} unit="s" icon="⏱" />
          <StatCard km="ល្បឿន" en="Speed" value={cpm} unit=" CPM" icon="⚡" />
          <StatCard km="ភាពត្រឹមត្រូវ" en="Accuracy" value={accuracy} unit="%" icon="🎯" />
        </section>
        <section className="kta-center">
          <div className="kta-title" lang="km">ហាត់វាយអក្សរ - Khmer Typing Practice</div>
          <div className={wrong ? 'kta-shake' : ''}>
            <TextDisplay
              text={text}
              index={index}
              progress={(index / chars.length) * 100}
              lessonNum={lessonIdx + 1}
              totalLessons={khmerLessons.length}
              onPrev={() => selectLesson((lessonIdx - 1 + khmerLessons.length) % khmerLessons.length)}
              onNext={() => selectLesson((lessonIdx + 1) % khmerLessons.length)}
            />
          </div>
          {finished ? (
            <div className="kta-panel kta-done">
              <div className="kta-km" lang="km">{index >= chars.length ? '🎉 អបអរសាទរ! អ្នកបានវាយចប់ហើយ!' : '⏱ អស់ពេលហើយ!'}</div>
              <p>Speed: <strong>{cpm} CPM</strong> &nbsp;|&nbsp; Accuracy: <strong>{accuracy}%</strong></p>
              <button onClick={restart}>⟳ លេងម្តងទៀត (Play Again)</button>
            </div>
          ) : (
            <>
              <KeyboardView target={chars[index]} />
              <div className="kta-hint" lang="km">{getFingerHint(chars[index])}</div>
            </>
          )}
        </section>
        <AchievementPanel />
      </main>
      <footer className="kta-foot">
        <button onClick={() => setMusic(m => !m)}>♪ Music {music ? 'ON' : 'OFF'}</button>
        <div>
          <button onClick={() => setPaused(p => !p)}>{paused ? '▶ Resume' : '⏸ Pause'}</button>
          <button onClick={restart}>⟳ Restart</button>
          <button className="exit" onClick={() => setLessonIdx(null)}>➜ រើសមេរៀន</button>
        </div>
      </footer>
    </div>
  );
}