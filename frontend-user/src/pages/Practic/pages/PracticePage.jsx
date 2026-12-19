import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import StatCard from '../components/ui/StatCard';
import TextDisplay from '../components/ui/TextDisplay';
import KeyboardView from '../components/ui/KeyboardView';
import AchievementPanel from '../components/ui/AchievementPanel';
import {
  calcStats,
  getFingerHint,
  getKeyboardKeyInfo,
  getKeyboardTarget,
  mapKeyToKhmer,
  mapPhysicalKeyToKhmer,
  normalizeNidaText,
} from '../utils/khmerKeys';
import { arenaService } from '../../../services/arenaService';
import angkorEmblem from '../../../assets/image.png';
import welcomeCharacter from '../../../assets/Logo.png';
import '../components/ui/practice.css';

// ---------- Constants ----------

const DURATION = 60;
const NOTE_INTERVAL_MS = 600;
const WRONG_FEEDBACK_MS = 220;
const KHMER_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];
const BG_IMAGE = `${process.env.PUBLIC_URL}/angkor-bg.jpg`;

const ERROR_MESSAGES = {
  INVALID_CATEGORIES: 'ទិន្នន័យប្រភេទមេរៀនពីម៉ាស៊ីនមេមិនត្រឹមត្រូវទេ។',
  LOAD_CATEGORIES: 'មិនអាចទាញយកប្រភេទមេរៀនបានទេ។',
  INVALID_LESSONS: 'ទិន្នន័យមេរៀនពីម៉ាស៊ីនមេមិនត្រឹមត្រូវទេ។',
  LOAD_LESSONS: 'មិនអាចទាញយកមេរៀនបានទេ។',
  SAVE_RESULT: 'មិនអាចរក្សាទុកលទ្ធផលបានទេ។',
};

const toErrorMessage = (error, fallback) =>
  error instanceof Error ? error.message : fallback;

// ---------- Audio helpers ----------

function ensureAudioContext(ref) {
  if (!ref.current) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    ref.current = new Ctor();
  }
  if (ref.current.state === 'suspended') {
    ref.current.resume().catch(() => {});
  }
  return ref.current;
}

function playTone(ctx, { type, freq, duration, volume }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function useAudio() {
  const ctxRef = useRef(null);

  const playNote = useCallback((freq) => {
    const ctx = ensureAudioContext(ctxRef);
    if (ctx) playTone(ctx, { type: 'sine', freq, duration: 0.55, volume: 0.035 });
  }, []);

  const playClick = useCallback((ok = true) => {
    const ctx = ensureAudioContext(ctxRef);
    if (!ctx) return;
    playTone(ctx, {
      type: ok ? 'triangle' : 'sawtooth',
      freq: ok ? 520 : 180,
      duration: 0.06,
      volume: 0.06,
    });
  }, []);

  useEffect(
    () => () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    },
    []
  );

  return { playNote, playClick };
}

// ---------- Selection view ----------

function SelectionHero({ selectedCategory }) {
  return (
    <div className="kta-selection-hero">
      <div className="kta-welcome-banner">
        <span className="kta-welcome-portrait">
          <img src={welcomeCharacter} alt="" />
        </span>
        <span className="kta-welcome-copy">
          <strong lang="km">សូមស្វាគមន៍!</strong>
          <span>Welcome to Khmer Typing Arena</span>
        </span>
      </div>
      <h1 className="kta-title kta-selection-title" lang="km">
        {selectedCategory
          ? `ជ្រើសរើសមេរៀន - ${selectedCategory.name}`
          : 'ជ្រើសរើសប្រភេទមេរៀន - Select Lesson Category'}
      </h1>
      <p className="kta-selection-subtitle" lang="km">
        ជ្រើសរើសមេរៀនដែលអ្នកចូលចិត្ត ហើយចាប់ផ្តើមហាត់វាយអក្សរខ្មែរ
      </p>
      <div className="kta-selection-divider" aria-hidden="true">
        <span />
        <b>✦</b>
        <span />
      </div>
    </div>
  );
}

