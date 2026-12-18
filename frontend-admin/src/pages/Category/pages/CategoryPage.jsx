import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  FolderOpen,
  Plus,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useLanguage } from "../../../translate";
import {
  createCategory,
  deleteCategory,
  fetchCategories,
  updateCategory,
} from "../../../service/categoriesApi";
import ErrorAlert from "../../Lessons/shared/ErrorAlert";
import CategoryTable from "../components/tables/CategoryTable";
import CategoryModal from "../modals/CategoryModal";
import DeleteCategoryModal from "../modals/DeleteCategoryModal";
import { filterCategories, normalizeCategory } from "../utils/categoryHelpers";

function getLessonCount(category) {
  return Number(
    category?.lessons_count ??
      category?.lessonCount ??
      category?.lessonsCount ??
      0
  );
}

export default function CategoryPage({ theme = "dark" }) {
  const isLight = theme === "light";
  const { t } = useLanguage();

  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default"); // "default" | "lessons_desc" | "lessons_asc"
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const loadCategories = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchCategories();
      setCategories(Array.isArray(data) ? data.map(normalizeCategory) : []);
    } catch (err) {
      setError(err.message || t("categories.load_error"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const totalLessons = useMemo(
    () => categories.reduce((sum, item) => sum + getLessonCount(item), 0),
    [categories]
  );

  const filtered = useMemo(() => {
    const base = filterCategories(categories, searchQuery);
    const list = Array.isArray(base) ? [...base] : [];

    if (sortBy === "lessons_desc") {
      list.sort((a, b) => getLessonCount(b) - getLessonCount(a));
    } else if (sortBy === "lessons_asc") {
      list.sort((a, b) => getLessonCount(a) - getLessonCount(b));
    }

    return list;
  }, [categories, searchQuery, sortBy]);

  function cycleSort() {
    setSortBy((prev) =>
      prev === "default"
        ? "lessons_desc"
        : prev === "lessons_desc"
        ? "lessons_asc"
        : "default"
    );
  }

  function handleOpenAdd() {
    setEditingCategory(null);
    setModalOpen(true);
  }

  function handleOpenEdit(cat) {
    setEditingCategory(cat);
    setModalOpen(true);
  }

  function handleRequestDelete(cat) {
    setDeletingCategory(cat);
  }

  async function handleConfirmDelete(cat) {
    if (!cat) return;
    setDeleting(true);
    setError("");
    try {
      await deleteCategory(cat.id);
      setCategories((prev) => prev.filter((item) => item.id !== cat.id));
      setDeletingCategory(null);
    } catch (err) {
      setError(err.message || t("categories.delete_error"));
    } finally {
      setDeleting(false);
    }
  }

  async function handleSave(payload) {
    setSaving(true);
    setError("");
    try {
      if (payload.id) {
        await updateCategory(payload.id, payload);
      } else {
        await createCategory(payload);
      }
      setModalOpen(false);
      setEditingCategory(null);
      await loadCategories();
    } catch (err) {
      setError(err.message || t("categories.save_error"));
    } finally {
      setSaving(false);
    }
  }

  const trimmedQuery = searchQuery.trim();
  const showNoSearchResult = !loading && filtered.length === 0 && Boolean(trimmedQuery);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3.5">
          <div
            style={{
              backgroundColor: isLight ? "#fffbeb" : "rgba(245, 158, 11, 0.16)",
              color: isLight ? "#b45309" : "#fcd34d",
              borderColor: isLight ? "#fde68a" : "rgba(251, 191, 36, 0.3)",
            }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary-300/70 bg-primary-50 text-primary-700 dark:border-primary-400/25 dark:bg-primary-500/15 dark:text-primary-300"
          >
            <FolderOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1
              className={`text-xl font-bold tracking-tight sm:text-2xl ${
                isLight ? "text-stone-900" : "text-white"
              }`}
            >
              {t("categories.title")}
            </h1>
            <p
              className={`mt-0.5 text-sm ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {t("categories.subtitle")}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          style={{
            backgroundColor: isLight ? "#d97706" : "#f59e0b",
            borderColor: isLight ? "#b45309" : "#fbbf24",
            color: "#0c0a09",
          }}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-primary-600 bg-primary-600 px-4 py-2.5 text-sm font-semibold text-stone-950 transition hover:bg-primary-500 active:scale-[0.98] ${
            isLight
              ? "shadow-md shadow-primary-900/10"
              : "shadow-lg shadow-primary-950/50"
          }`}
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span>{t("categories.add_new")}</span>
        </button>
      </div>

      {/* Quick Stats + Sort + Search Bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
          isLight
            ? "border-primary-200/70 bg-white text-stone-900"
            : "border-primary-500/20 bg-stone-900 text-stone-100"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`rounded-xl border px-3 py-1.5 font-medium ${
              isLight
                ? "border-stone-200 bg-stone-50 text-stone-700"
                : "border-stone-800 bg-stone-950/70 text-stone-300"
            }`}
          >
            {t("categories.total_categories") || "ប្រភេទសរុប"}:{" "}
            <strong className={isLight ? "text-stone-900" : "text-white"}>
              {categories.length}
            </strong>
          </span>

          <span
            style={{
              backgroundColor: isLight
                ? "#fffbeb"
                : "rgba(245, 158, 11, 0.12)",
              color: isLight ? "#92400e" : "#fcd34d",
              borderColor: isLight
                ? "#fde68a"
                : "rgba(245, 158, 11, 0.28)",
            }}
            className="rounded-xl border border-primary-200 bg-primary-50/80 px-3 py-1.5 font-medium text-primary-800 dark:border-primary-500/25 dark:bg-primary-500/10 dark:text-primary-300"
          >
            {t("categories.total_lessons") || "មេរៀនសរុប"}:{" "}
            <strong>{totalLessons}</strong>
          </span>

          <button
            type="button"
            onClick={cycleSort}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-medium transition ${
              isLight
                ? "border-stone-200 bg-white text-stone-700 hover:border-primary-300 hover:bg-primary-50/50"
                : "border-stone-800 bg-stone-950/50 text-stone-300 hover:border-primary-500/30 hover:bg-stone-800/80"
            }`}
          >
            <ArrowUpDown
              style={{ color: isLight ? "#d97706" : "#fbbf24" }}
              className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400"
            />
            <span>
              {sortBy === "lessons_desc"
                ? t("categories.sort_lessons_desc") || "មេរៀន៖ ច្រើន → តិច"
                : sortBy === "lessons_asc"
                ? t("categories.sort_lessons_asc") || "មេរៀន៖ តិច → ច្រើន"
                : t("categories.sort_default") || "តម្រៀបលំនាំដើម"}
            </span>
          </button>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full items-center gap-2 sm:w-auto"
        >
          <div className="relative flex h-10 flex-1 items-center sm:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 h-4 w-4 shrink-0 text-stone-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("categories.search_placeholder")}
              aria-label={t("categories.search_placeholder")}
              className={`h-10 w-full rounded-xl border py-0 pl-10 pr-9 text-sm leading-10 outline-none transition focus:border-primary-500 ${
                isLight
                  ? "border-stone-200 bg-stone-50/80 text-stone-900 placeholder:text-stone-400"
                  : "border-stone-700 bg-stone-950 text-white placeholder:text-stone-500"
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={t("common.clear_search")}
                title={t("common.clear_search")}
                className={`absolute right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg transition ${
                  isLight
                    ? "text-stone-400 hover:bg-stone-200/70 hover:text-stone-700"
                    : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
                }`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <button
            type="submit"
            aria-label={t("common.search")}
            title={t("common.search")}
            style={{
              backgroundColor: isLight
                ? "#fef3c7"
                : "rgba(245, 158, 11, 0.16)",
              color: isLight ? "#b45309" : "#fcd34d",
              borderColor: isLight
                ? "#fcd34d"
                : "rgba(245, 158, 11, 0.32)",
            }}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-primary-300/70 bg-primary-100/80 text-primary-700 transition hover:bg-primary-200/80 active:scale-95 dark:border-primary-500/30 dark:bg-primary-500/15 dark:text-primary-300 dark:hover:bg-primary-500/25"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      <ErrorAlert message={error} />

      {showNoSearchResult ? (
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-12 text-center ${
            isLight
              ? "border-primary-200 bg-white text-stone-800"
              : "border-primary-500/20 bg-stone-900 text-stone-100"
          }`}
        >
          <FolderOpen
            className={`h-9 w-9 ${
              isLight ? "text-primary-300" : "text-primary-700/60"
            }`}
          />
          <p className="mt-3 text-sm font-semibold">
            {t("categories.no_search_results") ||
              `រកមិនឃើញប្រភេទមេរៀនសម្រាប់ "${trimmedQuery}"`}
          </p>
          <p
            className={`mt-1 text-xs ${
              isLight ? "text-stone-500" : "text-stone-400"
            }`}
          >
            {t("categories.no_search_results_hint") ||
              "សាកល្បងពាក្យគន្លឹះផ្សេង ឬចុចសម្អាតដើម្បីមើលប្រភេទទាំងអស់វិញ។"}
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            style={{
              backgroundColor: isLight ? "#d97706" : "#f59e0b",
              color: "#0c0a09",
            }}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary-600 px-3.5 py-2 text-xs font-semibold text-stone-950 transition hover:bg-primary-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("common.clear_search") || "សម្អាតការស្វែងរក"}</span>
          </button>
        </div>
      ) : (
        <CategoryTable
          categories={filtered}
          loading={loading}
          isLight={isLight}
          t={t}
          onEdit={handleOpenEdit}
          onDelete={handleRequestDelete}
          searchQuery={searchQuery}
        />
      )}

      <CategoryModal
        isOpen={modalOpen}
        initialData={editingCategory}
        categories={categories}
        isLight={isLight}
        t={t}
        saving={saving}
        onClose={() => {
          if (!saving) {
            setModalOpen(false);
            setEditingCategory(null);
          }
        }}
        onSave={handleSave}
      />

      <DeleteCategoryModal
        isOpen={Boolean(deletingCategory)}
        category={deletingCategory}
        loading={deleting}
        isLight={isLight}
        t={t}
        onClose={() => {
          if (!deleting) setDeletingCategory(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}