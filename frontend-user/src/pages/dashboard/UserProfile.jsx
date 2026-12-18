import React, { useEffect, useState } from 'react';
import { Activity, Award, Gauge, Target } from 'lucide-react';
import ProfileForm from '../../components/user/ProfileForm';
import { userService } from '../../services/userService';

const statCards = [
  { key: 'average_wpm', label: 'ល្បឿនមធ្យម (WPM)', icon: Gauge, suffix: '' },
  { key: 'highest_wpm', label: 'ល្បឿនខ្ពស់បំផុត', icon: Award, suffix: '' },
  { key: 'average_accuracy', label: 'ភាពត្រឹមត្រូវមធ្យម', icon: Target, suffix: '%' },
  { key: 'games_played', label: 'ចំនួនដងហ្វឹកហាត់', icon: Activity, suffix: '' },
];

export default function UserProfile({ user, onUserUpdated }) {
  const [stats, setStats] = useState(null);
  const [statsError, setStatsError] = useState('');

  useEffect(() => {
    let active = true;
    userService
      .getStats()
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((error) => {
        if (active) setStatsError(error instanceof Error ? error.message : 'មិនអាចទាញយកស្ថិតិបានទេ។');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-400">គណនីរបស់អ្នក</p>
          <h1 className="mt-1 text-2xl font-extrabold text-primary-50">ព័ត៌មាន Profile</h1>
        </div>
        <ProfileForm user={user} onSaved={onUserUpdated} />
      </section>

      <section className="border-t border-white/10 pt-7">
        <h2 className="mb-4 text-lg font-bold text-primary-100">ស្ថិតិហ្វឹកហាត់</h2>
        {statsError ? (
          <p role="alert" className="text-sm text-rose-300">{statsError}</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {statCards.map(({ key, label, icon: Icon, suffix }) => (
              <div key={key} className="rounded-xl border border-primary-500/15 bg-black/20 p-4">
                <Icon size={18} className="mb-3 text-primary-400" aria-hidden="true" />
                <p className="text-xl font-extrabold text-primary-100">
                  {stats ? `${stats[key] ?? 0}${suffix}` : '—'}
                </p>
                <p className="mt-1 text-xs text-primary-100/55">{label}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}