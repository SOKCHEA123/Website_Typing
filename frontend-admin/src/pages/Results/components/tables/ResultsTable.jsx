// Results/components/tables/ResultsTable.jsx
import React from "react";
import { Trash2 } from "lucide-react";
import { formatDateKh } from "../../../../utils/khmerText";

export default function ResultsTable({ results, loading, language, onDelete, t }) {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-950/80 text-stone-400 text-xs uppercase">
            <tr>
              <th className="py-3.5 px-4">{t("អ្នកលេង")}</th>
              <th className="py-3.5 px-4">{t("មេរៀន / វិញ្ញាសា")}</th>
              <th className="py-3.5 px-4">WPM</th>
              <th className="py-3.5 px-4">Accuracy</th>
              <th className="py-3.5 px-4">{t("ពេលវេលា")}</th>
              <th className="py-3.5 px-4 text-right">{t("លុប")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-800">
            {results.map((r) => (
              <tr key={r.id} className="hover:bg-stone-800/40">
                <td className="py-3.5 px-4">
                  <div className="font-medium text-white">{r.player_name}</div>
                  <div className="text-xs text-stone-400">{r.player_title}</div>
                </td>
                <td className="py-3.5 px-4 text-stone-300">
                  {r.lesson_title ||
                    t(r.mode === "challenge" ? "ប្រកួត" : "ហ្វឹកហាត់")}
                </td>
                <td className="py-3.5 px-4 font-bold text-amber-300">{r.wpm}</td>
                <td className="py-3.5 px-4 text-emerald-300">{r.accuracy}%</td>
                <td className="py-3.5 px-4 text-xs text-stone-400">
                  {formatDateKh(r.created_at, language)}
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => onDelete(r)}
                    className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/15"
                    title={t("លុបលទ្ធផល")}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}

            {!loading && results.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-stone-400">
                  {t("មិនមានលទ្ធផលត្រូវនឹងការស្វែងរកទេ។")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}