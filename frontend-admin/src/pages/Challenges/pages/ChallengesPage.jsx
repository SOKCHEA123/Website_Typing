import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RotateCcw, Search, Swords, X } from "lucide-react";
import { useLanguage } from "../../../translate";
import ErrorAlert from "../../Lessons/shared/ErrorAlert";
import ChallengeTable from "../components/tables/ChallengeTable";
import ChallengeModal from "../modals/ChallengeModal";
import DeleteChallengeModal from "../modals/DeleteChallengeModal";
import { filterChallenges, normalizeChallenge } from "../utils/challengeHelpers";
import { challengesApi } from "../../../service/challengesApi";

function extractChallengeList(response) {
  const payload = response?.data ?? response;
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.challenges)) return payload.challenges;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

function getErrorMessage(err, fallback) {
  const detail = err?.response?.data?.detail;
  if (typeof detail === "string" && detail.trim()) return detail;
  if (Array.isArray(detail) && detail.length > 0) {
    return detail.map((item) => item?.msg || String(item)).join(", ");
  }
  return err?.message || fallback;
}

export default function ChallengesPage({
  theme = "dark",
  fetchChallengesApi,
  createChallengeApi,
  updateChallengeApi,
  deleteChallengeApi,
}) {
  const isLight = theme === "light";
  const { t, language } = useLanguage();

  const [challenges, setChallenges] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [error, setError] = useState("");

  const createFn = createChallengeApi || challengesApi?.createChallenge;
  const updateFn = updateChallengeApi || challengesApi?.updateChallenge;
  const deleteFn = deleteChallengeApi || challengesApi?.deleteChallenge;

  const canCreate = Boolean(createFn);
  const canUpdate = Boolean(updateFn);
  const canDelete = Boolean(deleteFn);

  const loadChallenges = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = fetchChallengesApi
        ? await fetchChallengesApi()
        : extractChallengeList(await challengesApi.getChallenges());
      setChallenges(Array.isArray(data) ? data.map(normalizeChallenge) : []);
    } catch (err) {
      setError(getErrorMessage(err, t("common.server_error")));
    } finally {
      setLoading(false);
    }
  }, [fetchChallengesApi, t]);

  useEffect(() => {
    loadChallenges();
  }, [loadChallenges]);

  const filtered = useMemo(
    () => filterChallenges(challenges, searchQuery, levelFilter),
    [challenges, searchQuery, levelFilter]
  );

  async function handleSave(payload) {
    setSaving(true);
    setError("");
    try {
      if (payload?.id) {
        if (!updateFn) {
          throw new Error(
            language === "km"
              ? "Backend មិនទាន់មាន API កែសម្រួល Challenge ទេ។"
              : "Challenge update API is not available on backend."
          );
        }
        await updateFn(payload.id, payload);
      } else {
        if (!createFn) {
          throw new Error(
            language === "km"
              ? "Backend មិនទាន់មាន API បង្កើត Challenge ទេ។"
              : "Challenge create API is not available on backend."
          );
        }
        await createFn(payload);
      }

      setModalOpen(false);
      setEditingItem(null);
      await loadChallenges();
    } catch (err) {
      setError(getErrorMessage(err, t("lessons.save_error")));
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmDelete(item) {
    if (!item) return;
    setDeleting(true);
    setError("");
    try {
      if (!deleteFn) {
        throw new Error(
          language === "km"
            ? "Backend មិនទាន់មាន API លុប Challenge ទេ។"
            : "Challenge delete API is not available on backend."
        );
      }
      await deleteFn(item.id);
      setChallenges((prev) => prev.filter((row) => row.id !== item.id));
      setDeletingItem(null);
    } catch (err) {
      setError(getErrorMessage(err, t("lessons.delete_error")));
    } finally {
      setDeleting(false);
    }
  }

  const trimmed = searchQuery.trim();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
              isLight
                ? "border-amber-200 bg-amber-50 text-amber-700"
                : "border-amber-400/25 bg-amber-500/15 text-amber-300"
            }`}
          >
            <Swords className="h-5 w-5" />
          </div>
          <div>
            <h1
              className={`text-xl font-bold tracking-tight sm:text-2xl ${
                isLight ? "text-stone-900" : "text-white"
              }`}
            >
              {t("nav.challenges")}
            </h1>
            <p
              className={`mt-0.5 text-sm ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {t("dashboard.challenges")} · {challenges.length}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!canCreate}
          onClick={() => {
            if (!canCreate) return;
            setEditingItem(null);
            setError("");
            setModalOpen(true);
          }}
          style={{
            backgroundColor: isLight ? "#b45309" : "#d97706",
            borderColor: isLight ? "#92400e" : "#fbbf24",
            color: "#ffffff",
          }}
          className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border bg-gradient-to-r from-rose-700 to-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:from-rose-600 hover:to-amber-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
            isLight
              ? "shadow-md shadow-amber-900/10"
              : "shadow-lg shadow-rose-950/50"
          }`}
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span>{t("lessons.add_new")}</span>
        </button>
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
          isLight
            ? "border-stone-200/80 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-stone-100"
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {[
            { key: "all", label: t("lessons.all") },
            { key: "easy", label: "Easy / ងាយ" },
            { key: "medium", label: "Medium / មធ្យម" },
            { key: "hard", label: "Hard / ពិបាក" },
          ].map((tab) => {
            const active = levelFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setLevelFilter(tab.key)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 font-semibold transition ${
                  active
                    ? isLight
                      ? "border-amber-300 bg-amber-100/80 text-amber-800"
                      : "border-amber-400/40 bg-amber-500/20 text-amber-200"
                    : isLight
                    ? "border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100"
                    : "border-stone-800 bg-stone-950/60 text-stone-400 hover:bg-stone-800"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative flex h-10 w-full items-center sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("common.search_placeholder")}
            className={`h-10 w-full rounded-xl border pr-9 pl-10 text-sm outline-none transition focus:border-amber-500 ${
              isLight
                ? "border-stone-200 bg-stone-50/80 text-stone-900"
                : "border-stone-700 bg-stone-950 text-white"
            }`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={t("common.clear_search")}
              className="absolute right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg text-stone-400 hover:text-stone-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <ErrorAlert message={error} />

      {!loading && filtered.length === 0 && trimmed ? (
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center ${
            isLight
              ? "border-stone-200 bg-white text-stone-800"
              : "border-stone-800 bg-stone-900 text-stone-100"
          }`}
        >
          <p className="text-sm font-semibold">
            {t("lessons.no_match")} “{trimmed}”
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setLevelFilter("all");
            }}
            style={{
              backgroundColor: isLight ? "#b45309" : "#d97706",
              color: "#ffffff",
            }}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("common.clear_search")}</span>
          </button>
        </div>
      ) : (
        <ChallengeTable
          challenges={filtered}
          loading={loading}
          isLight={isLight}
          language={language}
          t={t}
          canEdit={canUpdate}
          canDelete={canDelete}
          onEdit={(item) => {
            if (!canUpdate) return;
            setEditingItem(item);
            setError("");
            setModalOpen(true);
          }}
          onDelete={(item) => {
            if (!canDelete) return;
            setError("");
            setDeletingItem(item);
          }}
        />
      )}

      <ChallengeModal
        isOpen={modalOpen}
        initialData={editingItem}
        isLight={isLight}
        saving={saving}
        t={t}
        onClose={() => {
          if (!saving) {
            setModalOpen(false);
            setEditingItem(null);
          }
        }}
        onSave={handleSave}
      />

      <DeleteChallengeModal
        isOpen={Boolean(deletingItem)}
        challenge={deletingItem}
        deleting={deleting}
        isLight={isLight}
        t={t}
        onClose={() => {
          if (!deleting) setDeletingItem(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}