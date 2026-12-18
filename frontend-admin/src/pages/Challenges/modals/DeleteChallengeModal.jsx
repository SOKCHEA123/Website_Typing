import React from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";

export default function DeleteChallengeModal({
  isOpen = false,
  challenge = null,
  deleting = false,
  isLight = false,
  t = (text) => text,
  onClose,
  onConfirm,
}) {
  if (!isOpen || !challenge) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? "border-stone-200 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-stone-100"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold">{t("common.delete")}</h3>
              <p
                className={`mt-0.5 text-xs ${
                  isLight ? "text-stone-500" : "text-stone-400"
                }`}
              >
                {t("common.confirm_delete_prefix")} “{challenge.title}”{" "}
                {t("common.confirm_delete_suffix")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="cursor-pointer rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-500/15"
            aria-label={t("common.close")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className={`cursor-pointer rounded-xl border px-4 py-2 text-sm font-medium transition ${
              isLight
                ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                : "border-stone-700 bg-stone-950 text-stone-300 hover:bg-stone-800"
            }`}
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={() => onConfirm?.(challenge)}
            disabled={deleting}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            {deleting ? t("common.working") : t("common.delete")}
          </button>
        </div>
      </div>
    </div>
  );
}