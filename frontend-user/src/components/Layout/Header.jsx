import React, { useState, useEffect, useRef } from 'react';
import English from '../../translate/English';
import Khmer from '../../translate/Khmer';

// Import រូបភាពពី assets (ប្តូរទៅ image.png បើចង់ប្រើរូបនោះ)
import logoImg from '../../assets/image.png';

const TRANSLATIONS = {
  EN: English,
  KH: Khmer,
};

const getByPath = (obj, path) =>
  path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);

/* ---------- Shared Smooth Button Motion ---------- */
const smoothBtnBase =
  'touch-manipulation select-none transition-[transform,background-color,border-color,color,box-shadow,opacity] duration-200 ease-out active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/70';

/* ---------- Icons ---------- */
const icons = {
  home: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  ),
  practice: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="2" y="6" width="20" height="12" rx="2.5" strokeWidth={2} />
      <path strokeLinecap="round" strokeWidth={2} d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
    </svg>
  ),
  challenge: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  leaderboard: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 21h8m-4-4v4m-4.5-9.5L5 9V5h3m8 6.5L19 9V5h-3M8 5h8v5a4 4 0 01-8 0V5z"
      />
    </svg>
  ),
  login: (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.2}
        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
      />
    </svg>
  ),
  logout: (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
      />
    </svg>
  ),
  user: (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  ),
  settings: (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  chevronDown: (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  menu: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  close: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
};

/* ---------- Nav config ---------- */
const NAV_ITEMS = [
  { id: 'Home', labelKey: 'nav.home', icon: icons.home },
  { id: 'Practice', labelKey: 'nav.practice', icon: icons.practice },
  { id: 'Challenge', labelKey: 'nav.challenge', icon: icons.challenge },
  { id: 'Leaderboard', labelKey: 'nav.leaderboard', icon: icons.leaderboard },
];

/* ---------- Flag URLs ---------- */
const FLAG_URLS = {
  KH: 'https://flagcdn.com/w40/kh.png',
  EN: 'https://flagcdn.com/w40/gb.png',
};

/* ---------- Dark Gold-and-Crimson Theme ---------- */
const themeStyles = {
  header:
    'arena-page-background border-primary-500/25 shadow-[0_10px_35px_rgba(0,0,0,0.45)]',
  logoIconBg:
    'border-primary-400/45 bg-primary-500/10 ring-1 ring-primary-300/15 group-hover:border-primary-300/70 group-hover:shadow-[0_0_16px_rgba(245,158,11,0.25)]',
  logoTitle: 'text-primary-300 group-hover:text-primary-200 transition-colors duration-200',
  logoSub: 'text-primary-300/60',
  nav: 'border-white/10 bg-black/25 backdrop-blur-md shadow-inner',
  navActive:
    'bg-gradient-to-r from-primary-300 via-primary-400 to-primary-500 text-crimson-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)]',
  navInactive:
    'text-primary-100/80 hover:-translate-y-[1px] hover:bg-white/[0.07] hover:text-primary-200 font-semibold',
  navIconActive: 'text-crimson-950 scale-105',
  navIconInactive: 'text-primary-400/85 group-hover:scale-105',
  mobileBtn:
    'border-primary-400/35 bg-white/[0.04] text-primary-300 hover:border-primary-300/70 hover:bg-primary-500/15',
  mobileMenu:
    'border-primary-500/20 bg-crimson-950/98 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.6)]',
  mobileActive:
    'bg-gradient-to-r from-primary-300 via-primary-400 to-primary-500 text-crimson-950 font-bold shadow-[0_0_14px_rgba(245,158,11,0.3)]',
  mobileInactive:
    'text-primary-100/80 hover:translate-x-1 hover:bg-white/[0.06] hover:text-primary-200',
  flagBtn:
    'border-primary-400/30 bg-white/[0.04] hover:border-primary-300/70 hover:bg-primary-500/15',
  avatarBtn:
    'border-primary-400/40 bg-white/[0.04] hover:border-primary-300/80 hover:bg-primary-500/10 shadow-[0_4px_14px_rgba(0,0,0,0.3)]',
  dropdown:
    'border-primary-500/30 bg-crimson-950/95 backdrop-blur-2xl shadow-[0_16px_45px_rgba(0,0,0,0.75)]',
  menuItem:
    'text-primary-100/85 hover:translate-x-0.5 hover:bg-primary-500/12 hover:text-primary-200',
  logoutItem:
    'text-rose-300 hover:translate-x-0.5 hover:bg-rose-500/15 hover:text-rose-200',
  loginBtn:
    'from-primary-300 via-primary-400 to-primary-500 text-crimson-950 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:-translate-y-[1px] hover:brightness-110 hover:shadow-[0_4px_24px_rgba(245,158,11,0.48)]',
};

/* ---------- Language Switch ---------- */
const LanguageSwitch = ({ lang, setLang, t }) => {
  const s = themeStyles;
  const nextLang = lang === 'KH' ? 'EN' : 'KH';
  const titleText = t('langSwitch.tooltip');

  return (
    <button
      type="button"
      onClick={() => setLang(nextLang)}
      title={titleText}
      aria-label={titleText}
      className={`group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border cursor-pointer ${smoothBtnBase} ${s.flagBtn}`}
    >
      <img
        key={lang}
        src={FLAG_URLS[lang]}
        alt={t('langSwitch.flagAlt')}
        className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-white/30 transition-transform duration-300 ease-out group-hover:scale-110"
      />
    </button>
  );
};

/* ---------- User Avatar Helper ---------- */
const getUserMeta = (user, t) => {
  const displayName =
    user?.username ||
    user?.name ||
    user?.full_name ||
    user?.email ||
    t('userMenu.defaultName');

  const email = user?.email || '';

  const avatarUrl =
    user?.avatar ||
    user?.avatar_url ||
    user?.avatarUrl ||
    user?.picture ||
    user?.photoURL ||
    user?.photo ||
    user?.profile_picture ||
    user?.profilePicture ||
    user?.image ||
    user?.profile?.avatar ||
    user?.profile?.picture ||
    user?.profile?.photo;

  const initial = displayName.trim().charAt(0).toUpperCase() || 'U';

  return { displayName, email, avatarUrl, initial };
};

/* ---------- User Dropdown Menu ---------- */
const UserMenu = ({
  lang,
  t,
  user,
  onLogout,
  onProfileClick,
  onSettingsClick,
  compact = false,
}) => {
  const s = themeStyles;
  const fontClass = lang === 'EN' ? 'font-sans' : 'font-khmer';
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const menuRef = useRef(null);

  const { displayName, email, avatarUrl, initial } = getUserMeta(user, t);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    setImgError(false);
  }, [avatarUrl]);

  const handleAction = (callback) => {
    setOpen(false);
    if (callback) callback();
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title={displayName}
        aria-label={t('userMenu.ariaLabel')}
        aria-expanded={open}
        className={`group relative flex items-center gap-2 rounded-full border p-1 pr-2.5 cursor-pointer ${smoothBtnBase} ${s.avatarBtn}`}
      >
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-crimson-900 text-xs font-bold text-primary-300 ring-2 ring-primary-400/75">
            {avatarUrl && !imgError ? (
              <img
                key={avatarUrl}
                src={avatarUrl}
                alt={displayName}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{initial}</span>
            )}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-crimson-950" />
        </div>

        <span
          className={`text-primary-300/80 transition-transform duration-300 ease-out group-hover:text-primary-200 ${
            open ? 'rotate-180' : ''
          }`}
        >
          {icons.chevronDown}
        </span>
      </button>

      <div
        className={`absolute z-50 w-64 overflow-hidden rounded-2xl border p-2 transition-[opacity,transform,visibility] duration-200 ease-out ${
          s.dropdown
        } ${compact ? 'bottom-full left-0 mb-2 origin-bottom-left' : 'right-0 mt-2.5 origin-top-right'} ${
          open
            ? 'pointer-events-auto visible translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none invisible -translate-y-1.5 scale-95 opacity-0'
        }`}
      >
        <div className="mb-1.5 flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.04] p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-crimson-900 text-sm font-bold text-primary-300 ring-2 ring-primary-400/75">
            {avatarUrl && !imgError ? (
              <img
                src={avatarUrl}
                alt={displayName}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{initial}</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p
              className={`truncate text-sm font-bold text-primary-200 ${fontClass}`}
              title={displayName}
            >
              {displayName}
            </p>
            {email && (
              <p
                className="truncate font-sans text-[11px] text-primary-100/55"
                title={email}
              >
                {email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() =>
              handleAction(
                onProfileClick ||
                  (() => {
                    window.location.href = '/profile';
                  })
              )
            }
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold cursor-pointer ${smoothBtnBase} ${s.menuItem} ${fontClass}`}
          >
            <span className="text-primary-400">{icons.user}</span>
            <span>{t('userMenu.profile')}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleAction(
                onSettingsClick ||
                  (() => {
                    window.location.href = '/settings';
                  })
              )
            }
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold cursor-pointer ${smoothBtnBase} ${s.menuItem} ${fontClass}`}
          >
            <span className="text-primary-400">{icons.settings}</span>
            <span>{t('userMenu.settings')}</span>
          </button>
        </div>

        <div className="my-1.5 border-t border-white/10" />

        <button
          type="button"
          onClick={() => handleAction(onLogout)}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold cursor-pointer ${smoothBtnBase} ${s.logoutItem} ${fontClass}`}
        >
          <span>{icons.logout}</span>
          <span>{t('userMenu.logout')}</span>
        </button>
      </div>
    </div>
  );
};

/* ---------- Auth Actions ---------- */
const AuthActions = ({
  lang,
  t,
  user,
  onLoginClick,
  onLogout,
  onProfileClick,
  onSettingsClick,
  compact = false,
}) => {
  const fontClass = lang === 'EN' ? 'font-sans' : 'font-khmer';
  const s = themeStyles;

  if (user) {
    return (
      <UserMenu
        lang={lang}
        t={t}
        user={user}
        onLogout={onLogout}
        onProfileClick={onProfileClick}
        onSettingsClick={onSettingsClick}
        compact={compact}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onLoginClick}
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r text-sm font-semibold cursor-pointer ${smoothBtnBase} ${
        s.loginBtn
      } ${compact ? 'px-4 py-2.5' : 'px-5 py-2.5'}`}
    >
      {icons.login}
      <span className={fontClass}>{t('auth.login')}</span>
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
  onProfileClick,
  onSettingsClick,
}) => {
  const [localActiveTab, setLocalActiveTab] = useState('Home');
  const [localLang, setLocalLang] = useState('KH');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTab = activeTabProp || localActiveTab;
  const setActiveTab = setActiveTabProp || setLocalActiveTab;
  const lang = langProp || localLang;
  const setLang = setLangProp || setLocalLang;

  const t = (key) => {
    const activeDict = TRANSLATIONS[lang] || TRANSLATIONS.KH;
    return getByPath(activeDict, key) ?? getByPath(TRANSLATIONS.KH, key) ?? key;
  };

  const s = themeStyles;
  const fontClass = lang === 'EN' ? 'font-sans' : 'font-khmer';
  const menuAriaLabel = t('mobileMenu.toggleAriaLabel');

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

  const handleProfile = () => {
    setMobileMenuOpen(false);
    if (onProfileClick) onProfileClick();
    else navigateTo('Profile');
  };

  const handleSettings = () => {
    setMobileMenuOpen(false);
    if (onSettingsClick) onSettingsClick();
    else navigateTo('Settings');
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors duration-300 ${s.header}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          type="button"
          onClick={() => navigateTo('Home')}
          className={`group flex shrink-0 items-center gap-3 text-left cursor-pointer rounded-xl p-1 -m-1 ${smoothBtnBase}`}
        >
          <div
            className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 ease-out ${s.logoIconBg}`}
          >
            <img
              src={logoImg}
              alt={t('brand.logoAlt')}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-110"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`${fontClass} text-lg font-bold tracking-wide ${s.logoTitle}`}>
              {t('brand.title')}
            </span>
            <span
              className={`text-[9px] font-semibold uppercase tracking-[0.18em] ${s.logoSub}`}
            >
              {t('brand.subtitle')}
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          className={`hidden items-center gap-2 rounded-full border p-2 lg:flex ${s.nav}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3 text-[15px] leading-none cursor-pointer ${smoothBtnBase} ${
                  isActive ? s.navActive : s.navInactive
                }`}
              >
                <span
                  className={`transition-transform duration-200 ease-out ${
                    isActive ? s.navIconActive : s.navIconInactive
                  }`}
                >
                  {item.icon}
                </span>
                <span className={fontClass}>{t(item.labelKey)}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2.5">
          <LanguageSwitch lang={lang} setLang={setLang} t={t} />

          <div className="hidden md:flex">
            <AuthActions
              lang={lang}
              t={t}
              user={user}
              onLoginClick={handleLogin}
              onLogout={handleLogout}
              onProfileClick={handleProfile}
              onSettingsClick={handleSettings}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`flex h-11 w-11 items-center justify-center rounded-full border cursor-pointer lg:hidden ${smoothBtnBase} ${s.mobileBtn}`}
            aria-label={menuAriaLabel}
            aria-expanded={mobileMenuOpen}
          >
            <span
              className={`transition-transform duration-200 ease-out ${
                mobileMenuOpen ? 'rotate-90 scale-105' : 'rotate-0 scale-100'
              }`}
            >
              {mobileMenuOpen ? icons.close : icons.menu}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (Smooth Height + Fade) */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <div className={`border-t px-4 py-4 ${s.mobileMenu}`}>
            <div className="mx-auto max-w-7xl space-y-3">
              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] cursor-pointer ${smoothBtnBase} ${
                        isActive ? s.mobileActive : s.mobileInactive
                      }`}
                    >
                      <span
                        className={`transition-transform duration-200 ease-out ${
                          isActive ? s.navIconActive : s.navIconInactive
                        }`}
                      >
                        {item.icon}
                      </span>
                      <span className={fontClass}>{t(item.labelKey)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3.5 md:hidden">
                <AuthActions
                  lang={lang}
                  t={t}
                  user={user}
                  onLoginClick={handleLogin}
                  onLogout={handleLogout}
                  onProfileClick={handleProfile}
                  onSettingsClick={handleSettings}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;