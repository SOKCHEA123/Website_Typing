import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  HelpCircle,
  KeyRound,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  UserRound,
} from "lucide-react";
import { useLanguage } from "../../translate";

const LANGUAGE_OPTIONS = {
  km: {
    code: "km",
    label: "ខ្មែរ",
    title: "ភាសាខ្មែរ",
    flagUrl: "https://flagcdn.com/w40/kh.png",
  },
  en: {
    code: "en",
    label: "English",
    title: "English",
    flagUrl: "https://flagcdn.com/w40/us.png",
  },
};

export default function Topbar({
  onOpenMenu,
  sidebarOpen,
  user,
  onLogout,
  onOpenLogin,
  onOpenProfile,
  onOpenAccountSettings,
  onNavigate,
  theme = "dark", // "dark" | "light"
  onToggleTheme,
  searchQuery = "",
  onSearchChange = () => {},
  searchPlaceholder = "ស្វែងរក...",
  unreadCount = 0,
  onOpenNotifications,
  onOpenHelp,
}) {
  const searchInputRef = useRef(null);
  const profileMenuRef = useRef(null);
  const langButtonRef = useRef(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const {
    language: rawLang,
    lang: altLang,
    setLanguage: rawSetLang,
    setLang: altSetLang,
    t,
  } = useLanguage();

  const activeLanguage = rawLang || altLang || "km";
  const applyLanguage = rawSetLang || altSetLang;
  const isLight = theme === "light";
  const accountName = user?.username || user?.email || "Profile";
  const currentLang = LANGUAGE_OPTIONS[activeLanguage] || LANGUAGE_OPTIONS.km;
  const nextLanguage = currentLang.code === "km" ? "en" : "km";

  function handleToggleLanguage() {
    if (!applyLanguage) return;
    applyLanguage(nextLanguage);
    langButtonRef.current?.blur();
  }

  function handleSelectProfile() {
    setProfileOpen(false);
    if (typeof onOpenProfile === "function") {
      onOpenProfile();
      return;
    }
    if (typeof onNavigate === "function") {
      onNavigate("profile");
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }

      if (e.key === "Escape") {
        setProfileOpen(false);
      }
    };

    const handlePointerDown = (e) => {
      if (!profileMenuRef.current?.contains(e.target)) {
        setProfileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <header
      className={`relative z-20 flex min-h-[76px] shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 backdrop-blur-2xl sm:px-6 lg:px-8 ${
        isLight
          ? "border-stone-200/80 bg-stone-50/90 text-stone-900"
          : "border-white/[0.07] bg-[#100e0e]/80 text-stone-50"
      }`}
    >
      {/* Mobile menu and global search */}
      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
        <button
          type="button"
          onClick={onOpenMenu}
          className={`shrink-0 rounded-xl border p-2.5 lg:hidden ${
            isLight
              ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
              : "border-white/[0.08] bg-white/[0.04] text-stone-300 hover:border-amber-200/20 hover:bg-white/[0.08] hover:text-amber-100"
          }`}
          aria-label={t("nav.open_menu")}
          aria-expanded={sidebarOpen}
          aria-controls="admin-sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div
          className={`hidden h-11 w-full max-w-sm items-center gap-2.5 rounded-2xl border px-2.5 focus-within:border-amber-300/35 sm:flex ${
            isLight
              ? "border-stone-200 bg-white focus-within:bg-white"
              : "border-white/[0.08] bg-white/[0.04] focus-within:bg-white/[0.06]"
          }`}
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-400/15 text-amber-300">
            <Search className="h-3.5 w-3.5" />
          </span>

          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t(searchPlaceholder)}
            aria-label={t(searchPlaceholder)}
            className={`min-w-0 flex-1 bg-transparent text-xs placeholder-stone-500 focus:outline-none sm:text-[13px] ${
              isLight ? "text-stone-900" : "text-stone-100"
            }`}
          />

          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label={t("common.clear_search")}
              className="rounded-lg p-1 text-stone-400 hover:bg-white/[0.08] hover:text-stone-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd
              className={`hidden shrink-0 rounded-lg border px-2 py-0.5 font-mono text-[10px] font-medium sm:inline-block ${
                isLight
                  ? "border-stone-200 bg-stone-100 text-stone-500"
                  : "border-white/[0.08] bg-[#171414] text-stone-400"
              }`}
            >
              Ctrl + K
            </kbd>
          )}
        </div>
      </div>

      {/* Actions and profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        {/* Static one-click language toggle without movement (km <-> en) */}
        <button
          ref={langButtonRef}
          type="button"
          onClick={handleToggleLanguage}
          aria-label={t("common.select_language")}
          title={`${currentLang.title} → ${LANGUAGE_OPTIONS[nextLanguage].title}`}
          className={`inline-flex h-11 min-w-[96px] cursor-pointer items-center justify-center gap-2 rounded-2xl border px-3.5 text-xs font-semibold leading-none outline-none ${
            isLight
              ? "border-stone-200/90 bg-white text-stone-800 hover:bg-stone-50"
              : "border-white/[0.09] bg-[#2a3341]/90 text-stone-100 hover:bg-[#323d4e]"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="flex h-5 w-6 shrink-0 items-center justify-center overflow-hidden rounded-[4px] ring-1 ring-black/15">
              <img
                src={currentLang.flagUrl}
                alt={currentLang.label}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="whitespace-nowrap leading-none">
              {currentLang.label}
            </span>
          </span>
        </button>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={() => onToggleTheme?.(isLight ? "dark" : "light")}
          aria-label={t(isLight ? "common.dark_mode" : "common.light_mode")}
          aria-pressed={isLight}
          title={t(isLight ? "common.dark_mode" : "common.light_mode")}
          className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border outline-none ${
            isLight
              ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-100"
              : "border-white/[0.08] bg-white/[0.04] text-amber-200/90 hover:border-amber-200/20 hover:bg-white/[0.08]"
          }`}
        >
          {isLight ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4 text-amber-300" />
          )}
        </button>

        {/* Help button */}
        <button
          type="button"
          onClick={onOpenHelp}
          aria-label={t("common.help")}
          title={t("common.help")}
          className={`hidden h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border outline-none md:flex ${
            isLight
              ? "border-stone-200 bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              : "border-white/[0.08] bg-white/[0.04] text-stone-300 hover:border-amber-200/20 hover:bg-white/[0.08] hover:text-amber-100"
          }`}
        >
          <HelpCircle className="h-4 w-4" />
        </button>

        {/* Notifications button */}
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={t("common.notifications")}
          title={t("common.notifications")}
          className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border outline-none ${
            isLight
              ? "border-stone-200 bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              : "border-white/[0.08] bg-white/[0.04] text-stone-300 hover:border-amber-200/20 hover:bg-white/[0.08] hover:text-amber-100"
          }`}
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>

        {/* Profile dropdown */}
        <div className="relative" ref={profileMenuRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            aria-label={`${t("common.profile")}: ${accountName}`}
            title={accountName}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border p-1 outline-none ${
              isLight
                ? "border-stone-200 bg-white hover:bg-stone-100"
                : "border-white/[0.08] bg-white/[0.04] hover:border-amber-200/20 hover:bg-white/[0.08]"
            }`}
          >
            <span
              className={`flex h-full w-full items-center justify-center rounded-xl ${
                isLight
                  ? "bg-amber-100/90 text-amber-800"
                  : "bg-gradient-to-br from-amber-300/30 to-rose-400/25 text-amber-200"
              }`}
            >
              <UserRound className="h-4 w-4 stroke-[2.2]" />
            </span>
          </button>

          {profileOpen && (
            <div
              role="menu"
              className={`absolute right-0 top-[calc(100%+0.65rem)] z-50 w-72 overflow-hidden rounded-2xl border p-1.5 shadow-2xl ${
                isLight
                  ? "border-stone-200 bg-white text-stone-800"
                  : "border-white/[0.1] bg-[#171414] text-stone-100"
              }`}
            >
              <div className="flex items-start gap-3 px-3 py-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isLight
                      ? "bg-amber-100/90 text-amber-800"
                      : "bg-gradient-to-br from-amber-300/25 to-rose-400/20 text-amber-200"
                  }`}
                >
                  <UserRound className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-bold">
                      {user ? accountName : t("common.guest")}
                    </p>
                    {user && (
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          isLight
                            ? "border-amber-300/80 bg-amber-100/80 text-amber-900"
                            : "border-amber-400/30 bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {user?.role || t("common.admin")}
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-0.5 truncate text-xs ${
                      isLight ? "text-stone-500" : "text-stone-400"
                    }`}
                  >
                    {user?.email ||
                      (user ? t("common.admin") : t("auth.signin_prompt"))}
                  </p>
                </div>
              </div>

              <div
                className={`my-1 border-t ${
                  isLight ? "border-stone-100" : "border-white/[0.07]"
                }`}
              />

              <button
                type="button"
                role="menuitem"
                onClick={handleSelectProfile}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold ${
                  isLight
                    ? "text-stone-700 hover:bg-amber-50 hover:text-amber-900"
                    : "text-stone-200 hover:bg-white/[0.07] hover:text-amber-200"
                }`}
              >
                <UserRound
                  className={`h-4 w-4 ${
                    isLight ? "text-amber-700" : "text-amber-300"
                  }`}
                />
                <span>{t("common.profile")}</span>
              </button>

              {user && typeof onOpenAccountSettings === "function" && (
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenAccountSettings();
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold ${
                    isLight
                      ? "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
                      : "text-stone-200 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <KeyRound className="h-4 w-4 text-amber-500" />
                  <span>{t("nav.settings")}</span>
                </button>
              )}

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  if (user) onLogout?.();
                  else onOpenLogin?.();
                }}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold ${
                  isLight
                    ? "text-stone-600 hover:bg-rose-50 hover:text-rose-700"
                    : "text-stone-300 hover:bg-rose-400/10 hover:text-rose-200"
                }`}
              >
                <LogOut className="h-4 w-4" />
                <span>{user ? t("auth.logout") : t("auth.login")}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}