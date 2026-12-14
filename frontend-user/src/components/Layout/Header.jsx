import React, { useState } from 'react';

/* ---------- Icons ---------- */
const icons = {
  home: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  ),
  practice: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="2" y="6" width="20" height="12" rx="2.5" strokeWidth={2} />
      <path strokeLinecap="round" strokeWidth={2} d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
    </svg>
  ),
  challenge: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  leaderboard: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 21h8m-4-4v4m-4.5-9.5L5 9V5h3m8 6.5L19 9V5h-3M8 5h8v5a4 4 0 01-8 0V5z"
      />
    </svg>
  ),
  login: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
      />
    </svg>
  ),
  logout: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
      />
    </svg>
  ),
  menu: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  close: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

/* ---------- Nav config ---------- */
const NAV_ITEMS = [
  { id: 'Home', labelEn: 'Home', labelKh: 'ទំព័រដើម', icon: icons.home },
  { id: 'Practice', labelEn: 'Practice', labelKh: 'ហ្វឹកហាត់', icon: icons.practice },
  { id: 'Challenge', labelEn: 'Challenge', labelKh: 'ប្រកួតប្រជែង', icon: icons.challenge },
  { id: 'Leaderboard', labelEn: 'Leaderboard', labelKh: 'តារាងពិន្ទុ', icon: icons.leaderboard },
];

/* ---------- Flag URLs ---------- */
const FLAG_URLS = {
  KH: 'https://flagcdn.com/w40/kh.png',
  EN: 'https://flagcdn.com/w40/gb.png',
};

/* ---------- Dark gold-and-crimson theme ---------- */
const themeStyles = {
  header: 'arena-page-background border-primary-500/30 shadow-[0_8px_30px_rgba(0,0,0,0.35)]',
  logoIconBg: 'border-primary-500/40 bg-primary-500/10 group-hover:bg-primary-500/15',
  logoIcon: 'text-primary-400',
  logoTitle: 'text-primary-300',
  logoSub: 'text-primary-300/60',
  nav: 'border-white/5 bg-white/[0.03]',
  navActive: 'bg-primary-400 text-crimson-950',
  navInactive: 'text-primary-100/75 hover:bg-white/5 hover:text-primary-200',
  navIconActive: 'text-crimson-950',
  navIconInactive: 'text-primary-400/75',
  mobileBtn:
    'border-primary-400/35 bg-crimson-900/90 text-primary-300 hover:border-primary-300 hover:bg-primary-500/15',
  mobileMenu: 'border-primary-500/15 bg-crimson-950',
  mobileActive: 'bg-primary-400 text-crimson-950',
  mobileInactive: 'text-primary-100/80 hover:bg-white/5',
  flagBtn:
    'border-primary-400/35 bg-crimson-900/90 hover:border-primary-300 hover:bg-primary-500/15 shadow-[0_4px_14px_rgba(0,0,0,0.3)]',
  userText: 'text-primary-300',
  logoutBtn:
    'border-primary-400/40 bg-primary-500/10 text-primary-200 hover:bg-primary-500/20 hover:text-primary-100',
  loginBtn:
    'from-primary-300 via-primary-400 to-primary-500 text-crimson-950 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:from-primary-200 hover:to-primary-400',
};

/* ---------- Single Flag Toggle Button ---------- */
const LanguageSwitch = ({ lang, setLang }) => {
  const s = themeStyles;
  const nextLang = lang === 'KH' ? 'EN' : 'KH';
  const titleText =
    lang === 'KH'
      ? 'ភាសាបច្ចុប្បន្ន៖ ខ្មែរ (ចុចដើម្បីប្ដូរទៅ English)'
      : 'Current: English (Click to switch to Khmer)';

  return (
    <button
      type="button"
      onClick={() => setLang(nextLang)}
      title={titleText}
      aria-label={titleText}
      className={`group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition duration-200 active:scale-95 cursor-pointer ${s.flagBtn}`}
    >
      <img
        src={FLAG_URLS[lang]}
        alt={lang === 'KH' ? 'Khmer Flag' : 'English Flag'}
        className="h-4 w-6 rounded-[3px] object-cover ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-105"
      />
    </button>
  );
};

