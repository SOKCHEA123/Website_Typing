import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { userService } from '../../services/userService';

export default function ProfileForm({ user, onSaved }) {
  const [username, setUsername] = useState(user?.username || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setUsername(user?.username || '');
    setAvatar(user?.avatar || '');
  }, [user?.username, user?.avatar]);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setSaved(false);
    try {
      const updatedUser = await userService.updateProfile({
        username: username.trim(),
        avatar: avatar.trim() || null,
      });
      onSaved?.(updatedUser);
      setSaved(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'រក្សាទុកព័ត៌មានមិនបានទេ។');
    } finally {
      setBusy(false);
    }
  };

  const fieldClass =
    'mt-2 w-full rounded-xl border border-primary-500/25 bg-black/35 px-4 py-3 text-primary-50 placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20';

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <label htmlFor="profile-username" className="text-sm font-semibold text-primary-100">
          ឈ្មោះអ្នកប្រើប្រាស់
        </label>
        <input
          id="profile-username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          minLength={2}
          maxLength={80}
          autoComplete="username"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="profile-avatar" className="text-sm font-semibold text-primary-100">
          URL រូបភាព Profile
        </label>
        <input
          id="profile-avatar"
          type="url"
          value={avatar}
          onChange={(event) => setAvatar(event.target.value)}
          maxLength={500}
          placeholder="https://example.com/avatar.jpg"
          className={fieldClass}
        />
      </div>
      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
      {saved && <p role="status" className="text-sm text-emerald-300">បានរក្សាទុកព័ត៌មានរួចរាល់។</p>}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-xl bg-primary-400 px-5 py-3 font-bold text-crimson-950 transition hover:bg-primary-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save size={17} aria-hidden="true" />
        {busy ? 'កំពុងរក្សាទុក...' : 'រក្សាទុកការផ្លាស់ប្ដូរ'}
      </button>
    </form>
  );
}