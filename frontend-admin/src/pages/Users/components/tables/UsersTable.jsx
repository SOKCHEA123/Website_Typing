// components/tables/UsersTable.jsx
import React from "react";
import {
  User,
  Mail,
  Shield,
  SlidersHorizontal,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";

export default function UsersTable({
  users = [],
  onEdit,
  onDelete,
  isLight = false,
}) {
  const safeUsers = Array.isArray(users) ? users : [];

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr
              className={`border-b text-[13px] font-bold tracking-normal ${
                isLight
                  ? "border-stone-200/80 bg-stone-50/90 text-stone-600"
                  : "border-stone-800 bg-stone-950/70 text-stone-300"
              }`}
            >
              <th className="px-4 py-3.5 whitespace-nowrap">
                <span className="inline-flex items-center gap-2">
                  <User className="h-4 w-4 shrink-0 opacity-80" />
                  <span>ឈ្មោះ</span>
                </span>
              </th>
              <th className="px-4 py-3.5 whitespace-nowrap">
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 opacity-80" />
                  <span>អ៊ីមែល</span>
                </span>
              </th>
              <th className="px-4 py-3.5 whitespace-nowrap">
                <span className="inline-flex items-center gap-2">
                  <Shield className="h-4 w-4 shrink-0 opacity-80" />
                  <span>តួនាទី</span>
                </span>
              </th>
              <th className="px-4 py-3.5 text-right whitespace-nowrap">
                <span className="inline-flex items-center justify-end gap-2">
                  <SlidersHorizontal className="h-4 w-4 shrink-0 opacity-80" />
                  <span>សកម្មភាព</span>
                </span>
              </th>
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isLight ? "divide-stone-100" : "divide-stone-800/80"
            }`}
          >
            {safeUsers.map((user) => (
              <tr
                key={user.id}
                className={`transition-colors ${
                  isLight ? "hover:bg-stone-50" : "hover:bg-stone-800/45"
                }`}
              >
                <td
                  className={`px-4 py-3.5 text-[15px] font-semibold whitespace-nowrap ${
                    isLight ? "text-stone-900" : "text-stone-100"
                  }`}
                >
                  {user.name}
                </td>

                <td
                  className={`px-4 py-3.5 whitespace-nowrap ${
                    isLight ? "text-stone-600" : "text-stone-300"
                  }`}
                >
                  {user.email}
                </td>

                <td className="px-4 py-3.5 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
                      isLight
                        ? "border-amber-300/80 bg-amber-100/70 text-amber-800"
                        : "border-amber-500/25 bg-amber-500/10 text-amber-300"
                    }`}
                  >
                    <Shield className="h-3.5 w-3.5 shrink-0" />
                    <span>{user.role}</span>
                  </span>
                </td>

                <td className="px-4 py-3.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit?.(user)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        isLight
                          ? "border-amber-300/80 bg-amber-50 text-amber-700 hover:bg-amber-100"
                          : "border-amber-500/30 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                      }`}
                    >
                      <Pencil className="h-3.5 w-3.5 shrink-0" />
                      <span>កែប្រែ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete?.(user.id)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                        isLight
                          ? "border-rose-300/80 bg-rose-50 text-rose-700 hover:bg-rose-100"
                          : "border-rose-500/30 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"
                      }`}
                    >
                      <Trash2 className="h-3.5 w-3.5 shrink-0" />
                      <span>លុប</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {safeUsers.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center">
                  <div className="mx-auto flex max-w-xs flex-col items-center gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${
                        isLight
                          ? "border-stone-200 bg-stone-50 text-stone-400"
                          : "border-stone-800 bg-stone-950 text-stone-500"
                      }`}
                    >
                      <Users className="h-5 w-5" />
                    </div>
                    <p
                      className={`text-sm font-medium ${
                        isLight ? "text-stone-500" : "text-stone-400"
                      }`}
                    >
                      មិនទាន់មានអ្នកប្រើប្រាស់នៅឡើយទេ។
                    </p>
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