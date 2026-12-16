// Settings/components/tables/RolesTable.jsx
import React from "react";
import {
  Shield,
  FileText,
  KeyRound,
  SlidersHorizontal,
  Pencil,
  Inbox,
} from "lucide-react";
import { useLanguage } from "../../../../translate"; // កែ path តាមទីតាំងពិតរបស់ translate

export default function RolesTable({
  roles = [],
  onEdit,
  isLight = false,
}) {
  const { t } = useLanguage();

  const renderPermissions = (permissions) => {
    if (Array.isArray(permissions)) {
      if (permissions.length === 0) return "-";
      return (
        <div className="flex flex-wrap gap-1.5">
          {permissions.map((perm, index) => (
            <span
              key={perm.id || perm.key || perm || index}
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-medium ${
                isLight
                  ? "border-stone-200 bg-stone-100 text-stone-700"
                  : "border-stone-700 bg-stone-800 text-stone-300"
              }`}
            >
              <KeyRound className="h-3 w-3 text-amber-500" />
              <span>{typeof perm === "string" ? perm : perm.label || perm.name || perm.key}</span>
            </span>
          ))}
        </div>
      );
    }

    return permissions || "-";
  };

  return (
    <div
      className={`mt-4 overflow-hidden rounded-2xl border ${
        isLight
          ? "border-stone-200 bg-white"
          : "border-stone-800 bg-stone-900"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead
            className={`border-b text-xs uppercase ${
              isLight
                ? "border-stone-200 bg-stone-50 text-stone-500"
                : "border-stone-800 bg-stone-950/80 text-stone-400"
            }`}
          >
            <tr>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("settings.role")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("settings.description")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <KeyRound className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("settings.permissions")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5 text-right">
                <span className="inline-flex items-center justify-end gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-stone-400" />
                  <span>{t("common.actions")}</span>
                </span>
              </th>
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isLight
                ? "divide-stone-200/80 text-stone-700"
                : "divide-stone-800 text-stone-300"
            }`}
          >
            {roles.map((role) => (
              <tr
                key={role.id}
                className={`transition-colors ${
                  isLight ? "hover:bg-stone-50" : "hover:bg-stone-800/50"
                }`}
              >
                <td
                  className={`px-4 py-3.5 font-medium ${
                    isLight ? "text-stone-900" : "text-stone-100"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Shield className="h-4 w-4 shrink-0 text-amber-500/85" />
                    <span>{role.name}</span>
                  </span>
                </td>

                <td className="px-4 py-3.5">{role.description || "-"}</td>

                <td className="px-4 py-3.5">{renderPermissions(role.permissions)}</td>

                <td className="px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onEdit?.(role)}
                    title={t("common.edit")}
                    aria-label={t("common.edit")}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isLight
                        ? "text-amber-700 hover:bg-amber-50"
                        : "text-amber-400 hover:bg-amber-500/15"
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>{t("common.edit")}</span>
                  </button>
                </td>
              </tr>
            ))}

            {roles.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className={`px-4 py-10 text-center ${
                    isLight ? "text-stone-500" : "text-stone-400"
                  }`}
                >
                  <div className="inline-flex flex-col items-center gap-2">
                    <Inbox className="h-6 w-6 text-stone-500" />
                    <span>{t("settings.no_roles")}</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}