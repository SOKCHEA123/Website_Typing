// Results/modals/DeleteResultModal.jsx
import React from "react";

export default function DeleteResultModal({ item, onClose, onConfirm, t }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-2xl border border-stone-800 bg-stone-900 p-6">
        <h3 className="text-base font-semibold text-white">
          {t("បញ្ជាក់ការលុប")}
        </h3>
        <p className="mt-2 text-sm text-stone-400">
          {t("លុបលទ្ធផលរបស់")} "{item.player_name}" ({item.wpm} WPM)?
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3.5 py-2 rounded-xl bg-stone-800 text-xs text-stone-300 hover:bg-stone-700"
          >
            {t("បោះបង់")}
          </button>
          <button
            onClick={onConfirm}
            className="px-3.5 py-2 rounded-xl bg-rose-600 text-xs font-medium text-white hover:bg-rose-500"
          >
            {t("លុប")}
          </button>
        </div>
      </div>
    </div>
  );
}