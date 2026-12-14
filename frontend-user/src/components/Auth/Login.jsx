import React, { useState } from 'react';

const Login = ({ onSubmitAuth, onSwitchToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (onSubmitAuth) {
        await onSubmitAuth({ email, password });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ចូលគណនីមិនបានសម្រេចទេ។');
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
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
          </div>

          <h2 className="mt-5 text-center text-2xl font-extrabold leading-9 tracking-tight text-primary-50">
            ចូលគណនី
          </h2>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-primary-300/80">
            KHMER TYPING ARENA
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold leading-6 text-primary-100">
                អ៊ីម៉ែល
              </label>
              <div className="mt-2">
                <input
                  id="email"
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
              <label htmlFor="password" className="block text-sm font-semibold leading-6 text-primary-100">
                ពាក្យសម្ងាត់
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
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

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center items-center gap-2 rounded-full bg-gradient-to-r from-primary-300 via-primary-400 to-primary-500 px-6 py-3 text-sm font-extrabold leading-6 text-crimson-950 shadow-[0_0_24px_rgba(251,191,36,0.45)] hover:from-primary-200 hover:to-primary-400 hover:shadow-[0_0_32px_rgba(251,191,36,0.75)] active:scale-95 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300 transition-all duration-300 cursor-pointer"
              >
                <span>{loading ? 'កំពុងចូល...' : 'ចូលគណនី'}</span>
              </button>
            </div>
          </form>

          {onSwitchToRegister && (
            <p className="mt-6 text-center text-xs text-primary-100/65">
              មិនទាន់មានគណនី?{' '}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="font-bold text-primary-300 hover:text-primary-200 underline underline-offset-4 cursor-pointer"
              >
                ចុះឈ្មោះថ្មី
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Login;