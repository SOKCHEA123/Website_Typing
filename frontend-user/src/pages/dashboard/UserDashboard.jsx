// src/pages/dashboard/UserDashboard.jsx
import React, { useEffect, useState } from 'react';
import UserSidebar from '../../components/user/UserSidebar';
import UserProfile from './UserProfile';
import UserSettings from './UserSettings';
import UserHistory from './UserHistory';

const UserDashboard = ({ user, onLogout, onUserUpdated, initialSection = 'profile', lang, setLang }) => {
  const [section, setSection] = useState(initialSection);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  return (
    <div className="arena-page-background min-h-[70vh] px-4 py-8 text-primary-50 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary-400">Typing | Cambodia</p>
          <h1 className="mt-1 text-3xl font-extrabold text-primary-50">គណនីអ្នកប្រើប្រាស់</h1>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <aside className="md:col-span-1">
            <UserSidebar
              user={user}
              active={section}
              setActive={setSection}
              onLogout={onLogout}
            />
          </aside>
          <main className="min-w-0 rounded-2xl border border-primary-500/20 bg-crimson-950/70 p-5 shadow-[0_16px_45px_rgba(0,0,0,0.3)] sm:p-7 md:col-span-3">
            {section === 'profile' && <UserProfile user={user} onUserUpdated={onUserUpdated} />}
            {section === 'history' && <UserHistory />}
            {section === 'settings' && (
              <UserSettings
                user={user}
                onUserUpdated={onUserUpdated}
                lang={lang}
                setLang={setLang}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;