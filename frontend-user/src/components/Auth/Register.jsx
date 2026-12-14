import React, { useState } from 'react';

const Register = ({ onSubmitAuth, onSwitchToLogin }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('ពាក្យសម្ងាត់ និងការបញ្ជាក់ពាក្យសម្ងាត់មិនដូចគ្នាទេ។');
      return;
    }

    if (password.length < 6) {
      setError('ពាក្យសម្ងាត់ត្រូវតែមានយ៉ាងតិច ៦ តួអក្សរ។');
      return;
    }

    setLoading(true);
    try {
      if (onSubmitAuth) {
        await onSubmitAuth({ username, email, password });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ចុះឈ្មោះមិនបានសម្រេចទេ។');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="arena-page-background relative flex min-h-[75vh] flex-1 flex-col justify-center overflow-hidden px-6 py-12 lg:px-8 text-primary-50">
      {/* ពន្លឺពណ៌មាសស្រាលៗ */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 w-[28rem] h-40 bg-primary-500/10 blur-3xl rounded-full" />

      <div className="relative sm:mx-auto sm:w-full sm:max-w-md rounded-3xl border border-primary-500/25 bg-crimson-800/75 backdrop-blur-xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-400/45 bg-primary-500/15 text-primary-400 shadow-[0_0_25px_rgba(245,158,11,0.25)]">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
          </div>

          <h2 className="mt-5 text-center text-2xl font-extrabold leading-9 tracking-tight text-primary-50">
            ចុះឈ្មោះគណនីថ្មី
          </h2>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-300/80">
            KHMER TYPING ARENA
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="block text-sm font-semibold leading-6 text-primary-100">
                ឈ្មោះអ្នកប្រើប្រាស់
              </label>
              <div className="mt-1.5">
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="ឧទាហរណ៍៖ សុខា វាយលឿន"
                  className="block w-full rounded-xl border border-primary-500/25 bg-black/45 px-3.5 py-2.5 text-primary-50 shadow-inner placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:text-sm sm:leading-6 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-semibold leading-6 text-primary-100">
                អ៊ីម៉ែល
              </label>
              <div className="mt-1.5">
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="block w-full rounded-xl border border-primary-500/25 bg-black/45 px-3.5 py-2.5 text-primary-50 shadow-inner placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:text-sm sm:leading-6 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-sm font-semibold leading-6 text-primary-100">
                ពាក្យសម្ងាត់
              </label>
              <div className="mt-1.5">
                <input
                  id="reg-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="យ៉ាងតិច ៦ តួអក្សរ"
                  className="block w-full rounded-xl border border-primary-500/25 bg-black/45 px-3.5 py-2.5 text-primary-50 shadow-inner placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:text-sm sm:leading-6 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirm-password" className="block text-sm font-semibold leading-6 text-primary-100">
                បញ្ជាក់ពាក្យសម្ងាត់
              </label>
              <div className="mt-1.5">
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="វាយពាក្យសម្ងាត់ម្តងទៀត"
                  className="block w-full rounded-xl border border-primary-500/25 bg-black/45 px-3.5 py-2.5 text-primary-50 shadow-inner placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:text-sm sm:leading-6 transition"
                />
              </div>
            </div>

            {error && (
              <p
                className="rounded-xl border border-red-400/35 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-200"
                role="alert"
              >
                {error}
              </p>
            )}

            <div className="pt-1">
              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center items-center gap-2 rounded-full bg-gradient-to-r from-primary-300 via-primary-400 to-primary-500 px-6 py-3 text-sm font-extrabold leading-6 text-crimson-950 shadow-[0_0_24px_rgba(251,191,36,0.45)] hover:from-primary-200 hover:to-primary-400 hover:shadow-[0_0_32px_rgba(251,191,36,0.75)] active:scale-95 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 transition-all duration-300 cursor-pointer"
              >
                <span>{loading ? 'កំពុងចុះឈ្មោះ...' : 'ចុះឈ្មោះ'}</span>
              </button>
            </div>
          </form>

          {onSwitchToLogin && (
            <p className="mt-6 text-center text-xs text-primary-100/65">
              មានគណនីរួចហើយមែនទេ?{' '}
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="font-bold text-primary-300 hover:text-primary-200 underline underline-offset-4 cursor-pointer"
              >
                ចូលគណនី
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Register;