export default function TopNav() {
  const items = [
    { km: 'ទំព័រដើម', en: 'Home' },
    { km: 'ហាត់វាយ', en: 'Practice', on: true },
    { km: 'ប្រកួត', en: 'Challenge' },
    { km: 'ចំណាត់ថ្នាក់', en: 'Leaderboard' },
    { km: 'ប្រវត្តិរូប', en: 'Profile' },
  ];

  return (
    <header className="kta-nav">
      <div className="kta-brand">
        <b lang="km">អក្សរខ្មែរ</b>
        <small>KHMER TYPING ARENA</small>
      </div>
      <nav>
        {items.map((item) => (
          <button key={item.en} type="button" className={item.on ? 'on' : ''}>
            <span lang="km">{item.km}</span>
            <small>{item.en}</small>
          </button>
        ))}
      </nav>
      <div className="kta-user">
        <div>
          <strong>Sokha</strong>
          <div><small>Lv.12</small></div>
        </div>
        <div className="kta-coin">🪙 2,450</div>
      </div>
    </header>
  );
}
