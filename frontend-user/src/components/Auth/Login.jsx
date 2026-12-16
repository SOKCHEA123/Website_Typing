import React, { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';

const GoogleLoginButton = ({ disabled, googleLoading, setError, setGoogleLoading, onGoogleLogin }) => {
  const triggerGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });

        if (!res.ok) {
          throw new Error('មិនអាចទាញយកព័ត៌មានគណនី Google បានទេ។');
        }

        const profile = await res.json();
        if (onGoogleLogin) {
          await onGoogleLogin({
            accessToken: tokenResponse.access_token,
            profile,
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'ចូលជាមួយ Google មិនបានសម្រេចទេ។');
      } finally {
        setGoogleLoading(false);
      }
    },
    onError: () => {
      setError('ចូលជាមួយ Google មិនបានសម្រេចទេ។');
      setGoogleLoading(false);
    },
    onNonOAuthError: () => {
      setGoogleLoading(false);
    },
  });

  const handleClick = () => {
    setError('');
    setGoogleLoading(true);
    triggerGoogleLogin();
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-primary-400/35 bg-black/45 px-6 py-2.5 text-sm font-bold text-primary-50 shadow-inner transition-all duration-200 hover:border-primary-400/70 hover:bg-primary-500/15 active:scale-95 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
    >
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#EA4335"
          d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.63 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.25 9.13 5 12 5z"
        />
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47c-.28 1.48-1.12 2.74-2.38 3.58l3.66 2.84c2.14-1.97 3.74-4.88 3.74-8.66z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09L2.18 7.07C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        />
        <path
          fill="#34A853"
          d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.66-2.84c-1.08.72-2.45 1.16-4.27 1.16-3.29 0-6.08-2.22-7.08-5.21l-3.66 2.84C3.99 20.53 7.7 23 12 23z"
        />
      </svg>
      <span>{googleLoading ? 'កំពុងភ្ជាប់ Google...' : 'ចូលជាមួយ Google'}</span>
    </button>
  );
};

const Login = ({
  onSubmitAuth,
  onGoogleLogin,
  onSwitchToRegister,
  googleClientId = process.env.REACT_APP_GOOGLE_CLIENT_ID || '',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const googleEnabled = typeof googleClientId === 'string' && Boolean(googleClientId.trim());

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

  const isBusy = loading || googleLoading;

  return (
    <section className="arena-page-background relative flex min-h-[75vh] flex-1 flex-col justify-center overflow-hidden px-6 py-12 text-primary-50 lg:px-8">
      {/* ពន្លឺពណ៌មាសស្រាលៗ */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-10 h-40 w-[28rem] -translate-x-1/2 rounded-full bg-primary-500/10 blur-3xl" />

      <div className="relative rounded-3xl border border-primary-500/25 bg-crimson-800/75 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center sm:mx-auto sm:w-full sm:max-w-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-primary-400/45 bg-primary-500/15 text-primary-400 shadow-[0_0_25px_rgba(245,158,11,0.25)]">
            <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="flex items-center gap-2 text-sm font-semibold leading-6 text-primary-100"
              >
                <svg className="h-4 w-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>អ៊ីម៉ែល</span>
              </label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-primary-300/60">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                    />
                  </svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  className="block w-full rounded-xl border border-primary-500/25 bg-black/45 py-2.5 pl-10 pr-3.5 text-primary-50 shadow-inner transition placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            {/* Password Field + Eye Toggle */}
            <div>
              <label
                htmlFor="password"
                className="flex items-center gap-2 text-sm font-semibold leading-6 text-primary-100"
              >
                <svg className="h-4 w-4 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <span>ពាក្យសម្ងាត់</span>
              </label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-primary-300/60">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                    />
                  </svg>
                </span>

                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-primary-500/25 bg-black/45 py-2.5 pl-10 pr-11 text-primary-50 shadow-inner transition placeholder:text-primary-100/35 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/30 sm:text-sm sm:leading-6"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'}
                  title={showPassword ? 'លាក់ពាក្យសម្ងាត់' : 'បង្ហាញពាក្យសម្ងាត់'}
                  className="absolute inset-y-0 right-2.5 my-auto flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-primary-300/75 transition hover:bg-primary-500/15 hover:text-primary-200 focus:outline-none"
                >
                  {showPassword ? (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                className="flex items-center gap-2 rounded-xl border border-red-400/35 bg-red-950/50 px-3.5 py-2.5 text-xs font-medium text-red-200"
                role="alert"
              >
                <svg className="h-4 w-4 shrink-0 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>{error}</span>
              </p>
            )}

            <div>
              <button
                type="submit"
                disabled={isBusy}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-300 via-primary-400 to-primary-500 px-6 py-3 text-sm font-extrabold leading-6 text-crimson-950 shadow-[0_0_24px_rgba(251,191,36,0.45)] transition-all duration-300 hover:from-primary-200 hover:to-primary-400 hover:shadow-[0_0_32px_rgba(251,191,36,0.75)] active:scale-95 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-300"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.4}
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                <span>{loading ? 'កំពុងចូល...' : 'ចូលគណនី'}</span>
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-primary-500/20" />
            <span className="text-xs font-medium text-primary-200/60">ឬ</span>
            <div className="h-px flex-1 bg-primary-500/20" />
          </div>

          {/* Google Sign-In Button */}
          {googleEnabled ? (
            <GoogleLoginButton
              disabled={isBusy}
              googleLoading={googleLoading}
              setError={setError}
              setGoogleLoading={setGoogleLoading}
              onGoogleLogin={onGoogleLogin}
            />
          ) : (
            <>
              <button
                type="button"
                disabled
                title="Set REACT_APP_GOOGLE_CLIENT_ID to enable Google sign-in."
                className="flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-full border border-primary-400/35 bg-black/45 px-6 py-2.5 text-sm font-bold text-primary-50 opacity-60 shadow-inner"
              >
                <span>ចូលជាមួយ Google</span>
              </button>
              <p className="mt-2 text-center text-xs text-primary-200/70" role="status">
                Google login មិនទាន់បានកំណត់ទេ។ សូមកំណត់ REACT_APP_GOOGLE_CLIENT_ID។
              </p>
            </>
          )}

          {onSwitchToRegister && (
            <p className="mt-6 text-center text-xs text-primary-100/65">
              មិនទាន់មានគណនី?{' '}
              <button
                type="button"
                onClick={onSwitchToRegister}
                className="cursor-pointer font-bold text-primary-300 underline underline-offset-4 hover:text-primary-200"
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