// pages/UsersPage.jsx
import React, { useCallback, useEffect, useState } from "react";
import { Loader2, Users, Plus } from "lucide-react";
import { useLanguage } from "../../../translate";
import PageHeader from "../components/ui/PageHeader";
import UsersTable from "../components/tables/UsersTable";
import UserFormModal from "../modals/UserFormModal";
import { createUser, deleteUser, fetchUsers, updateUser } from "../../../service/usersApi";

export default function UsersPage() {
  const { t } = useLanguage();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchUsers();
      if (!Array.isArray(data)) {
        throw new Error(t("users.invalid_response"));
      }
      setUsers(data.map((user) => ({
          ...user,
          name: user.username,
          role: String(user.role || "user").charAt(0).toUpperCase() + String(user.role || "user").slice(1),
        })));
    } catch (requestError) {
      setError(requestError.message || t("មិនអាចទាញបញ្ជីអ្នកប្រើប្រាស់បានទេ។"));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  async function handleSave(formData) {
    setSaving(true);
    setError("");
    try {
      const payload = {
        username: formData.name.trim(),
        email: formData.email.trim(),
        role: formData.role.toLowerCase(),
      };
      if (editingUser) {
        await updateUser(editingUser.id, payload);
      } else {
        await createUser({ ...payload, password: formData.password });
      }
      setEditingUser(null);
      await loadUsers();
      return true;
    } catch (requestError) {
      setError(requestError.message || t("មិនអាចរក្សាទុកអ្នកប្រើប្រាស់បានទេ។"));
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(t("តើអ្នកពិតជាចង់លុបអ្នកប្រើប្រាស់នេះមែនទេ?"))) return;
    setError("");
    try {
      await deleteUser(id);
      setUsers((previous) => previous.filter((user) => user.id !== id));
    } catch (requestError) {
      setError(requestError.message || t("មិនអាចលុបអ្នកប្រើប្រាស់បានទេ។"));
    }
  }

  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
      <PageHeader
        icon={Users}
        title={t("គ្រប់គ្រងអ្នកប្រើប្រាស់")}
        action={
          <button
            onClick={() => {
              setEditingUser(null);
              setError("");
              setIsModalOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-medium text-stone-950 hover:bg-amber-400"
          >
            <Plus className="h-4 w-4" />
            {t("បន្ថែមអ្នកប្រើប្រាស់")}
          </button>
        }
      />

      {error && (
        <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
          <button type="button" onClick={loadUsers} className="ml-3 font-semibold underline">
            {t("common.retry")}
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-10 text-sm text-stone-400">
          <Loader2 className="h-4 w-4 animate-spin" />
          {t("common.loading")}
        </div>
      ) : (
        <UsersTable
          users={users}
          onEdit={(user) => {
            setEditingUser(user);
            setError("");
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
        />
      )}

      <UserFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSave}
        initialData={editingUser}
        error={error}
        saving={saving}
      />
    </section>
  );
}