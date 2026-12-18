// Settings/components/cards/GeneralSettingsCard.jsx
import React from "react";
import { Globe, ChevronDown } from "lucide-react";

export default function GeneralSettingsCard({
  settings = {},
  onChange,
  onLanguageChange,
}) {
  const selectStyle = {
    backgroundColor: "#fafaf9",
    borderColor: "#d6d3d1",
    color: "#111827",
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderColor: "#e7e5e4",
        color: "#111827",
      }}
      className="space-y-4 rounded-2xl border p-5 shadow-sm transition-colors sm:p-6"
    >
      <div
        style={{ borderColor: "#f5f5f4" }}
        className="flex items-center gap-3 border-b pb-3.5"
      >
        <div
          style={{
            backgroundColor: "#fef3c7",
            color: "#b45309",
          }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        >
          <Globe className="h-5 w-5" />
        </div>
        <h3
          style={{ color: "#111827" }}
          className="text-base font-bold tracking-tight sm:text-[17px]"
        >
          ១. ការកំណត់ទូទៅ & បង្ហាញ (General & Appearance)
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1.5 text-sm">
          <span
            style={{ color: "#374151" }}
            className="block text-[13px] font-semibold"
          >
            ភាសាប្រព័ន្ធ (Language)
          </span>
          <div className="relative">
            <select
              value={settings.language ?? "km"}
              onChange={(e) => {
                onChange?.("language", e.target.value);
                onLanguageChange?.(e.target.value);
              }}
              style={selectStyle}
              className="w-full cursor-pointer appearance-none rounded-xl border py-2.5 pr-9 pl-3.5 text-sm font-medium transition-colors hover:border-primary-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
            >
              <option
                value="km"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                ភាសាខ្មែរ (Khmer)
              </option>
              <option
                value="en"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                English
              </option>
            </select>
            <ChevronDown
              style={{ color: "#6b7280" }}
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2"
            />
          </div>
        </label>

        <label className="space-y-1.5 text-sm">
          <span
            style={{ color: "#374151" }}
            className="block text-[13px] font-semibold"
          >
            រូបរាង (Theme)
          </span>
          <div className="relative">
            <select
              value={settings.theme ?? "auto"}
              onChange={(e) => onChange?.("theme", e.target.value)}
              style={selectStyle}
              className="w-full cursor-pointer appearance-none rounded-xl border py-2.5 pr-9 pl-3.5 text-sm font-medium transition-colors hover:border-primary-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
            >
              <option
                value="auto"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                តាមប្រព័ន្ធ (Auto)
              </option>
              <option
                value="light"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                របៀបភ្លឺ (Light)
              </option>
              <option
                value="dark"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                របៀបងងឹត (Dark)
              </option>
            </select>
            <ChevronDown
              style={{ color: "#6b7280" }}
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2"
            />
          </div>
        </label>

        <label className="space-y-1.5 text-sm">
          <span
            style={{ color: "#374151" }}
            className="block text-[13px] font-semibold"
          >
            ទម្រង់ពេលវេលា (Time Format)
          </span>
          <div className="relative">
            <select
              value={settings.timeFormat ?? "12h"}
              onChange={(e) => onChange?.("timeFormat", e.target.value)}
              style={selectStyle}
              className="w-full cursor-pointer appearance-none rounded-xl border py-2.5 pr-9 pl-3.5 text-sm font-medium transition-colors hover:border-primary-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
            >
              <option
                value="24h"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                24 ម៉ោង (24h)
              </option>
              <option
                value="12h"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                12 ម៉ោង (12h AM/PM)
              </option>
            </select>
            <ChevronDown
              style={{ color: "#6b7280" }}
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2"
            />
          </div>
        </label>

        <label className="space-y-1.5 text-sm">
          <span
            style={{ color: "#374151" }}
            className="block text-[13px] font-semibold"
          >
            តំបន់ម៉ោង (Timezone)
          </span>
          <div className="relative">
            <select
              value={settings.timezone ?? "Asia/Phnom_Penh"}
              onChange={(e) => onChange?.("timezone", e.target.value)}
              style={selectStyle}
              className="w-full cursor-pointer appearance-none rounded-xl border py-2.5 pr-9 pl-3.5 text-sm font-medium transition-colors hover:border-primary-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
            >
              <option
                value="Asia/Phnom_Penh"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                Asia/Phnom_Penh (UTC+7)
              </option>
              <option
                value="UTC"
                style={{ backgroundColor: "#ffffff", color: "#111827" }}
              >
                UTC
              </option>
            </select>
            <ChevronDown
              style={{ color: "#6b7280" }}
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2"
            />
          </div>
        </label>
      </div>
    </div>
  );
}