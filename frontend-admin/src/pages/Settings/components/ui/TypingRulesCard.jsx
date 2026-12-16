import React from "react";
import { Keyboard } from "lucide-react";

export default function TypingRulesCard({ settings, onChange }) {
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900 p-5 space-y-4">
      <div className="flex items-center gap-2.5 border-b border-stone-800 pb-3">
        <Keyboard className="h-5 w-5 text-amber-400" />
        <h3 className="text-base font-bold text-stone-100">
          ២. ការកំណត់វាយអក្សរ &amp; វិញ្ញាសាប្រកួត (Typing &amp; Challenge Rules)
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">WPM គោលដៅលំនាំដើម</span>
          <input
            type="number"
            min={10}
            max={200}
            value={settings.defaultTargetWpm}
            onChange={(e) => onChange("defaultTargetWpm", Number(e.target.value))}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          />
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">Accuracy គោលដៅ (%)</span>
          <input
            type="number"
            min={50}
            max={100}
            value={settings.defaultTargetAccuracy}
            onChange={(e) => onChange("defaultTargetAccuracy", Number(e.target.value))}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          />
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">រយៈពេលលំនាំដើម (Duration)</span>
          <select
            value={settings.defaultDuration}
            onChange={(e) => onChange("defaultDuration", Number(e.target.value))}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          >
            <option value={30}>30 វិនាទី (30s)</option>
            <option value={60}>60 វិនាទី (60s)</option>
            <option value={120}>120 វិនាទី (120s)</option>
          </select>
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="block font-medium text-stone-300">លក្ខខណ្ឌជាប់ (Passing Accuracy %)</span>
          <input
            type="number"
            min={50}
            max={100}
            value={settings.passingAccuracy}
            onChange={(e) => onChange("passingAccuracy", Number(e.target.value))}
            className="w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 focus:border-amber-400 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <label className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950 px-4 py-3 text-sm cursor-pointer">
          <span className="font-medium text-stone-200">បង្ហាញ Keyboard Guide ពេលវាយអក្សរខ្មែរ</span>
          <input
            type="checkbox"
            checked={settings.showKeyboardGuide}
            onChange={(e) => onChange("showKeyboardGuide", e.target.checked)}
            className="h-4 w-4 accent-amber-400"
          />
        </label>

        <label className="flex items-center justify-between gap-3 rounded-xl border border-stone-800 bg-stone-950 px-4 py-3 text-sm">
          <span className="font-medium text-stone-200">របៀបរាប់កំហុស (Error Mode)</span>
          <select
            value={settings.errorMode}
            onChange={(e) => onChange("errorMode", e.target.value)}
            className="rounded-lg border border-stone-700 bg-stone-900 px-2.5 py-1 text-stone-100 focus:outline-none"
          >
            <option value="strict">តឹងរ៉ឹង (Strict)</option>
            <option value="forgiving">អនុគ្រោះ (Forgiving)</option>
          </select>
        </label>
      </div>
    </div>
  );
}
