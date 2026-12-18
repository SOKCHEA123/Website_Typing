import React, { useEffect, useState } from 'react';
import { userService } from '../../services/userService';

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat('km-KH', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
};

export default function UserHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    userService
      .getHistory()
      .then((data) => {
        if (active) setHistory(Array.isArray(data) ? data : []);
      })
      .catch((requestError) => {
        if (active) setError(requestError instanceof Error ? requestError.message : 'មិនអាចទាញយកប្រវត្តិបានទេ។');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-400">សកម្មភាព</p>
      <h1 className="mt-1 text-2xl font-extrabold text-primary-50">ប្រវត្តិហ្វឹកហាត់</h1>
      <div className="mt-6 overflow-x-auto rounded-xl border border-primary-500/15">
        {loading ? (
          <p className="p-6 text-sm text-primary-100/60">កំពុងទាញយកប្រវត្តិ...</p>
        ) : error ? (
          <p role="alert" className="p-6 text-sm text-rose-300">{error}</p>
        ) : history.length === 0 ? (
          <p className="p-6 text-sm text-primary-100/60">មិនទាន់មានលទ្ធផលហ្វឹកហាត់ទេ។ ចាប់ផ្ដើមហ្វឹកហាត់ដើម្បីមើលប្រវត្តិនៅទីនេះ។</p>
        ) : (
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase text-primary-100/55">
              <tr>
                <th className="px-4 py-3 font-semibold">មេរៀន</th>
                <th className="px-4 py-3 font-semibold">របៀប</th>
                <th className="px-4 py-3 font-semibold">WPM</th>
                <th className="px-4 py-3 font-semibold">ត្រឹមត្រូវ</th>
                <th className="px-4 py-3 font-semibold">កាលបរិច្ឆេទ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {history.map((item) => (
                <tr key={item.id} className="text-primary-100/80">
                  <td className="px-4 py-3">{item.lesson_title || 'ការហ្វឹកហាត់'}</td>
                  <td className="px-4 py-3">{item.mode === 'challenge' ? 'ប្រកួតប្រជែង' : 'ហ្វឹកហាត់'}</td>
                  <td className="px-4 py-3 font-bold text-primary-300">{Math.round(item.wpm)}</td>
                  <td className="px-4 py-3">{Math.round(item.accuracy)}%</td>
                  <td className="px-4 py-3 text-xs">{formatDate(item.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}