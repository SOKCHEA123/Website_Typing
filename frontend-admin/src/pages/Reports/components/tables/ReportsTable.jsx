import React from "react";
import {
  FileText,
  User,
  Calendar,
  Eye,
  Loader2,
} from "lucide-react";
import EmptyState from "../../shared/EmptyState";

export default function ReportsTable({
  reports = [],
  loading = false,
  onView,
  t = (text) => text,
  isLight = false,
}) {
  if (loading) {
    return (
      <div
        className={`flex items-center justify-center gap-2 rounded-2xl border p-8 text-sm ${
          isLight
            ? "border-stone-200 bg-white text-stone-500"
            : "border-stone-800 bg-stone-900 text-stone-400"
        }`}
      >
        <Loader2 className="h-4 w-4 animate-spin text-amber-500" />
        <span>{t("common.loading")}</span>
      </div>
    );
  }

  if (!reports.length) {
    return <EmptyState t={t} isLight={isLight} />;
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isLight
          ? "border-stone-200 bg-white"
          : "border-stone-800 bg-stone-900"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead
            className={`text-xs uppercase ${
              isLight
                ? "bg-stone-50 text-stone-500"
                : "bg-stone-950/80 text-stone-400"
            }`}
          >
            <tr>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("reports.col_title")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("reports.col_author")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("reports.col_date")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5 text-right">
                <span>{t("common.actions")}</span>
              </th>
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isLight ? "divide-stone-200/80" : "divide-stone-800"
            }`}
          >
            {reports.map((item) => (
              <tr
                key={item.id}
                className={`transition-colors ${
                  isLight ? "hover:bg-stone-50" : "hover:bg-stone-800/40"
                }`}
              >
                <td
                  className={`px-4 py-3.5 font-medium ${
                    isLight ? "text-stone-900" : "text-white"
                  }`}
                >
                  {item.title}
                </td>
                <td
                  className={`px-4 py-3.5 ${
                    isLight ? "text-stone-600" : "text-stone-300"
                  }`}
                >
                  {item.author || "-"}
                </td>
                <td
                  className={`px-4 py-3.5 text-xs ${
                    isLight ? "text-stone-500" : "text-stone-400"
                  }`}
                >
                  {item.created_at || "-"}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onView?.(item)}
                    title={t("common.view")}
                    aria-label={t("common.view")}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                      isLight
                        ? "text-amber-600 hover:bg-amber-50"
                        : "text-amber-400 hover:bg-amber-500/15"
                    }`}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}