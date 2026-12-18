import React, { useEffect, useState } from "react";
import AdminLayout from "./components/layout/AdminLayout";
import DashboardPage from "./pages/Dashboard/pages/DashboardPage";
import LessonsPage from "./pages/Lessons/pages/LessonsPage";
import CategoryPage from "./pages/Category/pages/CategoryPage";
import ChallengesPage from "./pages/Challenges/pages/ChallengesPage";
import UsersPage from "./pages/Users/pages/UsersPage";
import ResultsPage from "./pages/Results/pages/ResultsPage";
import LeaderboardPage from "./pages/Leaderboard/pages/LeaderboardPage";
import ReportsPage from "./pages/Reports/pages/ReportsPage";
import SettingsPage from "./pages/Settings/pages/SettingsPage";
import ProfilePage from "./pages/Profile/ProfilePage";
import LoginPage from "./pages/Auth/LoginPage";
import useAuth from "./hooks/useAuth";
import { isAdminUser } from "./service/authApi";
import { LanguageProvider } from "./translate";

function getSystemTheme() {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "dark";
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loginOpen, setLoginOpen] = useState(false);
  const [themeMode, setThemeMode] = useState("auto"); // "auto" | "light" | "dark"
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const { user, authChecked, loginRequired, setAuthenticatedUser, logout } =
    useAuth();
  const isAdmin = isAdminUser(user);
  const permittedTabs = isAdmin
    ? [
        "dashboard",
        "lessons",
        "categories",
        "challenges",
        "users",
        "results",
        "leaderboard",
        "reports",
        "settings",
        "profile",
      ]
    : ["lessons", "categories", "challenges", "reports", "profile"];
  const visibleActiveTab =
    user && !permittedTabs.includes(activeTab)
      ? isAdmin
        ? "dashboard"
        : "lessons"
      : activeTab;

  useEffect(() => {
    if (user && activeTab !== visibleActiveTab) {
      setActiveTab(visibleActiveTab);
    }
  }, [activeTab, user, visibleActiveTab]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => setSystemTheme(e.matches ? "dark" : "light");

    setSystemTheme(mediaQuery.matches ? "dark" : "light");
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const effectiveTheme = themeMode === "auto" ? systemTheme : themeMode;

  function handleLogout() {
    logout();
    setActiveTab("dashboard");
    setLoginOpen(false);
  }

  const showLoginModal = authChecked && (loginOpen || loginRequired);

  return (
    <LanguageProvider>
      <>
        {authChecked && !loginRequired && (
          <AdminLayout
            activeTab={visibleActiveTab}
            setActiveTab={setActiveTab}
            user={user}
            theme={effectiveTheme}
            themeMode={themeMode}
            onToggleTheme={setThemeMode}
            onLogout={handleLogout}
            onOpenLogin={() => setLoginOpen(true)}
            onOpenProfile={() => setActiveTab("profile")}
            onOpenAccountSettings={
              isAdmin ? () => setActiveTab("settings") : undefined
            }
          >
            {visibleActiveTab === "dashboard" && isAdmin && (
              <DashboardPage onNavigate={setActiveTab} theme={effectiveTheme} />
            )}
            {visibleActiveTab === "lessons" && <LessonsPage />}
            {visibleActiveTab === "categories" && (
              <CategoryPage theme={effectiveTheme} />
            )}
            {visibleActiveTab === "challenges" && (
              <ChallengesPage theme={effectiveTheme} />
            )}
            {visibleActiveTab === "users" && isAdmin && <UsersPage />}
            {visibleActiveTab === "results" && isAdmin && (
              <ResultsPage theme={effectiveTheme} />
            )}
            {visibleActiveTab === "leaderboard" && isAdmin && (
              <LeaderboardPage theme={effectiveTheme} />
            )}
            {visibleActiveTab === "reports" && <ReportsPage />}
            {visibleActiveTab === "settings" && isAdmin && (
              <SettingsPage
                themeMode={themeMode}
                setThemeMode={setThemeMode}
              />
            )}
            {visibleActiveTab === "profile" && (
              <ProfilePage user={user} onUserUpdated={setAuthenticatedUser} />
            )}
          </AdminLayout>
        )}

        {showLoginModal && (
          <LoginPage
            key={user ? "logged-in" : "logged-out"}
            open={showLoginModal}
            canClose={!loginRequired}
            theme={effectiveTheme}
            onClose={() => {
              if (!loginRequired) setLoginOpen(false);
            }}
            onSuccess={(loggedInUser) => {
              setAuthenticatedUser(loggedInUser);
              setActiveTab(isAdminUser(loggedInUser) ? "dashboard" : "lessons");
              setLoginOpen(false);
            }}
          />
        )}
      </>
    </LanguageProvider>
  );
}