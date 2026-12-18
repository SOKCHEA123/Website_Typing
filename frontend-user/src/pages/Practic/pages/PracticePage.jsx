import { useEffect, useState, useCallback, useRef } from 'react';
import StatCard from '../components/ui/StatCard';
import TextDisplay from '../components/ui/TextDisplay';
import KeyboardView from '../components/ui/KeyboardView';
import AchievementPanel from '../components/ui/AchievementPanel';
import { calcStats, getFingerHint, mapKeyToKhmer } from '../utils/khmerKeys';
import { arenaService } from '../../../services/arenaService';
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
  const [lessons, setLessons] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [categoryLoadError, setCategoryLoadError] = useState('');
  const [lessonLoadError, setLessonLoadError] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [lessonIdx, setLessonIdx] = useState(null);
  const practiceCategories = categories;
  const selectedCategory = categories.find(
    (category) => String(category.id) === String(selectedCategoryId)
  );
  const activeLesson = lessonIdx !== null ? lessons[lessonIdx] : null;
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
  const [saveStatus, setSaveStatus] = useState('');
  const [saveError, setSaveError] = useState('');
  const resultSubmitted = useRef(false);

  const finished = index >= chars.length || left <= 0;

  useEffect(() => {
    let active = true;
    arenaService.getCategories({ isChallenge: false })
      .then((categoryData) => {
        if (!Array.isArray(categoryData)) {
          throw new Error('ទិន្នន័យប្រភេទមេរៀនពីម៉ាស៊ីនមេមិនត្រឹមត្រូវទេ។');
        }
        if (active) {
          setCategories(categoryData);
        }
      })
      .catch((error) => {
        if (active) {
          setCategoryLoadError(error instanceof Error ? error.message : 'មិនអាចទាញយកប្រភេទមេរៀនបានទេ។');
        }
      })
      .finally(() => {
        if (active) setLoadingCategories(false);
      });

    return () => {
      active = false;
    };
  }, []);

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

  useEffect(() => {
    if (!activeLesson || !started || !finished || resultSubmitted.current) return;

    resultSubmitted.current = true;
    setSaveStatus('saving');
    setSaveError('');
    const elapsed = Math.max(1, DURATION - left);
    const { cpm, accuracy } = calcStats({ typed, errors, elapsed });

    arenaService.savePracticeResult({
      textId: activeLesson.id,
      wpm: cpm / 5,
      accuracy,
      duration: elapsed,
      errors,
    })
      .then(() => setSaveStatus('saved'))
      .catch((error) => {
        setSaveStatus('');
        setSaveError(error instanceof Error ? error.message : 'មិនអាចរក្សាទុកលទ្ធផលបានទេ។');
      });
  }, [activeLesson, errors, finished, left, started, typed]);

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

  const restart = () => {
    resultSubmitted.current = false;
    setIndex(0);
    setTyped(0);
    setErrors(0);
    setLeft(DURATION);
    setPaused(false);
    setStarted(false);
    setWrong(false);
    setSaveStatus('');
    setSaveError('');
  };
  const selectCategory = async (categoryId) => {
    setSelectedCategoryId(categoryId);
    setLessonIdx(null);
    setLessons([]);
    setLessonLoadError('');
    setLoadingLessons(true);
    try {
      const data = await arenaService.getLessonsByCategory(categoryId, {
        isChallenge: false,
      });
      if (!Array.isArray(data)) {
        throw new Error('ទិន្នន័យមេរៀនពីម៉ាស៊ីនមេមិនត្រឹមត្រូវទេ។');
      }
      setLessons(data.map((lesson) => ({ ...lesson, text: lesson.content_text })));
    } catch (error) {
      setLessonLoadError(
        error instanceof Error ? error.message : 'មិនអាចទាញយកមេរៀនបានទេ។'
      );
    } finally {
      setLoadingLessons(false);
    }
  };
  const backToCategories = () => {
    setSelectedCategoryId(null);
    setLessons([]);
    setLessonLoadError('');
    setLessonIdx(null);
  };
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
          <div className="kta-title" lang="km">
            {selectedCategory
              ? `ជ្រើសរើសមេរៀន - ${selectedCategory.name}`
              : 'ជ្រើសរើសប្រភេទមេរៀន - Select Lesson Category'}
          </div>
          {selectedCategoryId === null ? (
            loadingCategories ? (
              <p className="kta-panel">កំពុងទាញយកប្រភេទមេរៀនពីម៉ាស៊ីនមេ...</p>
            ) : categoryLoadError ? (
              <p className="kta-panel" role="alert">{categoryLoadError}</p>
            ) : practiceCategories.length === 0 ? (
              <p className="kta-panel">មិនទាន់មានប្រភេទដែលមានមេរៀនទេ។ សូមបង្កើតប្រភេទ និងភ្ជាប់មេរៀនតាម Admin។</p>
            ) : (
              <div className="kta-lessons-grid">
                {practiceCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className="kta-panel kta-lesson-card"
                    onClick={() => selectCategory(category.id)}
                  >
                    <div className="kta-km" lang="km">ប្រភេទមេរៀន</div>
                    <strong>{category.name}</strong>
                    {category.description && <p lang="km">{category.description}</p>}
                    <span className="kta-start-pill">📚 {category.lesson_count} មេរៀន</span>
                  </button>
                ))}
              </div>
            )
          ) : (
            <>
              <button
                type="button"
                className="kta-back-home"
                onClick={backToCategories}
              >
                ← ត្រឡប់ទៅប្រភេទមេរៀន
              </button>
              {loadingLessons ? (
                <p className="kta-panel">កំពុងទាញយកមេរៀនពីប្រភេទនេះ...</p>
              ) : lessonLoadError ? (
                <p className="kta-panel" role="alert">{lessonLoadError}</p>
              ) : lessons.length === 0 ? (
                <p className="kta-panel">ប្រភេទនេះមិនទាន់មានមេរៀនទេ។</p>
              ) : (
                <div className="kta-lessons-grid">
                  {lessons.map((lesson, idx) => (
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
              )}
            </>
          )}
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
              totalLessons={lessons.length}
              onPrev={() => selectLesson((lessonIdx - 1 + lessons.length) % lessons.length)}
              onNext={() => selectLesson((lessonIdx + 1) % lessons.length)}
            />
          </div>
          {finished ? (
            <div className="kta-panel kta-done">
              <div className="kta-km" lang="km">{index >= chars.length ? '🎉 អបអរសាទរ! អ្នកបានវាយចប់ហើយ!' : '⏱ អស់ពេលហើយ!'}</div>
              <p>Speed: <strong>{cpm} CPM</strong> &nbsp;|&nbsp; Accuracy: <strong>{accuracy}%</strong></p>
              {saveStatus === 'saving' && <p role="status">កំពុងរក្សាទុកលទ្ធផល...</p>}
              {saveStatus === 'saved' && <p role="status">បានរក្សាទុកលទ្ធផលទៅគណនីរបស់អ្នក។</p>}
              {saveError && <p role="alert">{saveError}</p>}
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