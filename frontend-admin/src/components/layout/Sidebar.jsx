import React, { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  History,
  Trophy,
  Users,
  BarChart3,
  Settings,
  X,
} from "lucide-react";
import Logo from "../../assets/Logo.png";
import { useLanguage } from "../../translate";

export const NAV_ITEMS = [
  { id: "dashboard",   label: "ផ្ទាំងគ្រប់គ្រង",        icon: LayoutDashboard },
  { id: "lessons",     label: "គ្រប់គ្រងមេរៀន",         icon: BookOpen },
  { id: "users",       label: "គ្រប់គ្រងអ្នកប្រើប្រាស់",   icon: Users },
  { id: "results",     label: "ប្រវត្តិលទ្ធផល",           icon: History },
  { id: "leaderboard", label: "តារាងចំណាត់ថ្នាក់",      icon: Trophy },
  { id: "reports",     label: "ស្ថិតិ និងរបាយការណ៍",     icon: BarChart3 },
  { id: "settings",    label: "ការកំណត់ប្រព័ន្ធ",        icon: Settings },
];

/* ============================================================
   SHARED STYLES — smooth easing តែមួយកន្លែង
   ============================================================ */
const smooth = "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";
const smoothSlow = "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

/* ============================================================
   BRAND
   ============================================================ */
