import React from 'react';
import { Clock3, LogOut, Settings, UserRound } from 'lucide-react';

const items = [
  { id: 'profile', label: 'ព័ត៌មានរបស់ខ្ញុំ', icon: UserRound },
  { id: 'history', label: 'ប្រវត្តិហ្វឹកហាត់', icon: Clock3 },
  { id: 'settings', label: 'ការកំណត់', icon: Settings },
];

export default function UserSidebar({ user, active, setActive, onLogout }) {
  const displayName = user?.username || user?.name || user?.email || 'អ្នកប្រើប្រាស់';
  const avatar = user?.avatar || user?.picture;

  return (
    <div className="overflow-hidden rounded-2xl border border-primary-500/20 bg-crimson-950/70">
      <div className="flex items-center gap-3 border-b border-white/10 p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-primary-400/50 bg-primary-500/10 font-bold text-primary-300">
          {avatar ? (
            <img src={avatar} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            displayName.charAt(0).toUpperCase()
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate font-bold text-primary-100">{displayName}</p>
          <p className="truncate text-xs text-primary-100/55">{user?.email}</p>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto p-3 md:flex-col" aria-label="ម៉ឺនុយគណនី">
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-current={active === id ? 'page' : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition md:w-full ${
              active === id
                ? 'bg-primary-400 text-crimson-950'
                : 'text-primary-100/75 hover:bg-white/5 hover:text-primary-100'
            }`}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={onLogout}
          className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-rose-300 transition hover:bg-rose-500/10 md:w-full"
        >
          <LogOut size={18} aria-hidden="true" />
          <span>ចាកចេញ</span>
        </button>
      </nav>
    </div>
  );
}