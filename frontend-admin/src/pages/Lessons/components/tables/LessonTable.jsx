// Lessons/components/tables/LessonTable.jsx
import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "../../../../translate";

export default function LessonTable({ lessons, loading, onEdit, onDelete }) {
  const { t } = useLanguage();

  if (loading) {
    return <div className="p-6 text-center text-sm text-stone-400">{t("កំពុងទាញទិន្នន័យ...")}</div>;
  }

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-stone-950/80 text-stone-400 text-xs uppercase">
            <tr>
              <th className="py-3.5 px-4">{t("ចំណងជើង")}</th>
              <th className="py-3.5 px-4">{t("កម្រិត")}</th>
              <th className="py-3.5 px-4">WPM</th>
              <th className="py-3.5 px-4">{t("ប្រភេទ")}</th>
              <th className="py-3.5 px-4 text-right">{t("សកម្មភាព")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-800">
            {lessons.map((lesson) => (
              <tr key={lesson.id} className="hover:bg-stone-800/40">
                <td className="py-3.5 px-4 font-medium text-white">{lesson.title}</td>
                <td className="py-3.5 px-4 text-stone-300">{lesson.level}</td>
                <td className="py-3.5 px-4 text-amber-300 font-bold">{lesson.target_wpm}</td>
                <td className="py-3.5 px-4 text-stone-300">
                  {lesson.is_challenge ? t("ប្រកួត (Arena)") : t("ហ្វឹកហាត់")}
                </td>
                <td className="py-3.5 px-4 text-right space-x-2">
                  <button
                    onClick={() => onEdit(lesson)}
                    className="p-2 rounded-lg text-amber-400 hover:bg-amber-500/15"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(lesson)}
                    className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/15"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {lessons.length === 0 && (
              <tr>
                <td colSpan={5} className="py-10 text-center text-stone-400">
                  {t("មិនមានមេរៀនទេ។")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}