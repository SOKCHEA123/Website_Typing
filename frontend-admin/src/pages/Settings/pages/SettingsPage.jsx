// Settings/pages/SettingsPage.jsx
import React, { useState } from "react";
import { Settings } from "lucide-react";
import { useLanguage } from "../../../translate";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../shared/EmptyState";
import RolesTable from "../components/tables/RolesTable";
import SettingEditModal from "../modals/SettingEditModal";
import { ROLES_DATA } from "../utils/settingsUtils";

export default function SettingsPage() {
  const { t } = useLanguage();
  const [roles, setRoles] = useState(ROLES_DATA);
  const [selectedRole, setSelectedRole] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // បើចង់បង្ហាញតែសារ "មុខងារនេះនៅមិនទាន់បានបង្កើតទេ" សូមប្រើស្តង់ដារខាងក្រោម៖
  const isFeatureReady = true; // ដាក់ false ដើម្បីបង្ហាញ EmptyState ដើម

  const handleSave = (updated) => {
    setRoles((prev) =>
      prev.map((r) => (r.id === selectedRole.id ? { ...r, ...updated } : r))
    );
  };

  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
      <PageHeader icon={Settings} title={t("ការកំណត់")} />

      {!isFeatureReady ? (
        <EmptyState message={t("មុខងារនេះនៅមិនទាន់បានបង្កើតទេ")} />
      ) : (
        <RolesTable
          roles={roles}
          onEdit={(role) => {
            setSelectedRole(role);
            setIsModalOpen(true);
          }}
        />
      )}

      <SettingEditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={selectedRole}
        onSave={handleSave}
      />
    </section>
  );
}