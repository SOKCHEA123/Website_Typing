export default function StatCard({ km, en, value, unit = '', icon }) {
  return (
    <div className="kta-panel kta-stat">
      <span className="kta-stat-icon">{icon}</span>
      <div>
        <div className="kta-km" lang="km">{km}</div>
        <div className="kta-en">{en}</div>
      </div>
      <div className="kta-stat-value">
        {value}
        {unit}
      </div>
    </div>
  );
}
