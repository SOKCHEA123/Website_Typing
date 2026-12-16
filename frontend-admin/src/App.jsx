import React, { useState } from "react";
import AdminLayout from "./components/layout/AdminLayout";
import DashboardPage from "./pages/Dashboard/pages/DashboardPage";
import LessonsPage from "./pages/Lessons/pages/LessonsPage";
import UsersPage from "./pages/Users/pages/UsersPage";
import ResultsPage from "./pages/Results/pages/ResultsPage";
import LeaderboardPage from "./pages/Leaderboard/pages/LeaderboardPage";
import ReportsPage from "./pages/Reports/pages/ReportsPage";
import SettingsPage from "./pages/Settings/pages/SettingsPage";
import LoginPage from "./pages/Auth/LoginPage";
import useAuth from "./hooks/useAuth";
import { LanguageProvider } from "./translate";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loginOpen, setLoginOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const { user, authChecked, loginRequired, setAuthenticatedUser, logout } =
    useAuth();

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
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            user={user}
            theme={theme}
            onToggleTheme={setTheme}
            onLogout={handleLogout}
            onOpenLogin={() => setLoginOpen(true)}
          >
            {activeTab === "dashboard" && (
              <DashboardPage onNavigate={setActiveTab} theme={theme} />
            )}
            {activeTab === "lessons" && <LessonsPage />}
            {activeTab === "users" && <UsersPage />}
            {activeTab === "results" && <ResultsPage />}
            {activeTab === "leaderboard" && <LeaderboardPage />}
            {activeTab === "reports" && <ReportsPage />}
            {activeTab === "settings" && <SettingsPage />}
          </AdminLayout>
        )}

        {showLoginModal && (
          <LoginPage
            key={user ? "logged-in" : "logged-out"}
            open={showLoginModal}
            canClose={!loginRequired}
            theme={theme}
            onClose={() => {
              if (!loginRequired) setLoginOpen(false);
            }}
            onSuccess={(loggedInUser) => {
              setAuthenticatedUser(loggedInUser);
              setActiveTab("dashboard");
              setLoginOpen(false);
            }}
          />
        )}
      </>
    </LanguageProvider>
  );
}