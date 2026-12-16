import React, { useState } from "react";
import {
  UserPlus,
  User,
  Mail,
  KeyRound,
  Loader2,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import { registerAdmin } from "../../../service/authApi";
import { useLanguage } from "../../../translate";

export default function RegisterForm({
  onSuccess,
  onSwitchToLogin,
  isLight = false,
  compact = false,
}) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError(t("ពាក្យសម្ងាត់ និងការបញ្ជាក់ពាក្យសម្ងាត់មិនដូចគ្នាទេ។"));
      return;
    }

    setLoading(true);
    try {
      const data = await registerAdmin(name, email, password);
      onSuccess?.(data?.user ?? data);
    } catch (err) {
      setError(err?.message || t("ការចុះឈ្មោះបរាជ័យ។"));
    } finally {
      setLoading(false);
    }
  }

  const inputClass = `h-11 w-full rounded-2xl border px-4 text-sm leading-none transition duration-150 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none ${
    isLight
      ? "border-stone-200 bg-stone-50/90 text-stone-900 placeholder:text-stone-400 placeholder:leading-none"
      : "border-stone-700/80 bg-stone-950/80 text-white placeholder:text-stone-500 placeholder:leading-none"
  }`;

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      {!compact && (
        <div className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border ${
              isLight
                ? "border-amber-300/80 bg-amber-100/80 text-amber-700"
                : "border-amber-400/25 bg-amber-500/15 text-amber-300"
            }`}
          >
            <UserPlus className="h-4 w-4" />
          </span>
          <div>
            <h2
              className={`text-lg font-extrabold tracking-tight ${
                isLight ? "text-stone-900" : "text-white"
              }`}
            >
              {t("បង្កើតគណនីថ្មី")}
            </h2>
            <p
              className={`text-xs ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {t("បំពេញព័ត៌មានខាងក្រោមដើម្បីចុះឈ្មោះគណនី")}
            </p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-3 text-xs font-medium ${
            isLight
              ? "border-rose-200 bg-rose-50 text-rose-800"
              : "border-rose-500/30 bg-rose-950/70 text-rose-200"
          }`}
        >
          <AlertCircle
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              isLight ? "text-rose-600" : "text-rose-400"
            }`}
          />
          <span className="leading-relaxed">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label
            className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${
              isLight ? "text-stone-700" : "text-stone-300"
            }`}
          >
            <User
              className={`h-3.5 w-3.5 ${
                isLight ? "text-amber-600" : "text-amber-400"
              }`}
            />
            <span>{t("ឈ្មោះអ្នកប្រើប្រាស់")}</span>
          </label>
          <input
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("ឈ្មោះអ្នកប្រើប្រាស់")}
            className={inputClass}
          />
        </div>

        <div>
          <label
            className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${
              isLight ? "text-stone-700" : "text-stone-300"
            }`}
          >
            <Mail
              className={`h-3.5 w-3.5 ${
                isLight ? "text-amber-600" : "text-amber-400"
              }`}
            />
            <span>{t("អ៊ីមែល")}</span>
          </label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label
            className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${
              isLight ? "text-stone-700" : "text-stone-300"
            }`}
          >
            <KeyRound
              className={`h-3.5 w-3.5 ${
                isLight ? "text-amber-600" : "text-amber-400"
              }`}
            />
            <span>{t("auth.password")}</span>
          </label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className={`absolute right-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition ${
                isLight
                  ? "text-stone-500 hover:bg-stone-200/70 hover:text-stone-800"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              }`}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold ${
              isLight ? "text-stone-700" : "text-stone-300"
            }`}
          >
            <KeyRound
              className={`h-3.5 w-3.5 ${
                isLight ? "text-amber-600" : "text-amber-400"
              }`}
            />
            <span>{t("បញ្ជាក់ពាក្យសម្ងាត់")}</span>
          </label>
          <div className="relative flex items-center">
            <input
              type={showConfirm ? "text" : "password"}
              required
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={showConfirm ? "Hide password" : "Show password"}
              className={`absolute right-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition ${
                isLight
                  ? "text-stone-500 hover:bg-stone-200/70 hover:text-stone-800"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              }`}
            >
              {showConfirm ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-1 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-500 px-4 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition duration-150 hover:bg-amber-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{t("common.working")}</span>
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4" />
              <span>{t("ចុះឈ្មោះ")}</span>
            </>
          )}
        </button>
      </form>

      {onSwitchToLogin && (
        <div
          className={`border-t pt-3.5 text-center text-xs ${
            isLight
              ? "border-stone-200/80 text-stone-500"
              : "border-stone-800/80 text-stone-400"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setError("");
              onSwitchToLogin();
            }}
            className={`cursor-pointer font-semibold transition hover:underline ${
              isLight ? "text-amber-700" : "text-amber-300"
            }`}
          >
            {t("មានគណនីរួចហើយ? ចូលគណនី")}
          </button>
        </div>
      )}
    </div>
  );
}