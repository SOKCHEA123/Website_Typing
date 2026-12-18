// modals/UserFormModal.jsx
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function UserFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  error = "",
  saving = false,
}) {
  const [form, setForm] = useState({ name: "", email: "", role: "staff", password: "" });

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        role: String(initialData.role || "user").toLowerCase(),
        password: "",
      });
    } else {
      setForm({ name: "", email: "", role: "staff", password: "" });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await onSubmit(form);
    if (saved) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-stone-800 bg-stone-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-stone-100">
            {initialData ? "កែប្រែអ្នកប្រើប្រាស់" : "បង្កើតអ្នកប្រើប្រាស់ថ្មី"}
          </h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {error && (
            <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
              {error}
            </p>
          )}
          <div>
            <label className="block text-xs text-stone-400">ឈ្មោះ</label>
            <input
              required
              minLength={2}
              maxLength={80}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-400">អ៊ីមែល</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-stone-100"
            />
          </div>
          <div>
            <label className="block text-xs text-stone-400">តួនាទី</label>
            <select
              value={form.role || "user"}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-stone-100"
            >
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
              <option value="moderator">Moderator</option>
              <option value="viewer">Viewer</option>
              <option value="user">User</option>
            </select>
          </div>
          {!initialData && (
            <div>
              <label className="block text-xs text-stone-400">ពាក្យសម្ងាត់ដំបូង</label>
              <input
                type="password"
                required
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="mt-1 w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-stone-100"
              />
            </div>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-stone-400 hover:bg-stone-800"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-stone-950 hover:bg-amber-400 disabled:opacity-60"
            >
              {saving ? "កំពុងរក្សាទុក..." : "រក្សាទុក"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}