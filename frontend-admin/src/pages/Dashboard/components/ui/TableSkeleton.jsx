import React from "react";

export default function TableSkeleton({ columnCount = 5, rowCount = 5, isLight = false }) {
  return Array.from({ length: rowCount }, (_, rowIndex) => (
    <tr key={`skeleton-${rowIndex}`} className="animate-pulse">
      {Array.from({ length: columnCount }, (_, columnIndex) => (
        <td key={columnIndex} className="px-4 py-3.5">
          <div
            className={`h-4 rounded-lg ${
              isLight ? "bg-stone-100" : "bg-stone-800"
            } ${columnIndex === 0 ? "w-28" : "w-16"}`}
          />
        </td>
      ))}
    </tr>
  ));
}
