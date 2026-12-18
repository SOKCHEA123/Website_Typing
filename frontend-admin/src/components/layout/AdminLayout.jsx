import React, { useCallback, useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useLanguage } from "../../translate";

/**
 * @param {Object} props
 * @param {string} [props.title]
 * @param {string} props.activeTab
 * @param {(id: string) => void} props.setActiveTab
 * @param {{username?: string, email?: string}|null} props.user
 * @param {"dark"|"light"} [props.theme]
 * @param {(nextTheme: "dark"|"light") => void} [props.onToggleTheme]
 * @param {() => void} props.onLogout
 * @param {() => void} props.onOpenLogin
 * @param {React.ReactNode} props.children
 */
export default function AdminLayout({
  title = "Dashboard",
  activeTab,
  setActiveTab,
  user,
  theme = "dark",
  onToggleTheme,
  onLogout,
  onOpenLogin,
  onOpenProfile,
  onOpenAccountSettings,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { t } = useLanguage();

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const openSidebar = useCallback(() => setSidebarOpen(true), []);

  const handleNavigate = useCallback(
    (id) => {
      setActiveTab(id);
      setSidebarOpen(false);
    },
    [setActiveTab]
  );

  const handleLogoutClick = useCallback(() => {
    setSidebarOpen(false);
    onLogout?.();
  }, [onLogout]);

  const handleOpenLoginClick = useCallback(() => {
    setSidebarOpen(false);
    onOpenLogin?.();
  }, [onOpenLogin]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  const isLight = theme === "light";

  return (
    <div
      data-theme={theme}
      className={`admin-shell relative flex h-screen overflow-hidden transition-colors ${
        isLight
          ? "bg-stone-100 text-stone-900"
          : "bg-stone-950 text-stone-100"
      }`}
    >
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 cursor-default bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
          aria-label={t("បិទម៉ឺនុយ")}
        />
      )}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
        activeTab={activeTab}
        onNavigate={handleNavigate}
        user={user}
        theme={theme}
        onLogout={handleLogoutClick}
        onOpenLogin={handleOpenLoginClick}
        onOpenProfile={onOpenProfile}
        onOpenAccountSettings={onOpenAccountSettings}
      />

      <div className="relative z-10 flex h-screen min-h-0 min-w-0 flex-1 flex-col">
        <Topbar
          title={title}
          onOpenMenu={openSidebar}
          sidebarOpen={sidebarOpen}
          user={user}
          theme={theme}
          onToggleTheme={onToggleTheme}
          onLogout={handleLogoutClick}
          onOpenLogin={handleOpenLoginClick}
          onOpenProfile={onOpenProfile}
          onOpenAccountSettings={onOpenAccountSettings}
        />

        <main className="mx-auto min-h-0 w-full max-w-[1600px] flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 lg:p-8">
          {children}
        </main>

   
      </div>
    </div>
  );
}