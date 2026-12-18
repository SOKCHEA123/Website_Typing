import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  Tags,
  Swords,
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
  { id: "dashboard",   labelKey: "nav.dashboard",   icon: LayoutDashboard, roles: ["admin"] },
  { id: "lessons",     labelKey: "nav.lessons",     icon: BookOpen, roles: ["admin", "moderator"] },
  { id: "categories",  labelKey: "nav.categories",  icon: Tags, roles: ["admin", "moderator"] },
  { id: "challenges",  labelKey: "nav.challenges",  icon: Swords, roles: ["admin", "moderator"] },
  { id: "results",     labelKey: "nav.results",     icon: History, roles: ["admin"] },
  { id: "leaderboard", labelKey: "nav.leaderboard", icon: Trophy, roles: ["admin"] },
  { id: "reports",     labelKey: "nav.reports",     icon: BarChart3, roles: ["admin", "moderator"] },
  { id: "users",       labelKey: "nav.users",       icon: Users, roles: ["admin"] },
  { id: "settings",    labelKey: "nav.settings",    icon: Settings, roles: ["admin"] },
];

const smooth = "transition-all duration-200 ease-out";

/* ============================================================
   BRAND — clean, crisp & attractive
   ============================================================ */
function SidebarBrand({ onClose, isLight, t }) {
  return (
    <div
      className={`relative flex h-[84px] items-center justify-between border-b px-4 ${
        isLight
          ? "border-stone-200/80 bg-gradient-to-r from-amber-50/50 via-white to-white"
          : "border-white/[0.07] bg-gradient-to-r from-[#1b1410] via-[#141010] to-[#120e0e]"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        {/* Logo frame */}
        <div
          className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border p-1 ${smooth} hover:scale-[1.03] ${
            isLight
              ? "border-amber-200/90 bg-white shadow-[0_4px_14px_rgba(245,158,11,0.12)]"
              : "border-amber-300/25 bg-gradient-to-br from-[#2a1d14] via-[#191310] to-[#14100e] shadow-[0_6px_20px_rgba(245,158,11,0.16)] ring-1 ring-amber-200/10"
          }`}
        >
          <img
            src={Logo}
            alt="Typing Cambodia Logo"
            className="h-full w-full rounded-xl object-cover"
          />
        </div>

        {/* Brand title & live pill */}
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className={`truncate text-[15px] font-extrabold tracking-tight ${
                isLight ? "text-stone-900" : "text-amber-100"
              }`}
            >
              Typing
            </span>
            <span
              className={`text-xs font-semibold ${
                isLight ? "text-amber-500" : "text-amber-400/80"
              }`}
            >
              |
            </span>
            <span
              className={`truncate text-[15px] font-extrabold tracking-tight ${
                isLight
                  ? "text-amber-700"
                  : "bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-400 bg-clip-text text-transparent"
              }`}
            >
              Cambodia
            </span>
          </div>

          <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-semibold leading-none">
            <span className="relative flex h-1.5 w-1.5">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${
                  isLight ? "bg-emerald-500" : "bg-emerald-400"
                }`}
              />
              <span
                className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                  isLight ? "bg-emerald-600" : "bg-emerald-400"
                }`}
              />
            </span>
            <span className={isLight ? "text-emerald-700" : "text-emerald-300"}>
              {t("nav.status_online")}
            </span>
          </div>
        </div>
      </div>

      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className={`cursor-pointer rounded-xl border p-2 ${smooth} focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 lg:hidden ${
          isLight
            ? "border-stone-200 bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-900"
            : "border-white/[0.08] bg-white/[0.04] text-stone-400 hover:bg-white/[0.08] hover:text-stone-100"
        }`}
        aria-label={t("nav.close_menu")}
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ============================================================
   NAV ITEM — clean, aligned, modern
   ============================================================ */
function NavItem({ item, active, onClick, isLight, t }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={`group relative flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-left ${smooth} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
        active
          ? isLight
            ? "border-amber-200/90 bg-amber-50/90 text-amber-950"
            : "border-amber-300/20 bg-amber-400/[0.12] text-amber-100"
          : isLight
            ? "border-transparent text-stone-600 hover:bg-stone-100/80 hover:text-stone-900"
            : "border-transparent text-stone-400 hover:bg-white/[0.04] hover:text-stone-100"
      }`}
    >
      <span
        aria-hidden
        className={`absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-r-full ${smooth} ${
          active ? "opacity-100" : "opacity-0"
        } ${isLight ? "bg-amber-500" : "bg-amber-400"}`}
      />

      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${smooth} ${
          active
            ? isLight
              ? "border-amber-200/80 bg-amber-100/90 text-amber-800"
              : "border-amber-300/20 bg-amber-400/15 text-amber-300"
            : isLight
              ? "border-stone-200/70 bg-stone-50 text-stone-500 group-hover:bg-white group-hover:text-stone-800"
              : "border-white/[0.05] bg-white/[0.03] text-stone-400 group-hover:bg-white/[0.06] group-hover:text-amber-200"
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>

      <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
        {t(item.labelKey)}
      </span>

      {active && (
        <span
          aria-hidden
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            isLight ? "bg-amber-500" : "bg-amber-300"
          }`}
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
  user,
  theme = "dark",
}) {
  const isLight = theme === "light";
  const { t } = useLanguage();
  const role = String(user?.role || "").trim().toLowerCase();

  return (
    <aside
      id="admin-sidebar"
      className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[88vw] flex-col border-r transition-transform duration-300 ease-out lg:sticky lg:top-0 lg:h-screen lg:max-w-none lg:shrink-0 ${
        isLight
          ? "border-stone-200 bg-white"
          : "border-white/[0.06] bg-[#100e0e]"
      } ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      <div className="min-h-0 flex-1 overflow-y-auto">
        <SidebarBrand onClose={onClose} isLight={isLight} t={t} />

        <nav aria-label={t("nav.menu_title")} className="space-y-1 px-3.5 py-5">
          <div className="flex items-center gap-2 px-3 pb-2.5">
            <span
              className={`text-[10.5px] font-bold uppercase tracking-widest ${
                isLight ? "text-stone-400" : "text-stone-500"
              }`}
            >
              {t("nav.menu_title")}
            </span>
            <span
              className={`h-px flex-1 ${
                isLight ? "bg-stone-200/80" : "bg-white/[0.06]"
              }`}
            />
          </div>

          {NAV_ITEMS.filter((item) => item.roles.includes(role)).map((item) => (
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