function CategoryCard({ category, onSelect }) {
  return (
    <button
      type="button"
      className="kta-panel kta-lesson-card kta-category-card"
      onClick={() => onSelect(category.id)}
    >
      <span className="kta-lesson-art" aria-hidden="true">
        <img src={angkorEmblem} alt="" />
      </span>
      <span className="kta-lesson-content">
        <span className="kta-km" lang="km">ប្រភេទមេរៀន</span>
        <strong>{category.name}</strong>
        {category.description && (
          <span className="kta-lesson-description" lang="km">
            {category.description}
          </span>
        )}
        <span className="kta-start-pill">
          📚 {category.lesson_count} មេរៀន <span aria-hidden="true">→</span>
        </span>
      </span>
    </button>
  );
}

function LessonCard({ lesson, idx, onSelect }) {
  return (
    <button
      type="button"
      className="kta-panel kta-lesson-card"
      onClick={() => onSelect(idx)}
    >
      <div className="kta-km" lang="km">មេរៀនទី {idx + 1}</div>
      <strong>{lesson.title || `Lesson ${idx + 1}`}</strong>
      <p lang="km">{lesson.text}</p>
      <span className="kta-start-pill">▶ ចាប់ផ្តើមហាត់</span>
    </button>
  );
}

function SelectionView({
  categories,
  selectedCategory,
  selectedCategoryId,
  lessons,
  loadingCategories,
  loadingLessons,
  categoryLoadError,
  lessonLoadError,
  onSelectCategory,
  onSelectLesson,
  onBackToCategories,
  onHome,
}) {
  const showingCategories = selectedCategoryId === null;

  return (
    <div className="kta-page kta-selection-page">
      <div
        className="kta-bg"
        style={{
          backgroundImage: `linear-gradient(180deg, #26080770 0%, #35100cb0 48%, #160507e8 100%), url(${BG_IMAGE})`,
        }}
      />
      <div className="kta-lessons-wrap">
        <SelectionHero selectedCategory={selectedCategory} />

        {showingCategories ? (
          loadingCategories ? (
            <p className="kta-panel">កំពុងទាញយកប្រភេទមេរៀនពីម៉ាស៊ីនមេ...</p>
          ) : categoryLoadError ? (
            <p className="kta-panel" role="alert">{categoryLoadError}</p>
          ) : categories.length === 0 ? (
            <p className="kta-panel">
              មិនទាន់មានប្រភេទដែលមានមេរៀនទេ។ សូមបង្កើតប្រភេទ និងភ្ជាប់មេរៀនតាម Admin។
            </p>
          ) : (
            <div className="kta-lessons-grid">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onSelect={onSelectCategory}
                />
              ))}
            </div>
          )
        ) : (
          <>
            <button type="button" className="kta-back-home" onClick={onBackToCategories}>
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
                  <LessonCard
                    key={lesson.id ?? idx}
                    lesson={lesson}
                    idx={idx}
                    onSelect={onSelectLesson}
                  />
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

// ---------- Practice session ----------

function PracticeSession({
  lesson,
  lessonIdx,
  lessonsCount,
  music,
  onToggleMusic,
  onPrevLesson,
  onNextLesson,
  onExit,
}) {
  const { playNote, playClick } = useAudio();

  const lessonText = useMemo(() => normalizeNidaText(lesson.text || ''), [lesson.text]);
  const chars = useMemo(() => Array.from(lessonText), [lessonText]);

  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [errors, setErrors] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [saveError, setSaveError] = useState('');

  const resultSubmittedRef = useRef(false);
  const wrongTimerRef = useRef(null);

  const finished = index >= chars.length || left <= 0;

  // Background music loop
  useEffect(() => {
    if (!music || paused) return;
    let step = 0;
    const id = setInterval(() => {
      playNote(KHMER_NOTES[step % KHMER_NOTES.length]);
      step += 1;
    }, NOTE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [music, paused, playNote]);

  // Countdown timer (stops cleanly at 0)
  useEffect(() => {
    if (!started || paused || finished) return;
    const id = setInterval(() => {
      setLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [started, paused, finished]);

  // Cleanup on unmount
  useEffect(() => () => clearTimeout(wrongTimerRef.current), []);

  // Save result once when the session finishes
  useEffect(() => {
    if (!started || !finished || resultSubmittedRef.current) return;
    resultSubmittedRef.current = true;
    setSaveStatus('saving');
    setSaveError('');

    const elapsed = Math.max(1, DURATION - left);
    const { cpm, accuracy } = calcStats({ typed, errors, elapsed });

    arenaService
      .savePracticeResult({
        textId: lesson.id,
        wpm: cpm / 5,
        accuracy,
        duration: elapsed,
        errors,
      })
      .then(() => setSaveStatus('saved'))
      .catch((error) => {
        setSaveStatus('');
        setSaveError(toErrorMessage(error, ERROR_MESSAGES.SAVE_RESULT));
      });
  }, [lesson.id, started, finished, errors, left, typed]);

  // Stable keyboard listener; latest logic read through a ref
  const keyHandlerRef = useRef(null);
  keyHandlerRef.current = (e) => {
    if (paused || finished) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const physicalOutput = mapPhysicalKeyToKhmer(e.code, e.shiftKey);
    const nativeKhmerKey = /[\u1780-\u17FF]/.test(e.key || '');
    if (!e.key && !physicalOutput) return;
    if ((e.key || '').length > 1 && !nativeKhmerKey && !physicalOutput) return;

    e.preventDefault();
    if (!started) setStarted(true);

    const capsLockActive = e.getModifierState?.('CapsLock') || false;
    const mappedKey = nativeKhmerKey || capsLockActive
      ? mapKeyToKhmer(e.key || '')
      : physicalOutput || mapKeyToKhmer(e.key || '');
    const typedChars = Array.from(mappedKey);
    const expectedChars = chars.slice(index, index + typedChars.length);
    const matchesExpected = typedChars.length > 0
      && expectedChars.length === typedChars.length
      && typedChars.every((char, charIndex) => char === expectedChars[charIndex]);

    if (matchesExpected) {
      if (music) playClick(true);
      setWrong(false);
      setIndex((i) => i + typedChars.length);
      setTyped((n) => n + typedChars.length);
    } else {
      if (music) playClick(false);
      setErrors((n) => n + 1);
      setWrong(true);
      clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = setTimeout(() => setWrong(false), WRONG_FEEDBACK_MS);
    }
  };

  useEffect(() => {
    const handler = (e) => keyHandlerRef.current?.(e);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const restart = useCallback(() => {
    resultSubmittedRef.current = false;
    clearTimeout(wrongTimerRef.current);
    setIndex(0);
    setTyped(0);
    setErrors(0);
    setLeft(DURATION);
    setPaused(false);
    setStarted(false);
    setWrong(false);
    setSaveStatus('');
    setSaveError('');
  }, []);

  const { cpm, accuracy } = calcStats({ typed, errors, elapsed: DURATION - left });
  const keyboardTarget = getKeyboardTarget(chars, index);
  const keyboardKeyInfo = getKeyboardKeyInfo(keyboardTarget);
  const keyName = keyboardKeyInfo.physicalKey.length === 1
    ? keyboardKeyInfo.physicalKey.toUpperCase()
    : keyboardKeyInfo.physicalKey;
  const keySequence = !keyboardTarget
    ? []
    : keyboardTarget === ' '
      ? ['Space']
      : keyboardKeyInfo.requiresShift
        ? ['Shift', keyName]
        : [keyName];
  const targetLabel = keyboardTarget === ' ' ? 'ដកឃ្លា' : keyboardTarget;

  return (
    <div className="kta-page kta-practice-page">
      <div
        className="kta-bg"
        style={{
          backgroundImage: `linear-gradient(#e0743c15, #1b0a0acc), url(${BG_IMAGE})`,
        }}
      />
      <main className="kta-main">
        <section className="kta-stats">
          <StatCard km="ពេលវេលា" en="Time" value={left} unit="s" icon="⏱" />
          <StatCard km="ល្បឿន" en="Speed" value={cpm} unit=" CPM" icon="⚡" />
          <StatCard km="ភាពត្រឹមត្រូវ" en="Accuracy" value={accuracy} unit="%" icon="🎯" />
        </section>

        <section className="kta-center">
          <div className="kta-title" lang="km">
            ហាត់វាយអក្សរ - Khmer Typing Practice
          </div>
          <div className={wrong ? 'kta-shake' : ''}>
            <TextDisplay
              text={lessonText}
              index={index}
              progress={(index / chars.length) * 100}
              lessonNum={lessonIdx + 1}
              totalLessons={lessonsCount}
              onPrev={onPrevLesson}
              onNext={onNextLesson}
            />
          </div>

          {finished ? createPortal(
            <div className="kta-completion-overlay">
              <section
                className="kta-panel kta-done"
                role="dialog"
                aria-modal="true"
                aria-labelledby="kta-completion-title"
              >
                <h2 id="kta-completion-title" className="kta-km" lang="km">
                  {index >= chars.length
                    ? '🎉 អបអរសាទរ! អ្នកបានវាយចប់ហើយ!'
                    : '⏱ អស់ពេលហើយ!'}
                </h2>
                <p>
                  Speed: <strong>{cpm} CPM</strong> &nbsp;|&nbsp; Accuracy:{' '}
                  <strong>{accuracy}%</strong>
                </p>
                {saveStatus === 'saving' && (
                  <p role="status">កំពុងរក្សាទុកលទ្ធផល...</p>
                )}
                {saveStatus === 'saved' && (
                  <p role="status">បានរក្សាទុកលទ្ធផលទៅគណនីរបស់អ្នក។</p>
                )}
                {saveError && <p role="alert">{saveError}</p>}
                <div className="kta-done-actions">
                  <button className="return-to-lessons" onClick={onExit}>
                    ← ត្រឡប់ទៅបញ្ជីមេរៀន
                  </button>
                  <button className="play-again" onClick={restart}>
                    ⟳ លេងម្ដងទៀត (Play Again)
                  </button>
                </div>
              </section>
            </div>,
            document.body
          ) : (
            <>
              <KeyboardView target={keyboardTarget} />
              <div className="kta-hint" lang="km" aria-live="polite">
                <span className="kta-hint-label">ចុចគ្រាប់ចុចដែលភ្លឺពណ៌បៃតង</span>
                <div
                  className="kta-hint-keys"
                  aria-label={keyboardTarget
                    ? `ចុច ${keySequence.join(' + ')} ដើម្បីវាយ ${targetLabel}`
                    : 'រួចរាល់'}
                >
                  {keySequence.map((key) => (
                    <kbd key={key} className="kta-hint-key">{key}</kbd>
                  ))}
                  {keyboardTarget && (
                    <>
                      <span className="kta-hint-arrow" aria-hidden="true">→</span>
                      <kbd className="kta-hint-target">{targetLabel}</kbd>
                    </>
                  )}
                </div>
                <strong className="kta-hint-instruction">
                  {getFingerHint(keyboardTarget)}
                </strong>
              </div>
            </>
          )}
        </section>

        <AchievementPanel />
      </main>

      <footer className="kta-foot">
        <button onClick={onToggleMusic}>♪ Music {music ? 'ON' : 'OFF'}</button>
        <div>
          <button onClick={() => setPaused((p) => !p)}>
            {paused ? '▶ Resume' : '⏸ Pause'}
          </button>
          <button onClick={restart}>⟳ Restart</button>
          <button className="exit" onClick={onExit}>
            ➜ រើសមេរៀន
          </button>
        </div>
      </footer>
    </div>
  );
}

// ---------- Page orchestrator ----------

export default function PracticePage({ onHome }) {
  const [categories, setCategories] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [lessonIdx, setLessonIdx] = useState(null);

  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingLessons, setLoadingLessons] = useState(false);
  const [categoryLoadError, setCategoryLoadError] = useState('');
  const [lessonLoadError, setLessonLoadError] = useState('');

  const [music, setMusic] = useState(true);
  const categoryRequestRef = useRef(0);

  const selectedCategory = useMemo(
    () => categories.find((c) => String(c.id) === String(selectedCategoryId)),
    [categories, selectedCategoryId]
  );

  // Load categories once
  useEffect(() => {
    let active = true;
    arenaService
      .getCategories({ isChallenge: false })
      .then((data) => {
        if (!active) return;
        if (!Array.isArray(data)) throw new Error(ERROR_MESSAGES.INVALID_CATEGORIES);
        setCategories(data);
      })
      .catch((error) => {
        if (active) {
          setCategoryLoadError(toErrorMessage(error, ERROR_MESSAGES.LOAD_CATEGORIES));
        }
      })
      .finally(() => {
        if (active) setLoadingCategories(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const selectCategory = useCallback(async (categoryId) => {
    const token = ++categoryRequestRef.current;
    setSelectedCategoryId(categoryId);
    setLessonIdx(null);
    setLessons([]);
    setLessonLoadError('');
    setLoadingLessons(true);

    try {
      const data = await arenaService.getLessonsByCategory(categoryId, {
        isChallenge: false,
      });
      if (token !== categoryRequestRef.current) return;
      if (!Array.isArray(data)) throw new Error(ERROR_MESSAGES.INVALID_LESSONS);
      setLessons(data.map((l) => ({ ...l, text: l.content_text })));
    } catch (error) {
      if (token !== categoryRequestRef.current) return;
      setLessonLoadError(toErrorMessage(error, ERROR_MESSAGES.LOAD_LESSONS));
    } finally {
      if (token === categoryRequestRef.current) setLoadingLessons(false);
    }
  }, []);

  const backToCategories = useCallback(() => {
    categoryRequestRef.current += 1; // cancel any in-flight request
    setSelectedCategoryId(null);
    setLessons([]);
    setLessonLoadError('');
    setLoadingLessons(false);
    setLessonIdx(null);
  }, []);

  const selectLesson = useCallback((idx) => setLessonIdx(idx), []);
  const exitPractice = useCallback(() => setLessonIdx(null), []);
  const toggleMusic = useCallback(() => setMusic((m) => !m), []);

  const activeLesson = lessonIdx !== null ? lessons[lessonIdx] : null;

  if (!activeLesson) {
    return (
      <SelectionView
        categories={categories}
        selectedCategory={selectedCategory}
        selectedCategoryId={selectedCategoryId}
        lessons={lessons}
        loadingCategories={loadingCategories}
        loadingLessons={loadingLessons}
        categoryLoadError={categoryLoadError}
        lessonLoadError={lessonLoadError}
        onSelectCategory={selectCategory}
        onSelectLesson={selectLesson}
        onBackToCategories={backToCategories}
        onHome={onHome}
      />
    );
  }

  const totalLessons = lessons.length;

  return (
    <PracticeSession
      key={activeLesson.id ?? lessonIdx}
      lesson={activeLesson}
      lessonIdx={lessonIdx}
      lessonsCount={totalLessons}
      music={music}
      onToggleMusic={toggleMusic}
      onPrevLesson={() => selectLesson((lessonIdx - 1 + totalLessons) % totalLessons)}
      onNextLesson={() => selectLesson((lessonIdx + 1) % totalLessons)}
      onExit={exitPractice}
    />
  );
}