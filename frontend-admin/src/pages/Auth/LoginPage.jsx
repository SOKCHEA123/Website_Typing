import React from "react";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "../../translate";
import LoginForm from "./Login";

export default function LoginPage({
  onSuccess,
  theme = "dark",
}) {
  const { t } = useLanguage();
  const isLight = theme === "light";

  return (
    <div
      className={`flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-8 ${
        isLight ? "bg-stone-50/70 text-stone-900" : "bg-stone-950 text-stone-100"
      }`}
    >
      <div
        className={`w-full max-w-md space-y-5 rounded-3xl border p-6 shadow-xl ${
          isLight
            ? "border-stone-200/90 bg-white"
            : "border-stone-800 bg-stone-900/90 shadow-black/50"
        }`}
      >
        {/* Top Brand Header */}
        <div className="flex items-center gap-3.5">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
              isLight
                ? "border-amber-300/80 bg-amber-100/80 text-amber-700"
                : "border-amber-400/25 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-transparent text-amber-300 shadow-[0_8px_20px_rgba(245,158,11,0.12)]"
            }`}
          >
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h1
              className={`text-xl font-extrabold tracking-tight ${
                isLight ? "text-stone-900" : "text-white"
              }`}
            >
              {t("auth.admin_login")}
            </h1>
            <p
              className={`text-xs ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {t("Typing Cambodia — ប្រព័ន្ធគ្រប់គ្រង")}
            </p>
          </div>
        </div>

        <LoginForm compact isLight={isLight} onSuccess={onSuccess} />
      </div>
    </div>
  );
}