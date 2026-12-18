import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { userService } from '../../services/userService';

export default function SecurityForm() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSaved(false);
    if (newPassword !== confirmPassword) {
      setError('ពាក្យសម្ងាត់ថ្មី និងការបញ្ជាក់មិនដូចគ្នាទេ។');
      return;
    }
    setBusy(true);
    try {
      await userService.changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSaved(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'ប្ដូរពាក្យសម្ងាត់មិនបានទេ។');
    } finally {
      setBusy(false);
    }
  };

  const fieldClass =
    'mt-2 w-full rounded-xl border border-primary-500/25 bg-black/35 px-4 py-3 text-primary-50 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/20';

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <label htmlFor="current-password" className="text-sm font-semibold text-primary-100">
          ពាក្យសម្ងាត់បច្ចុប្បន្ន
        </label>
        <input
          id="current-password"
          type="password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="new-password" className="text-sm font-semibold text-primary-100">
          ពាក្យសម្ងាត់ថ្មី
        </label>
        <input
          id="new-password"
          type="password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(event) => setNewPassword(event.target.value)}
          minLength={8}
          maxLength={128}
          required
          className={fieldClass}
        />
        <p className="mt-1 text-xs text-primary-100/50">យ៉ាងតិច ៨ តួអក្សរ</p>
      </div>
      <div>
        <label htmlFor="confirm-password" className="text-sm font-semibold text-primary-100">
          បញ្ជាក់ពាក្យសម្ងាត់ថ្មី
        </label>
        <input
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          minLength={8}
          maxLength={128}
          required
          className={fieldClass}
        />
      </div>
      {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
      {saved && <p role="status" className="text-sm text-emerald-300">បានប្ដូរពាក្យសម្ងាត់រួចរាល់។</p>}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center gap-2 rounded-xl border border-primary-400/40 bg-primary-500/10 px-5 py-3 font-bold text-primary-200 transition hover:bg-primary-500/20 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <KeyRound size={17} aria-hidden="true" />
        {busy ? 'កំពុងធ្វើបច្ចុប្បន្នភាព...' : 'ប្ដូរពាក្យសម្ងាត់'}
      </button>
    </form>
  );
}