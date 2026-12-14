import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import HeroSection from './components/Home/HeroSection';
import ArenaShowcase from './components/Home/ArenaShowcase';
import Footer from './components/Layout/Footer';
import PracticePage from './pages/PracticePage';
import ChallengePage from './pages/ChallengePage';
import LeaderboardPage from './pages/LeaderboardPage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import { authService } from './services/authService';

function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [lang, setLang] = useState('KH');
  const [user, setUser] = useState(null);

  // ទាញយកទិន្នន័យ User ពី localStorage ពេល Refresh ទំព័រ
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

  const navigate = (tab) => {
    setActiveTab(tab);
  };

  // មុខងារចូលគណនី (Login)
  const handleLogin = async ({ email, password }) => {
    const data = await authService.login(email, password);
    const loggedInUser = (data && data.user) || { email };
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    navigate('Home');
  };

  // មុខងារចុះឈ្មោះ (Register)
  const handleRegister = async ({ username, email, password }) => {
    await authService.register(username, email, password);
    // ចូលគណនីស្វ័យប្រវត្តិក្រោយចុះឈ្មោះជោគជ័យ ឬប្តូរទៅផ្ទាំង Login
    navigate('Login');
  };

  // មុខងារចាកចេញ (Logout)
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

        {activeTab === 'Practice' && <PracticePage />}
        {activeTab === 'Challenge' && <ChallengePage />}
        {activeTab === 'Leaderboard' && <LeaderboardPage />}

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
    </div>
  );
}

export default App;