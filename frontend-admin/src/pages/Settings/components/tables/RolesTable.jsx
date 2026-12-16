// Settings/components/tables/RolesTable.jsx
import React from "react";

export default function RolesTable({ roles, onEdit }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-left text-sm text-stone-300">
        <thead className="border-b border-stone-800 text-xs uppercase text-stone-400">
          <tr>
            <th className="py-3 px-4">តួនាទី</th>
            <th className="py-3 px-4">ការពិពណ៌នា</th>
            <th className="py-3 px-4">សិទ្ធិ</th>
            <th className="py-3 px-4 text-right">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-800">
          {roles.map((role) => (
            <tr key={role.id} className="hover:bg-stone-800/50">
              <td className="py-3 px-4 font-medium text-stone-100">{role.name}</td>
              <td className="py-3 px-4">{role.description}</td>
              <td className="py-3 px-4">{role.permissions}</td>
              <td className="py-3 px-4 text-right">
                <button
                  onClick={() => onEdit(role)}
                  className="text-amber-400 hover:underline"
                >
                  កែប្រែ
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}