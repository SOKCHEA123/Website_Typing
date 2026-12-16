import React from "react";
import { Keyboard, Swords } from "lucide-react";
import { formatDateKh } from "../../../../utils/khmerText";

export default function RecentResultsTableRow({
  result,
  language,
  t,
  isLight = false,
}) {
  const isChallenge = result.mode === "challenge";
  const ModeIcon = isChallenge ? Swords : Keyboard;

  return (
    <tr
      className={`transition-colors ${
        isLight ? "hover:bg-stone-50" : "hover:bg-stone-800/45"
      }`}
    >
      <td
        className={`px-4 py-3.5 text-[15px] font-semibold whitespace-nowrap ${
          isLight ? "text-stone-900" : "text-white"
        }`}
      >
        {result.player_name}
      </td>
      <td className="px-4 py-3.5 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${
            isChallenge
              ? isLight
                ? "border-amber-300/80 bg-amber-100/80 text-amber-800"
                : "border-amber-500/30 bg-amber-500/15 text-amber-300"
              : isLight
                ? "border-sky-300/80 bg-sky-100/80 text-sky-800"
                : "border-sky-500/30 bg-sky-500/15 text-sky-300"
          }`}
        >
          <ModeIcon className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t(isChallenge ? "dashboard.mode_challenge" : "dashboard.mode_practice")}
          </span>
        </span>
      </td>
      <td
        className={`px-4 py-3.5 text-[15px] font-bold whitespace-nowrap tabular-nums ${
          isLight ? "text-amber-700" : "text-amber-300"
        }`}
      >
        {result.wpm}
      </td>
      <td className="px-4 py-3.5 whitespace-nowrap tabular-nums">
        <span
          className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
            isLight
              ? "bg-emerald-50 text-emerald-700"
              : "bg-emerald-500/10 text-emerald-300"
          }`}
        >
          {result.accuracy}%
        </span>
      </td>
      <td
        className={`px-4 py-3.5 text-xs whitespace-nowrap ${
          isLight ? "text-stone-600" : "text-stone-400"
        }`}
      >
        {formatDateKh(result.created_at, language)}
      </td>
    </tr>
  );
}
