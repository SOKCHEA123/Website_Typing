import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import HeroSection from './components/Home/HeroSection';
import ArenaShowcase from './components/Home/ArenaShowcase';
import Footer from './components/Layout/Footer';
import Telegram from './components/Telegram/Telegram';

// ✅ ហៅ PracticePage ពី Practic/index.js
import PracticePage from './pages/Practic';

import ChallengePage from './pages/Challenge';
import LeaderboardPage from './pages/Leaderboard';

import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import { authService } from './services/authService';

function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [lang, setLang] = useState('KH');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const navigate = (tab) => setActiveTab(tab);

  const handleLogin = async ({ email, password }) => {
    const data = await authService.login(email, password);
    const loggedInUser = (data && data.user) || { email };
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    navigate('Home');
  };

  const handleRegister = async ({ username, email, password }) => {
    await authService.register(username, email, password);
    navigate('Login');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('Home');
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
      />

      <main className="flex-1">
        {activeTab === 'Home' && (
          <>
            <HeroSection
              onStartChallenge={() => navigate('Challenge')}
              onStartPractice={() => navigate('Practice')}
            />
            <ArenaShowcase onNavigate={navigate} />
          </>
        )}

        {activeTab === 'Practice' && (
          <PracticePage lang={lang} onHome={() => navigate('Home')} />
        )}
        {activeTab === 'Challenge' && <ChallengePage lang={lang} />}
        {activeTab === 'Leaderboard' && <LeaderboardPage lang={lang} />}

        {activeTab === 'Login' && (
          <Login
            onSubmitAuth={handleLogin}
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

      <Footer onNavigate={navigate} />
      <Telegram />
    </div>
  );
}

export default App;