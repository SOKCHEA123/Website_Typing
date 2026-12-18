import React, { useState } from 'react';
import { Languages } from 'lucide-react';
import SecurityForm from '../../components/user/SecurityForm';
import { userService } from '../../services/userService';

export default function UserSettings({ user, onUserUpdated, lang, setLang }) {
  const [savingLanguage, setSavingLanguage] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const updateLanguage = async (nextLanguage) => {
    if (nextLanguage === lang || savingLanguage) return;
    setSavingLanguage(true);
    setMessage('');
    setError('');
    try {
      const updatedUser = await userService.updateProfile({ lang: nextLanguage });
      setLang(nextLanguage);
      onUserUpdated?.(updatedUser);
      setMessage('បានរក្សាទុកភាសាដែលអ្នកបានជ្រើស។');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'មិនអាចប្ដូរភាសាបានទេ។');
    } finally {
      setSavingLanguage(false);
    }
  };

  return (
    <div className="space-y-8">
      <section>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-400">គណនី</p>
        <h1 className="mt-1 text-2xl font-extrabold text-primary-50">ការកំណត់</h1>
        <div className="mt-5 rounded-xl border border-primary-500/15 bg-black/20 p-5">
          <div className="flex items-center gap-2 text-primary-100">
            <Languages size={18} className="text-primary-400" aria-hidden="true" />
            <h2 className="font-bold">ភាសាបង្ហាញ</h2>
          </div>
          <p className="mt-1 text-sm text-primary-100/55">ជ្រើសរើសភាសាសម្រាប់ការប្រើប្រាស់គេហទំព័រ។</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { value: 'KH', label: 'ខ្មែរ' },
              { value: 'EN', label: 'English' },
            ].map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => updateLanguage(value)}
                disabled={savingLanguage}
                aria-pressed={lang === value}
                className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60 ${
                  lang === value
                    ? 'border-primary-400 bg-primary-400 text-crimson-950'
                    : 'border-primary-500/25 text-primary-100 hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {message && <p role="status" className="mt-3 text-sm text-emerald-300">{message}</p>}
          {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
        </div>
      </section>

      <section className="border-t border-white/10 pt-7">
        <h2 className="text-lg font-bold text-primary-100">សុវត្ថិភាពគណនី</h2>
        <p className="mt-1 text-sm text-primary-100/55">
          {user?.email ? `គណនី៖ ${user.email}` : 'ធ្វើបច្ចុប្បន្នភាពពាក្យសម្ងាត់របស់អ្នក។'}
        </p>
        <div className="mt-5">
          <SecurityForm />
        </div>
      </section>
    </div>
  );
}