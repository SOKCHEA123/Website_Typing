// Settings/modals/SettingEditModal.jsx
import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function SettingEditModal({ isOpen, onClose, data, onSave }) {
  const [form, setForm] = useState({ name: "", description: "", permissions: "" });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-stone-800 bg-stone-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-stone-100">កែប្រែការកំណត់</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
            onClose();
          }}
          className="mt-4 space-y-4"
        >
          <input
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="ឈ្មោះតួនាទី"
            className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-stone-100"
          />
          <input
            value={form.description || ""}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="ការពិពណ៌នា"
            className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-stone-100"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-stone-400 hover:bg-stone-800"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-stone-950"
            >
              រក្សាទុក
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}