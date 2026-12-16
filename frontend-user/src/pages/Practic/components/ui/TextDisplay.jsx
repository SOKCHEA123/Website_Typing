export default function TextDisplay({ text, index, progress, lessonNum = 1, totalLessons = 1, onPrev, onNext }) {
  const chars = Array.from(text);

  return (
    <div className="kta-panel kta-board">
      <div className="kta-progress-row">
        <div className="kta-bar">
          <i style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </div>
        <div className="kta-lesson-nav">
          {onPrev && <button type="button" onClick={onPrev} title="Previous Lesson">◀</button>}
          <span>{lessonNum} / {totalLessons}</span>
          {onNext && <button type="button" onClick={onNext} title="Next Lesson">▶</button>}
        </div>
      </div>
      <p className="kta-text" lang="km">
        {chars.map((ch, i) => {
          const cls = i < index ? 'done' : i === index ? 'now' : '';
          return (
            <span key={i} className={cls}>
              {ch}
            </span>
          );
        })}
      </p>
    </div>
  );
}