function SidebarBrand({ onClose, isLight, t }) {
  return (
    <div
      className={`flex h-[84px] items-center justify-between border-b px-5 ${
        isLight
          ? "border-stone-200/70 bg-white/80 backdrop-blur-xl"
          : "border-white/[0.06] bg-[#141010]/80 backdrop-blur-xl"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        {/* Logo */}
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border p-1.5 ${smooth} hover:scale-[1.04] ${
            isLight
              ? "border-stone-200 bg-stone-50 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              : "border-amber-300/20 bg-gradient-to-br from-[#241717] via-[#171212] to-[#2a1910] shadow-[0_8px_24px_rgba(245,158,11,0.14)] ring-1 ring-white/[0.08]"
          }`}
        >
          <img
            src={Logo}
            alt="Typing Cambodia Logo"
            className={`h-full w-full object-contain ${smoothSlow} hover:rotate-[8deg] ${
              isLight ? "" : "drop-shadow-[0_2px_6px_rgba(251,191,36,0.22)]"
            }`}
          />
        </div>

        {/* Text */}
        <div className="min-w-0">
          <div
            className={`truncate text-[15px] font-extrabold tracking-wide ${
              isLight
                ? "text-stone-900"
                : "bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 bg-clip-text text-transparent"
            }`}
          >
            Typing | Cambodia
          </div>

          <div
            className={`mt-1 flex items-center gap-1.5 text-[11px] font-medium ${
              isLight ? "text-emerald-600" : "text-emerald-400/90"
            }`}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span
                className={`absolute inline-flex h-full w-full rounded-full opacity-60 ${
                  isLight ? "bg-emerald-500" : "bg-emerald-400"
                } animate-[softPing_2.4s_ease-in-out_infinite]`}
              />
              <span
                className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                  isLight
                    ? "bg-emerald-500"
                    : "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]"
                }`}
              />
            </span>
            <span>{t("កំពុងដំណើរការ")}</span>
          </div>
        </div>
      </div>

      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className={`rounded-xl border p-2 ${smooth} hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 lg:hidden ${
          isLight
            ? "border-stone-200 bg-stone-50 text-stone-500 hover:border-stone-300 hover:bg-stone-100 hover:text-stone-900"
            : "border-white/[0.06] bg-white/[0.03] text-stone-400 hover:border-amber-300/25 hover:bg-amber-400/10 hover:text-amber-100"
        }`}
        aria-label={t("បិទម៉ឺនុយ")}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ============================================================
   NAV ITEM — smooth, clean, minimal
   ============================================================ */
function NavItem({ item, active, onClick, isLight, t }) {
  const Icon = item.icon;
  const [ripple, setRipple] = useState(null);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      key: Date.now(),
    });
    setTimeout(() => setRipple(null), 700);
    onClick?.();
  };

  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={handleClick}
      className={`group relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3 text-left ${smooth} active:scale-[0.985] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
        active
          ? isLight
            ? "border-amber-200 bg-gradient-to-r from-amber-50/90 via-amber-50/50 to-white text-amber-900 shadow-[0_2px_10px_rgba(245,158,11,0.10)]"
            : "border-amber-300/25 bg-gradient-to-r from-amber-400/[0.14] via-amber-400/[0.04] to-transparent text-amber-100 shadow-[0_4px_20px_rgba(245,158,11,0.10),inset_0_1px_0_rgba(255,255,255,0.06)]"
          : isLight
            ? "border-transparent text-stone-600 hover:border-stone-200/60 hover:bg-stone-50/80 hover:text-stone-900"
            : "border-transparent text-stone-400 hover:border-white/[0.05] hover:bg-white/[0.04] hover:text-stone-100"
      }`}
    >
      {/* Active left bar — smooth scaleY entry */}
      <span
        aria-hidden
        className={`absolute left-0 top-1/2 h-[60%] w-[3px] -translate-y-1/2 rounded-r-full ${smooth} ${
          active ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
        } ${
          isLight
            ? "bg-amber-500"
            : "bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 shadow-[0_0_12px_rgba(251,191,36,0.75)]"
        }`}
      />

      {/* Icon */}
      <span
        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${smooth} ${
          active
            ? isLight
              ? "bg-amber-500/12 text-amber-700"
              : "bg-amber-400/15 text-amber-300 ring-1 ring-amber-300/25 shadow-[0_0_14px_rgba(251,191,36,0.20)]"
            : isLight
              ? "bg-stone-100/80 text-stone-500 group-hover:bg-stone-200/70 group-hover:text-stone-700"
              : "bg-white/[0.03] text-stone-500 group-hover:bg-white/[0.06] group-hover:text-amber-200/90"
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>

      {/* Label */}
      <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
        {t(item.label)}
      </span>

      {/* Active dot — smooth scale */}
      <span
        aria-hidden
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${smooth} ${
          active ? "opacity-100 scale-100" : "opacity-0 scale-0"
        } ${
          isLight
            ? "bg-amber-500"
            : "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.75)]"
        }`}
      />

      {/* Soft hover highlight — subtle gradient overlay */}
      {!active && (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-xl opacity-0 ${smooth} group-hover:opacity-100 ${
            isLight
              ? "bg-gradient-to-r from-transparent via-stone-100/40 to-transparent"
              : "bg-gradient-to-r from-transparent via-white/[0.04] to-transparent"
          }`}
        />
      )}

      {/* Ripple — smooth ease-out */}
      {ripple && (
        <span
          key={ripple.key}
          aria-hidden
          className="pointer-events-none absolute h-3 w-3 rounded-full animate-[navRipple_700ms_cubic-bezier(0.22,1,0.36,1)_forwards]"
          style={{
            left: ripple.x - 6,
            top: ripple.y - 6,
            background: isLight
              ? "radial-gradient(circle, rgba(245,158,11,0.28) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(251,191,36,0.40) 0%, transparent 70%)",
          }}
        />
      )}
    </button>
  );
}

/* ============================================================
   SIDEBAR
   ============================================================ */
export default function Sidebar({
  isOpen,
  onClose,
  activeTab,
  onNavigate,
  theme = "dark",
}) {
  const isLight = theme === "light";
  const { t } = useLanguage();

  return (
    <aside
      id="admin-sidebar"
      className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[88vw] flex-col border-r transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:h-screen lg:max-w-none lg:shrink-0 ${
        isLight
          ? "border-stone-200 bg-white shadow-[0_0_40px_rgba(0,0,0,0.04)]"
          : "border-white/[0.06] bg-gradient-to-b from-[#141010]/95 via-[#100e0e]/95 to-[#0c0a0a]/98 shadow-[0_0_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
      } ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      {/* Keyframes — smooth & subtle */}
      <style>{`
        @keyframes navRipple {
          0%   { transform: scale(1);  opacity: 0.85; }
          100% { transform: scale(26); opacity: 0;    }
        }
        @keyframes softPing {
          0%, 100% { transform: scale(1);   opacity: 0.55; }
          50%      { transform: scale(1.9); opacity: 0;    }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="min-h-0 flex-1 overflow-y-auto scrollbar-thin">
        <SidebarBrand onClose={onClose} isLight={isLight} t={t} />

        <nav aria-label={t("ម៉ឺនុយគ្រប់គ្រង")} className="space-y-1 px-3.5 py-5">
          {/* Section label */}
          <div className="flex items-center gap-2 px-3 pb-2.5">
            <span
              className={`text-[10.5px] font-bold uppercase tracking-widest ${
                isLight ? "text-stone-400" : "text-stone-500"
              }`}
            >
              {t("ម៉ឺនុយគ្រប់គ្រង")}
            </span>
            <span
              className={`h-px flex-1 ${
                isLight ? "bg-stone-200/80" : "bg-white/[0.06]"
              }`}
            />
          </div>

          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              active={activeTab === item.id}
              onClick={() => onNavigate(item.id)}
              isLight={isLight}
              t={t}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
}