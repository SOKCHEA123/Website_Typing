import React, { useEffect, useState } from "react";
import { KeyRound, Save, UserRound } from "lucide-react";
import { useLanguage } from "../../translate";
import PageHeader from "../Users/components/ui/PageHeader";
import { changeMyPassword, updateMyProfile } from "../../service/profileApi";

export default function ProfilePage({ user, onUserUpdated }) {
  const { t } = useLanguage();
  const [username, setUsername] = useState(user?.username || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    setUsername(user?.username || "");
    setAvatar(user?.avatar || "");
  }, [user?.username, user?.avatar]);

  async function saveProfile(event) {
    event.preventDefault();
    setSavingProfile(true);
    setStatus(null);
    try {
      const updatedUser = await updateMyProfile({
        username: username.trim(),
        avatar: avatar.trim() || null,
      });
      onUserUpdated?.(updatedUser);
      setStatus({ type: "ok", text: t("បានរក្សាទុក Profile រួចរាល់។") });
    } catch (error) {
      setStatus({ type: "err", text: error.message || t("មិនអាចរក្សាទុក Profile បានទេ។") });
    } finally {
      setSavingProfile(false);
    }
  }

  async function savePassword(event) {
    event.preventDefault();
    setStatus(null);
    if (newPassword !== confirmPassword) {
      setStatus({ type: "err", text: t("ពាក្យសម្ងាត់ថ្មី និងការបញ្ជាក់មិនដូចគ្នាទេ។") });
      return;
    }
    setSavingPassword(true);
    try {
      await changeMyPassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setStatus({ type: "ok", text: t("បានប្ដូរពាក្យសម្ងាត់រួចរាល់។") });
    } catch (error) {
      setStatus({ type: "err", text: error.message || t("មិនអាចប្ដូរពាក្យសម្ងាត់បានទេ។") });
    } finally {
      setSavingPassword(false);
    }
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2.5 text-sm text-stone-100 outline-none focus:border-amber-400";

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
        <PageHeader icon={UserRound} title={t("ប្រវត្តិរូបអ្នកគ្រប់គ្រង")} />
        <p className="mt-3 text-sm text-stone-400">{user?.email}</p>
        {status && (
          <p
            role={status.type === "err" ? "alert" : "status"}
            className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
              status.type === "ok"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : "border-rose-500/30 bg-rose-500/10 text-rose-300"
            }`}
          >
            {status.text}
          </p>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <form onSubmit={saveProfile} className="space-y-4 rounded-xl border border-stone-800 bg-stone-950/50 p-5">
            <h2 className="flex items-center gap-2 font-bold text-stone-100">
              <UserRound className="h-4 w-4 text-amber-400" />
              {t("ព័ត៌មានគណនី")}
            </h2>
            <label className="block text-xs font-medium text-stone-300">
              {t("ឈ្មោះអ្នកប្រើប្រាស់")}
              <input
                required
                minLength={2}
                maxLength={80}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-stone-300">
              {t("URL រូបភាព Profile")}
              <input
                type="url"
                maxLength={500}
                value={avatar}
                onChange={(event) => setAvatar(event.target.value)}
                className={inputClass}
              />
            </label>
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-stone-950 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {savingProfile ? t("កំពុងរក្សាទុក...") : t("រក្សាទុក Profile")}
            </button>
          </form>

          <form onSubmit={savePassword} className="space-y-4 rounded-xl border border-stone-800 bg-stone-950/50 p-5">
            <h2 className="flex items-center gap-2 font-bold text-stone-100">
              <KeyRound className="h-4 w-4 text-amber-400" />
              {t("ប្ដូរពាក្យសម្ងាត់")}
            </h2>
            <label className="block text-xs font-medium text-stone-300">
              {t("ពាក្យសម្ងាត់បច្ចុប្បន្ន")}
              <input
                type="password"
                autoComplete="current-password"
                required
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-stone-300">
              {t("ពាក្យសម្ងាត់ថ្មី (យ៉ាងតិច ៨ តួ)")}
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                className={inputClass}
              />
            </label>
            <label className="block text-xs font-medium text-stone-300">
              {t("បញ្ជាក់ពាក្យសម្ងាត់ថ្មី")}
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className={inputClass}
              />
            </label>
            <button
              type="submit"
              disabled={savingPassword}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-sm font-bold text-amber-300 disabled:opacity-60"
            >
              <KeyRound className="h-4 w-4" />
              {savingPassword ? t("កំពុងធ្វើបច្ចុប្បន្នភាព...") : t("ប្ដូរពាក្យសម្ងាត់")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
