import React, { useEffect, useState } from "react";
import { Bell, Globe, Keyboard, RotateCcw, Save, Settings, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../../translate";
import PageHeader from "../components/ui/PageHeader";
import GeneralSettingsCard from "../components/ui/GeneralSettingsCard";
import TypingRulesCard from "../components/ui/TypingRulesCard";
import NotificationsDataCard from "../components/ui/NotificationsDataCard";
import RolesTable from "../components/tables/RolesTable";
import SettingEditModal from "../modals/SettingEditModal";
import {
  DEFAULT_SETTINGS,
  INITIAL_ROLES,
  exportSettingsFile,
} from "../utils/settingsUtils";
import { fetchAdminSettings, saveAdminSettings } from "../../../service/adminSettingsApi";

const TABS = [
  { id: "general", label: "ទូទៅ & រូបរាង", icon: Globe },
  { id: "typing", label: "វាយអក្សរ & ប្រកួត", icon: Keyboard },
  { id: "roles", label: "តួនាទី & សិទ្ធិ", icon: ShieldCheck },
  { id: "data", label: "ជូនដំណឹង & ទិន្នន័យ", icon: Bell },
];

export default function SettingsPage({ themeMode, setThemeMode }) {
  const { setLanguage, t } = useLanguage();
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [editingRole, setEditingRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    let active = true;
    fetchAdminSettings()
      .then((data) => {
        if (!active) return;
        const savedSettings = { ...DEFAULT_SETTINGS, ...(data?.settings || {}) };
        const effectiveSettings = {
          ...savedSettings,
          theme: themeMode,
        };
        setSettings(effectiveSettings);
        if (Array.isArray(data?.roles) && data.roles.length) setRoles(data.roles);
        if (savedSettings.language === "km" || savedSettings.language === "en") {
          setLanguage?.(savedSettings.language);
        }
      })
      .catch((error) => {
        if (active) {
          setStatusMsg({
            type: "err",
            text: error.message || "មិនអាចទាញការកំណត់ពី Backend បានទេ។",
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [setLanguage, setThemeMode, themeMode]);

  useEffect(() => {
    if (
      themeMode === "auto" ||
      themeMode === "dark" ||
      themeMode === "light"
    ) {
      setSettings((previous) => ({ ...previous, theme: themeMode }));
    }
  }, [themeMode]);

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    if (
      key === "theme" &&
      (value === "auto" || value === "dark" || value === "light")
    ) {
      setThemeMode?.(value);
    }
    setStatusMsg(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      await saveAdminSettings({ settings, roles });
      setStatusMsg({ type: "ok", text: "បានរក្សាទុកការកំណត់ដោយជោគជ័យ!" });
    } catch (error) {
      setStatusMsg({
        type: "err",
        text: error.message || "មិនអាចរក្សាទុកការកំណត់បានទេ!",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      await saveAdminSettings({ settings: DEFAULT_SETTINGS, roles: INITIAL_ROLES });
      setSettings(DEFAULT_SETTINGS);
      setRoles(INITIAL_ROLES);
      setLanguage?.(DEFAULT_SETTINGS.language);
      setThemeMode?.(DEFAULT_SETTINGS.theme);
      setStatusMsg({ type: "ok", text: "បានត្រឡប់ការកំណត់ទៅលំនាំដើមវិញហើយ។" });
    } catch (error) {
      setStatusMsg({
        type: "err",
        text: error.message || "មិនអាចត្រឡប់ការកំណត់ទៅលំនាំដើមបានទេ។",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveRole = (updated) => {
    setRoles((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    setEditingRole(null);
    setStatusMsg({
      type: "pending",
      text: `បានកែប្រែតួនាទី "${updated.name}"។ ចុច Save Settings ដើម្បីរក្សាទុកទៅ Backend។`,
    });
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6 space-y-6">
        <PageHeader icon={Settings} title={t("ការកំណត់ប្រព័ន្ធ")} />

        {statusMsg && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              statusMsg.type === "ok"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : statusMsg.type === "pending"
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
                  : "border-rose-500/40 bg-rose-500/10 text-rose-300"
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-b border-stone-800 pb-4">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-amber-400 text-amber-950 shadow-sm"
                    : "border border-stone-800 bg-stone-950 text-stone-300 hover:border-stone-700 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {loading && (
          <p role="status" className="text-sm text-stone-400">កំពុងទាញការកំណត់ពី Backend...</p>
        )}

        {activeTab === "general" && (
          <GeneralSettingsCard
            settings={settings}
            onChange={handleChange}
            onLanguageChange={setLanguage}
          />
        )}

        {activeTab === "typing" && (
          <TypingRulesCard settings={settings} onChange={handleChange} />
        )}

        {activeTab === "roles" && (
          <div className="rounded-2xl border border-stone-800 bg-stone-900 p-5 space-y-4">
            <div className="flex items-center gap-2.5 border-b border-stone-800 pb-3">
              <ShieldCheck className="h-5 w-5 text-amber-400" />
              <h3 className="text-base font-bold text-stone-100">
                ៣. តួនាទី និងសិទ្ធិ (Roles &amp; Permissions)
              </h3>
            </div>
            <RolesTable roles={roles} onEdit={setEditingRole} />
          </div>
        )}

        {activeTab === "data" && (
          <NotificationsDataCard
            settings={settings}
            onChange={handleChange}
            onExport={(fmt) => exportSettingsFile({ settings, roles }, fmt)}
          />
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-stone-800 pt-4">
          <button
            type="button"
            disabled={saving || loading}
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-700 bg-stone-950 px-4 py-2.5 text-sm font-semibold text-stone-300 hover:border-stone-500 hover:text-white cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className="h-4 w-4" />
            ត្រឡប់ទៅលំនាំដើម (Reset)
          </button>

          <button
            type="button"
            disabled={saving || loading}
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-amber-950 shadow-md hover:bg-amber-300 disabled:opacity-60 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            {saving ? "កំពុងរក្សាទុក..." : "រក្សាទុកការកំណត់ (Save Settings)"}
          </button>
        </div>
      </div>

      <SettingEditModal
        isOpen={Boolean(editingRole)}
        onClose={() => setEditingRole(null)}
        data={editingRole}
        onSave={handleSaveRole}
      />
    </section>
  );
}
