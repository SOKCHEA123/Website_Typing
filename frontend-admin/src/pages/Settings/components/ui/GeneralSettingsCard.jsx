import React from "react";
import { Globe } from "lucide-react";

export default function GeneralSettingsCard({ settings, onChange, onLanguageChange }) {
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900 p-5 space-y-4">
      <div className="flex items-center gap-2.5 border-b border-stone-800 pb-3">
        <Globe className="h-5 w-5 text-amber-400" />
        <h3 className="text-base font-bold text-stone-100">
          ១. ការកំណត់ទូទៅ &amp; បង្ហាញ (General &amp; Appearance)
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">ភាសាប្រព័ន្ធ (Language)</span>
          <select
            value={settings.language}
            onChange={(e) => {
              onChange("language", e.target.value);
              onLanguageChange?.(e.target.value);
            }}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          >
            <option value="km">ភាសាខ្មែរ (Khmer)</option>
            <option value="en">English</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">រូបរាង (Theme)</span>
          <select
            value={settings.theme}
            onChange={(e) => onChange("theme", e.target.value)}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          >
            <option value="dark">របៀបងងឹត (Dark)</option>
            <option value="light">របៀបភ្លឺ (Light)</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">ទម្រង់ពេលវេលា (Time Format)</span>
          <select
            value={settings.timeFormat}
            onChange={(e) => onChange("timeFormat", e.target.value)}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          >
            <option value="24h">24 ម៉ោង (24h)</option>
            <option value="12h">12 ម៉ោង (12h AM/PM)</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">តំបន់ម៉ោង (Timezone)</span>
          <select
            value={settings.timezone}
            onChange={(e) => onChange("timezone", e.target.value)}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          >
            <option value="Asia/Phnom_Penh">Asia/Phnom_Penh (UTC+7)</option>
            <option value="UTC">UTC</option>
          </select>
        </label>
      </div>
    </div>
  );
}