/* ---------- Auth Actions ---------- */
const AuthActions = ({ lang, user, onLoginClick, onLogout, compact = false }) => {
  const fontClass = lang === 'EN' ? 'font-sans' : 'font-khmer';
  const s = themeStyles;

  if (user) {
    const displayName =
      user.username || user.name || user.email || (lang === 'EN' ? 'Account' : 'គណនី');

    return (
      <div className="flex shrink-0 items-center gap-2.5">
        <span
          title={displayName}
          className={`max-w-[160px] truncate whitespace-nowrap text-xs font-bold ${s.userText}`}
        >
          {displayName}
        </span>
        <button
          type="button"
          onClick={onLogout}
          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border text-xs font-semibold transition active:scale-95 cursor-pointer ${s.logoutBtn} ${
            compact ? 'px-3 py-1.5' : 'px-4 py-2'
          }`}
        >
          {icons.logout}
          <span className={fontClass}>{lang === 'EN' ? 'Logout' : 'ចាកចេញ'}</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onLoginClick}
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r text-sm font-semibold transition active:scale-95 cursor-pointer ${s.loginBtn} ${
        compact ? 'px-4 py-2' : 'px-5 py-2.5'
      }`}
    >
      {icons.login}
      <span className={fontClass}>{lang === 'EN' ? 'Login' : 'ចូលគណនី'}</span>
    </button>
  );
};

/* ---------- Main Header ---------- */
const Header = ({
  activeTab: activeTabProp,
  setActiveTab: setActiveTabProp,
  lang: langProp,
  setLang: setLangProp,
  user = null,
  onLoginClick,
  onLogout,
}) => {
  const [localActiveTab, setLocalActiveTab] = useState('Home');
  const [localLang, setLocalLang] = useState('KH');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTab = activeTabProp || localActiveTab;
  const setActiveTab = setActiveTabProp || setLocalActiveTab;
  const lang = langProp || localLang;
  const setLang = setLangProp || setLocalLang;

  const s = themeStyles;
  const label = (item) => (lang === 'EN' ? item.labelEn : item.labelKh);
  const fontClass = lang === 'EN' ? 'font-sans' : 'font-khmer';

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const handleLogin = () => {
    setMobileMenuOpen(false);
    if (onLoginClick) onLoginClick();
    else navigateTo('Login');
  };

  const handleLogout = () => {
    setMobileMenuOpen(false);
    if (onLogout) onLogout();
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-lg transition-colors duration-300 ${s.header}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigateTo('Home')}
          className="group flex shrink-0 items-center gap-3 text-left cursor-pointer"
        >
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${s.logoIconBg}`}
          >
            <svg viewBox="0 0 64 64" className={`h-6 w-6 ${s.logoIcon}`} fill="currentColor">
              <path d="M32 7 L28.5 18 H35.5 Z" />
              <rect x="27.5" y="18" width="9" height="12" rx="1.5" />
              <path d="M19.5 14 L16.5 23 H22.5 Z" />
              <rect x="16.5" y="23" width="6" height="9" rx="1" />
              <path d="M44.5 14 L41.5 23 H47.5 Z" />
              <rect x="41.5" y="23" width="6" height="9" rx="1" />
              <path d="M9 32 H55 V43 H36.5 V37 C36.5 34.5 27.5 34.5 27.5 37 V43 H9 Z" />
              <rect x="5" y="45" width="54" height="3.5" rx="1.75" />
            </svg>
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`font-khmer text-lg font-bold ${s.logoTitle}`}>អក្សរខ្មែរ</span>
            <span
              className={`text-[9px] font-semibold uppercase tracking-[0.15em] ${s.logoSub}`}
            >
              Khmer Typing Arena
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          className={`hidden items-center gap-1 rounded-full border p-1 lg:flex ${s.nav}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm transition cursor-pointer ${
                  isActive ? s.navActive : s.navInactive
                }`}
              >
                <span className={isActive ? s.navIconActive : s.navIconInactive}>
                  {item.icon}
                </span>
                <span className={fontClass}>{label(item)}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <LanguageSwitch lang={lang} setLang={setLang} />
          <AuthActions
            lang={lang}
            user={user}
            onLoginClick={handleLogin}
            onLogout={handleLogout}
          />
        </div>

        {/* Mobile Quick Flag Toggle + Menu */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <LanguageSwitch lang={lang} setLang={setLang} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition active:scale-95 cursor-pointer ${s.mobileBtn}`}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? icons.close : icons.menu}
          </button>
        </div>

        {/* Tablet Menu Toggle (md to lg) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`hidden h-10 w-10 items-center justify-center rounded-xl border transition active:scale-95 cursor-pointer md:flex lg:hidden ${s.mobileBtn}`}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? icons.close : icons.menu}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`space-y-3 border-t px-4 py-4 lg:hidden ${s.mobileMenu}`}>
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition cursor-pointer ${
                    isActive ? s.mobileActive : s.mobileInactive
                  }`}
                >
                  <span className={isActive ? s.navIconActive : s.navIconInactive}>
                    {item.icon}
                  </span>
                  <span className={fontClass}>{label(item)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-current/10 pt-3">
            <LanguageSwitch lang={lang} setLang={setLang} />
            <AuthActions
              lang={lang}
              user={user}
              onLoginClick={handleLogin}
              onLogout={handleLogout}
              compact
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;