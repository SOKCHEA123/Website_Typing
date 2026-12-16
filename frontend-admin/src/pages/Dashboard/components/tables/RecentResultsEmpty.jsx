import React from "react";
import { History } from "lucide-react";
import EmptyState from "../ui/EmptyState";

export default function RecentResultsEmpty({ t, isLight = false }) {
  return (
    <tr>
      <td colSpan={5} className="px-4 py-5">
        <EmptyState
          icon={History}
          message={t("dashboard.no_results")}
          isLight={isLight}
        />
      </td>
    </tr>
  );
}
