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
}) {
  const { t } = useLanguage();

  const renderPermissions = (permissions) => {
    if (Array.isArray(permissions)) {
      if (permissions.length === 0) return "—";
      return (
        <div className="flex flex-wrap gap-1.5">
          {permissions.map((perm, index) => {
            const label =
              typeof perm === "string"
                ? perm
                : perm?.label || perm?.name || perm?.key || "";
            return (
              <span
                key={perm?.id ?? perm?.key ?? perm ?? index}
                style={{
                  backgroundColor: "#f5f5f4",
                  color: "#374151",
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium"
              >
                <KeyRound
                  style={{ color: "#d97706" }}
                  className="h-3 w-3 shrink-0"
                />
                <span>{label}</span>
              </span>
            );
          })}
        </div>
      );
    }

    return permissions || "—";
  };

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderColor: "#e7e5e4",
      }}
      className="mt-4 overflow-hidden rounded-2xl border shadow-sm"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-[15px] leading-relaxed">
          <thead>
            <tr
              style={{
                backgroundColor: "#fef3c7",
                borderColor: "#fcd34d",
                color: "#78350f",
              }}
              className="border-b text-[13px] font-bold tracking-wide"
            >
              <th className="whitespace-nowrap px-5 py-3.5">
                <span className="inline-flex items-center gap-2">
                  <Shield
                    style={{ color: "#b45309" }}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>{t("settings.role")}</span>
                </span>
              </th>

              <th className="whitespace-nowrap px-5 py-3.5">
                <span className="inline-flex items-center gap-2">
                  <FileText
                    style={{ color: "#b45309" }}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>{t("settings.description")}</span>
                </span>
              </th>

              <th className="whitespace-nowrap px-5 py-3.5">
                <span className="inline-flex items-center gap-2">
                  <KeyRound
                    style={{ color: "#b45309" }}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>{t("settings.permissions")}</span>
                </span>
              </th>

              <th className="whitespace-nowrap px-5 py-3.5 text-right">
                <span className="inline-flex items-center justify-end gap-2">
                  <SlidersHorizontal
                    style={{ color: "#b45309" }}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>{t("common.actions")}</span>
                </span>
              </th>
            </tr>
          </thead>

          <tbody style={{ borderColor: "#f5f5f4" }} className="divide-y">
            {roles.map((role, idx) => (
              <tr
                key={role.id ?? role.name ?? idx}
                style={{ backgroundColor: "#ffffff" }}
                className="transition-colors hover:bg-stone-50"
              >
                <td className="whitespace-nowrap px-5 py-3.5">
                  <span className="inline-flex items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: "#fef3c7",
                        color: "#b45309",
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    >
                      <Shield className="h-4 w-4" />
                    </span>
                    <span
                      style={{ color: "#111827" }}
                      className="text-[15px] font-bold"
                    >
                      {role.name}
                    </span>
                  </span>
                </td>

                <td
                  style={{ color: "#374151" }}
                  className="max-w-sm px-5 py-3.5 text-sm leading-relaxed"
                >
                  {role.description || "—"}
                </td>

                <td className="px-5 py-3.5">{renderPermissions(role.permissions)}</td>

                <td className="whitespace-nowrap px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onEdit?.(role)}
                    title={t("common.edit")}
                    aria-label={t("common.edit")}
                    style={{
                      backgroundColor: "#f5f5f4",
                      color: "#111827",
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors hover:bg-amber-50 hover:text-amber-800 active:scale-[0.98]"
                  >
                    <Pencil
                      style={{ color: "#d97706" }}
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{t("common.edit")}</span>
                  </button>
                </td>
              </tr>
            ))}

            {roles.length === 0 && (
              <tr>
                <td colSpan={4} className="px-5 py-12 text-center">
                  <div className="mx-auto inline-flex flex-col items-center gap-2">
                    <div
                      style={{
                        backgroundColor: "#fef3c7",
                        color: "#d97706",
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-2xl"
                    >
                      <Inbox className="h-5 w-5" />
                    </div>
                    <span
                      style={{ color: "#4b5563" }}
                      className="text-[15px] font-medium"
                    >
                      {t("settings.no_roles")}
                    </span>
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