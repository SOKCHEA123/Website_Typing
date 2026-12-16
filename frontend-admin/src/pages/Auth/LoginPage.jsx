import React, { useState } from "react";
import { ShieldCheck, LogIn, UserPlus } from "lucide-react";
import { useLanguage } from "../../translate";
import LoginForm from "./Login";
import RegisterForm from "./Register";

export default function LoginPage({
  initialMode = "login",
  onSuccess,
  theme = "dark",
}) {
  const { t } = useLanguage();
  const isLight = theme === "light";
  const [activeTab, setActiveTab] = useState(
    initialMode === "register" ? "register" : "login"
  );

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
              {activeTab === "login"
                ? t("auth.admin_login")
                : t("បង្កើតគណនីថ្មី")}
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

        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          className={`grid h-10 grid-cols-2 rounded-2xl border p-1 ${
            isLight
              ? "border-stone-200/80 bg-stone-100/90"
              : "border-stone-800 bg-stone-950/80"
          }`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "login"}
            onClick={() => setActiveTab("login")}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-bold leading-none transition ${
              activeTab === "login"
                ? isLight
                  ? "bg-white text-amber-800 shadow-xs"
                  : "bg-amber-500 text-stone-950 shadow-xs"
                : isLight
                  ? "text-stone-600 hover:text-stone-900"
                  : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <LogIn className="h-3.5 w-3.5 shrink-0" />
            <span>{t("auth.login")}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "register"}
            onClick={() => setActiveTab("register")}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-bold leading-none transition ${
              activeTab === "register"
                ? isLight
                  ? "bg-white text-amber-800 shadow-xs"
                  : "bg-amber-500 text-stone-950 shadow-xs"
                : isLight
                  ? "text-stone-600 hover:text-stone-900"
                  : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <UserPlus className="h-3.5 w-3.5 shrink-0" />
            <span>{t("ចុះឈ្មោះ")}</span>
          </button>
        </div>

        {/* Active Form */}
        {activeTab === "login" ? (
          <LoginForm
            compact
            isLight={isLight}
            onSuccess={onSuccess}
            onSwitchToRegister={() => setActiveTab("register")}
          />
        ) : (
          <RegisterForm
            compact
            isLight={isLight}
            onSuccess={onSuccess}
            onSwitchToLogin={() => setActiveTab("login")}
          />
        )}
      </div>
    </div>
  );
}