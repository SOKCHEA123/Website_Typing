export default function AchievementPanel() {
  return (
    <aside className="kta-side">
      <div className="kta-panel kta-ach">
        <div className="kta-km" lang="km">សមិទ្ធផល</div>
        <div className="kta-en">Achievement</div>
        <div className="kta-medal">🏅</div>
        <strong>Typing Master</strong>
        <small>Play 10 games</small>
        <div className="kta-bar gold">
          <i style={{ width: '60%' }} />
        </div>
        <small>6 / 10</small>
      </div>
      <div className="kta-panel kta-tip">
        <div lang="km">“បន្តទឹកចិត្ត... អ្នកនឹងក្លាយជាអ្នកជំនាញ!”</div>
        <small>Keep going! You can do it!</small>
      </div>
    </aside>
  );
}
