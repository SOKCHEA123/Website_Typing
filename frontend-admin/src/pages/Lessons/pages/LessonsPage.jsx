// Lessons/pages/LessonsPage.jsx
import React, { useCallback, useEffect, useState } from "react";
import {
  createLesson,
  deleteLesson,
  fetchLessons,
  updateLesson,
} from "../../../service/lessonsApi";
import { fetchCategories } from "../../../service/categoriesApi";
import { useLanguage } from "../../../translate";

import LessonsHeader from "../components/ui/LessonsHeader";
import LessonsFilterBar from "../components/ui/LessonsFilterBar";
import LessonTable from "../components/tables/LessonTable";
import LessonFormModal from "../modals/LessonFormModal";
import ErrorAlert from "../shared/ErrorAlert";
import { INITIAL_FORM } from "../utils/lessonsUtils";

export default function LessonsPage() {
  const { t } = useLanguage();
  const [lessons, setLessons] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all"); // all | practice | challenge
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  const loadLessons = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const isChallenge =
        typeFilter === "challenge" ? true : typeFilter === "practice" ? false : null;
      const data = await fetchLessons({ isChallenge, search: submittedSearch });
      setLessons(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || t("មិនអាចទាញបញ្ជីមេរៀនបានទេ។"));
    } finally {
      setLoading(false);
    }
  }, [submittedSearch, t, typeFilter]);

  useEffect(() => {
    loadLessons();
  }, [loadLessons]);

  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message || t("categories.load_error")));
  }, [t]);

  function openCreateModal() {
    setEditingLesson(null);
    setForm(INITIAL_FORM);
    setModalOpen(true);
  }

  function openEditModal(lesson) {
    setEditingLesson(lesson);
    setForm({
      title: lesson.title,
      level: lesson.level,
      category: lesson.category || "paragraph",
      category_id: lesson.category_id ?? null,
      target_wpm: lesson.target_wpm,
      duration_seconds: lesson.duration_seconds,
      content_text: lesson.content_text,
      is_challenge: Boolean(lesson.is_challenge),
    });
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.content_text.trim()) {
      setError(t("សូមបំពេញចំណងជើង និងអត្ថបទមេរៀនខ្មែរ។"));
      return;
    }

    setSaving(true);
    setError("");
    try {
      const payload = {
        ...form,
        category_id: form.category_id ? Number(form.category_id) : null,
        target_wpm: Number(form.target_wpm),
        duration_seconds: Number(form.duration_seconds),
      };

      if (editingLesson) {
        await updateLesson(editingLesson.id, payload);
      } else {
        await createLesson(payload);
      }

      setModalOpen(false);
      await loadLessons();
    } catch (err) {
      setError(err.message || t("បរាជ័យក្នុងការរក្សាទុកមេរៀន។"));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(lesson) {
    const confirmed = window.confirm(
      `${t("តើអ្នកពិតជាចង់លុបមេរៀន")} "${lesson.title}" ${t("មែនទេ?")}`
    );
    if (!confirmed) return;

    setError("");
    try {
      await deleteLesson(lesson.id);
      setLessons((prev) => prev.filter((item) => item.id !== lesson.id));
    } catch (err) {
      setError(err.message || t("បរាជ័យក្នុងការលុបមេរៀន។"));
    }
  }

  return (
    <div className="space-y-6">
      <LessonsHeader
        title={t("គ្រប់គ្រងមេរៀន និងវិញ្ញាសាប្រកួត")}
        subtitle={t("បន្ថែម កែប្រែ និងលុបអត្ថបទ Unicode ខ្មែរ")}
        buttonText={t("បន្ថែមមេរៀនថ្មី")}
        onCreate={openCreateModal}
        t={t}
      />

      <LessonsFilterBar
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        search={search}
        onSearchChange={setSearch}
        onSearchSubmit={setSubmittedSearch}
        t={t}
      />

      <ErrorAlert message={error} />

      <LessonTable
        lessons={lessons}
        categories={categories}
        loading={loading}
        onEdit={openEditModal}
        onDelete={handleDelete}
      />

      <LessonFormModal
        open={modalOpen}
        editingLesson={editingLesson}
        form={form}
        categories={categories}
        setForm={setForm}
        saving={saving}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}