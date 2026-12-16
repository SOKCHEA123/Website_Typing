// pages/UsersPage.jsx
import React, { useState } from "react";
import { Users, Plus } from "lucide-react";
import { useLanguage } from "../../../translate";
import PageHeader from "../components/ui/PageHeader";
import UsersTable from "../components/tables/UsersTable";
import UserFormModal from "../modals/UserFormModal";
import EmptyState from "../shared/EmptyState";
import { INITIAL_USERS } from "../utils/userUtils";

export default function UsersPage() {
  const { t } = useLanguage();
  const [users, setUsers] = useState(INITIAL_USERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const handleSave = (formData) => {
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u))
      );
    } else {
      setUsers((prev) => [...prev, { ...formData, id: Date.now() }]);
    }
    setEditingUser(null);
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
      <PageHeader
        icon={Users}
        title={t("គ្រប់គ្រងអ្នកប្រើប្រាស់")}
        action={
          <button
            onClick={() => {
              setEditingUser(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-medium text-stone-950 hover:bg-amber-400"
          >
            <Plus className="h-4 w-4" />
            {t("បន្ថែមអ្នកប្រើប្រាស់")}
          </button>
        }
      />

      {users.length === 0 ? (
        <EmptyState message={t("មុខងារនេះនៅមិនទាន់បានបង្កើតទេ")} />
      ) : (
        <UsersTable
          users={users}
          onEdit={(user) => {
            setEditingUser(user);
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
      />
    </section>
  );
}