import React, { useState, useEffect } from 'react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Header from './components/Layout/Header';
import HeroSection from './components/Home/HeroSection';
import ArenaShowcase from './components/Home/ArenaShowcase';
import Footer from './components/Layout/Footer';
import Telegram from './components/Telegram/Telegram';

// ✅ ហៅ PracticePage ពី Practic/index.js
import PracticePage from './pages/Practic';

import ChallengePage from './pages/Challenge';
import LeaderboardPage from './pages/Leaderboard';
import UserDashboard from './pages/dashboard/UserDashboard';

import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import { authService } from './services/authService';

const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || '';

function AppContent() {
  const [activeTab, setActiveTab] = useState('Home');
  const [lang, setLang] = useState('KH');
  const [user, setUser] = useState(null);
  const [dashboardSection, setDashboardSection] = useState('profile');
  const [postLoginTab, setPostLoginTab] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        if (parsedUser.lang === 'KH' || parsedUser.lang === 'EN') {
          setLang(parsedUser.lang);
        }
      } catch {
        localStorage.removeItem('user');
      }
    }

    // ផ្ទៀងផ្ទាត់ session ជាមួយ backend បើមាន token ក្នុង localStorage
    if (authService.getMe) {
      authService
        .getMe()
        .then((freshUser) => {
          if (freshUser) {
            setUser(freshUser);
            if (freshUser.lang === 'KH' || freshUser.lang === 'EN') {
              setLang(freshUser.lang);
            }
          } else {
            localStorage.removeItem('user');
          }
        })
        .catch(() => {
          authService.logout();
          localStorage.removeItem('user');
          setUser(null);
        });
    }
  }, []);

  const navigate = (tab) => {
    if (
      (tab === 'Practice' || tab === 'Challenge' || tab === 'Leaderboard') &&
      !user
    ) {
      setPostLoginTab(tab);
      setActiveTab('Login');
      return;
    }

    if (tab !== 'Login' && postLoginTab) {
      setPostLoginTab(null);
    }

    setActiveTab(tab);
  };

  const navigateAfterLogin = () => {
    setActiveTab(postLoginTab || 'Home');
    setPostLoginTab(null);
  };

  const handleLogin = async ({ email, password }) => {
    const data = await authService.login(email, password);
    const loggedInUser = (data && data.user) || { email };
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    if (loggedInUser.lang === 'KH' || loggedInUser.lang === 'EN') {
      setLang(loggedInUser.lang);
    }
    navigateAfterLogin();
  };

  // ទទួល { accessToken, profile } ពី Login.jsx
  const handleGoogleLogin = async ({ accessToken, profile } = {}) => {
    const fallbackUser = profile
      ? {
          name: profile.name,
          email: profile.email,
          avatar: profile.picture,
          provider: 'google',
        }
      : { provider: 'google' };

    const data = authService.loginWithGoogle
      ? await authService.loginWithGoogle(accessToken, profile)
      : { user: fallbackUser };

    const loggedInUser = (data && data.user) || fallbackUser;
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    if (loggedInUser.lang === 'KH' || loggedInUser.lang === 'EN') {
      setLang(loggedInUser.lang);
    }
    navigateAfterLogin();
  };

  const handleRegister = async ({ username, email, password }) => {
    await authService.register(username, email, password);
    navigate('Login');
  };

  const handleLogout = () => {
    authService.logout();
    localStorage.removeItem('user');
    setUser(null);
    navigate('Home');
  };

  const openDashboard = (section) => {
    if (!user) {
      navigate('Login');
      return;
    }
    setDashboardSection(section);
    navigate('Dashboard');
  };

  const handleUserUpdated = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    if (updatedUser.lang === 'KH' || updatedUser.lang === 'EN') {
      setLang(updatedUser.lang);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-crimson-950 text-primary-50 font-khmer selection:bg-primary-400 selection:text-crimson-950">
      <Header
        activeTab={activeTab}
        setActiveTab={navigate}
        lang={lang}
        setLang={setLang}
        user={user}
        onLoginClick={() => navigate('Login')}
        onLogout={handleLogout}
        onProfileClick={() => openDashboard('profile')}
        onSettingsClick={() => openDashboard('settings')}
      />

      <main className="flex-1">
        {activeTab === 'Home' && (
          <>
            <HeroSection
              onStartChallenge={() => navigate('Challenge')}
              onStartPractice={() => navigate('Practice')}
            />
            <ArenaShowcase onNavigate={navigate} lang={lang} />
          </>
        )}

        {activeTab === 'Practice' && (
          <PracticePage lang={lang} onHome={() => navigate('Home')} />
        )}
        {activeTab === 'Challenge' && <ChallengePage lang={lang} />}
        {activeTab === 'Leaderboard' && <LeaderboardPage lang={lang} />}
        {activeTab === 'Dashboard' && user && (
          <UserDashboard
            user={user}
            onLogout={handleLogout}
            onUserUpdated={handleUserUpdated}
            initialSection={dashboardSection}
            lang={lang}
            setLang={setLang}
          />
        )}

        {activeTab === 'Login' && (
          <Login
            onSubmitAuth={handleLogin}
            onGoogleLogin={handleGoogleLogin}
            onSwitchToRegister={() => navigate('Register')}
          />
        )}

        {activeTab === 'Register' && (
          <Register
            onSubmitAuth={handleRegister}
            onSwitchToLogin={() => navigate('Login')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} lang={lang} />
      <Telegram />
    </div>
  );
}

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AppContent />
    </GoogleOAuthProvider>
  );
}

export default App;