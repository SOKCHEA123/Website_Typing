import React from "react";
import { Bell, Download } from "lucide-react";

export default function NotificationsDataCard({ settings, onChange, onExport }) {
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900 p-5 space-y-4">
      <div className="flex items-center gap-2.5 border-b border-stone-800 pb-3">
        <Bell className="h-5 w-5 text-amber-400" />
        <h3 className="text-base font-bold text-stone-100">
          ៤. ការជូនដំណឹង &amp; ទិន្នន័យ (Notifications &amp; Data)
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950 px-4 py-3 text-sm cursor-pointer">
          <span className="font-medium text-stone-200">ជូនដំណឹងពេលមានអ្នកបំបែកកំណត់ត្រាថ្មី</span>
          <input
            type="checkbox"
            checked={settings.notifyNewRecord}
            onChange={(e) => onChange("notifyNewRecord", e.target.checked)}
            className="h-4 w-4 accent-amber-400"
          />
        </label>

        <label className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950 px-4 py-3 text-sm cursor-pointer">
          <span className="font-medium text-stone-200">ជូនដំណឹងពេលមាន Report ថ្មី</span>
          <input
            type="checkbox"
            checked={settings.notifyNewReport}
            onChange={(e) => onChange("notifyNewReport", e.target.checked)}
            className="h-4 w-4 accent-amber-400"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-800 bg-stone-950 px-4 py-3">
        <div className="text-sm">
          <div className="font-medium text-stone-200">នាំចេញទិន្នន័យ (Export / Backup)</div>
          <div className="text-xs text-stone-400">ទាញយកទិន្នន័យការកំណត់ និងរបាយការណ៍ជា CSV ឬ JSON</div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onExport("csv")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-700 bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-200 hover:border-amber-400/50 hover:text-amber-300 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => onExport("json")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-700 bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-200 hover:border-amber-400/50 hover:text-amber-300 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
        </div>
      </div>
    </div>
  );
}
