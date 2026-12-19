import React from 'react';
import logo from '../../assets/Logo.png';
import English from '../../translate/English';
import Khmer from '../../translate/Khmer';

const TRANSLATIONS = {
  EN: English,
  KH: Khmer,
};

const getByPath = (obj, path) =>
  path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);

function Footer({ onNavigate, lang = 'KH' }) {
  const currentYear = new Date().getFullYear();
  const fontClass = lang === 'EN' ? 'font-sans' : 'font-khmer';

  const t = (key) => {
    const activeDict = TRANSLATIONS[lang] || TRANSLATIONS.KH;
    return getByPath(activeDict, key) ?? getByPath(TRANSLATIONS.KH, key) ?? key;
  };

  const handleLinkClick = (event, href) => {
    const tabs = {
      '#home': 'Home',
      '#practice': 'Practice',
      '#challenge': 'Challenge',
      '#leaderboard': 'Leaderboard',
    };
    const tab = tabs[href];

    if (tab && onNavigate) {
      event.preventDefault();
      onNavigate(tab);
    }
  };

  const quickLinks = [
    {
      labelKey: 'footer.quickLinks.home',
      href: '#home',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      labelKey: 'footer.quickLinks.practice',
      href: '#practice',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="2" y="6" width="20" height="12" rx="2.5" strokeWidth={2} />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"
          />
        </svg>
      ),
    },
    {
      labelKey: 'footer.quickLinks.challenge',
      href: '#challenge',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      labelKey: 'footer.quickLinks.leaderboard',
      href: '#leaderboard',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 21h8m-4-4v4m-4.5-9.5L5 9V5h3m8 6.5L19 9V5h-3M8 5h8v5a4 4 0 01-8 0V5z"
          />
        </svg>
      ),
    },
  ];

  const supportLinks = [
    {
      labelKey: 'footer.supportLinks.guide',
      href: '#guide',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
    {
      labelKey: 'footer.supportLinks.faq',
      href: '#faq',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      labelKey: 'footer.supportLinks.privacy',
      href: '#privacy',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      labelKey: 'footer.supportLinks.terms',
      href: '#terms',
      icon: (
        <svg className="w-4 h-4 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
  ];

  const socialLinks = [
    {
      id: 'facebook',
      href: '#facebook',
      label: t('footer.socialAria.facebook'),
      iconClass: '-translate-x-[0.5px] -translate-y-[1px]',
      path: 'M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z',
    },
    {
      id: 'youtube',
      href: '#youtube',
      label: t('footer.socialAria.youtube'),
      iconClass: '',
      path: 'M21.6 7.2a2.7 2.7 0 00-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 00-1.9 1.9A28.4 28.4 0 002 12a28.4 28.4 0 00.4 4.8 2.7 2.7 0 001.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 001.9-1.9A28.4 28.4 0 0022 12a28.4 28.4 0 00-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z',
    },
    {
      id: 'telegram',
      href: '#telegram',
      label: t('footer.socialAria.telegram'),
      iconClass: '-translate-x-[0.5px] translate-y-[0.5px]',
      path: 'M9.8 15.4l-.4 5.2c.5 0 .8-.2 1.1-.5l2.6-2.5 5.4 4c1 .5 1.7.3 2-.9l3.6-16.8c.4-1.5-.5-2.1-1.5-1.7L2.1 10.2c-1.4.6-1.4 1.4-.2 1.8l5.4 1.7L19.8 5.8c.6-.4 1.1-.2.7.2L9.8 15.4z',
    },
  ];

  return (
    <footer
      className={`relative overflow-hidden bg-gradient-to-b from-[#120302] via-[#190504] to-[#0f0202] text-amber-50 border-t border-amber-500/25 ${fontClass}`}
    >
      {/* បន្ទាត់ពន្លឺពណ៌មាស និង Ambient Glow ខាងលើ */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-16 w-[32rem] h-28 bg-amber-500/10 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-amber-500/15">
          {/* ១. Brand & អត្ថបទសង្ខេប */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(event) => handleLinkClick(event, '#home')}
              className="inline-flex items-center gap-3.5 group rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              aria-label={t('footer.brandAriaLabel')}
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-400/50 bg-white shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all duration-300 group-hover:border-amber-300">
                <img
                  src={logo}
                  alt={t('footer.logoAlt')}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                  {t('footer.title')}
                </span>
                <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-amber-300/85 uppercase -mt-0.5">
                  {t('footer.subtitle')}
                </span>
              </div>
            </a>

            <p className="text-sm text-amber-100/70 leading-relaxed max-w-md">
              {t('footer.description')}
            </p>

            {/* ប៊ូតុងបណ្តាញសង្គម (Social Icons) - កែឱ្យស្អាត និងប្រណិត */}
            <div className="flex items-center gap-3.5 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  className="group relative w-10 h-10 rounded-xl flex items-center justify-center text-amber-300/90
                             bg-gradient-to-b from-amber-400/15 via-amber-500/[0.06] to-transparent
                             border border-amber-400/30
                             shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.35)]
                             backdrop-blur-sm transition-all duration-300 ease-out
                             hover:-translate-y-1 hover:text-amber-200 hover:border-amber-300/70
                             hover:bg-amber-400/20
                             hover:shadow-[0_0_18px_rgba(245,158,11,0.35),inset_0_1px_0_rgba(255,255,255,0.22)]
                             active:scale-95 active:translate-y-0"
                >
                  {/* ពន្លឺ Glow ស្រាលៗពេល Hover */}
                  <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-amber-500/0 via-amber-300/0 to-amber-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <svg
                    className={`relative w-[18px] h-[18px] shrink-0 transition-transform duration-300 group-hover:scale-110 ${social.iconClass}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* ២. តំណភ្ជាប់រហ័ស (Quick Links) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
              {t('footer.quickLinksTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.labelKey}>
                  <a
                    href={link.href}
                    onClick={(event) => handleLinkClick(event, link.href)}
                    className="group inline-flex items-center gap-2.5 text-amber-100/75 hover:text-amber-300 transition-colors"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {link.icon}
                    </span>
                    <span>{t(link.labelKey)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ៣. ជំនួយ និងគោលការណ៍ (Support & Legal) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
              {t('footer.supportTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {supportLinks.map((link) => (
                <li key={link.labelKey}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2.5 text-amber-100/75 hover:text-amber-300 transition-colors"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {link.icon}
                    </span>
                    <span>{t(link.labelKey)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ផ្នែករក្សាសិទ្ធិខាងក្រោមបំផុត (Bottom Copyright Bar) */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-amber-100/60">
          <p>
            © {currentYear}{' '}
            <span className="text-amber-300 font-semibold">{t('footer.copyrightBrand')}</span>.{' '}
            {t('footer.copyrightText')}
          </p>
          <p className="text-amber-300/80 font-medium">{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;