const SETTINGS_STORAGE_KEY = "khmer_typing_admin_settings_v1";

export const DEFAULT_SETTINGS = {
  language: "km",
  theme: "dark",
  timeFormat: "24h",
  timezone: "Asia/Phnom_Penh",
  defaultTargetWpm: 35,
  defaultTargetAccuracy: 90,
  defaultDuration: 60,
  passingAccuracy: 80,
  showKeyboardGuide: true,
  errorMode: "strict", // "strict" | "forgiving"
  notifyNewRecord: true,
  notifyNewReport: true,
};

export const INITIAL_ROLES = [
  {
    id: "admin",
    name: "Admin",
    description: "គ្រប់គ្រងប្រព័ន្ធទាំងមូល",
    permissions: ["គ្រប់គ្រងមេរៀន", "លុបលទ្ធផល", "មើលរបាយការណ៍", "គ្រប់គ្រងអ្នកប្រើប្រាស់"],
  },
  {
    id: "moderator",
    name: "Moderator / Teacher",
    description: "គ្រប់គ្រងមេរៀន និងមើលរបាយការណ៍",
    permissions: ["គ្រប់គ្រងមេរៀន", "មើលរបាយការណ៍"],
  },
  {
    id: "user",
    name: "User / Player",
    description: "ហ្វឹកហាត់ និងប្រកួតប្រជែង",
    permissions: ["ហ្វឹកហាត់វាយអក្សរ", "មើលតារាងពិន្ទុ"],
  },
];

export function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

export function resetSettings() {
  window.localStorage.removeItem(SETTINGS_STORAGE_KEY);
  return { ...DEFAULT_SETTINGS };
}

export function exportSettingsFile(data, format = "json") {
  const isCsv = format === "csv";
  const content = isCsv
    ? ["Key,Value", ...Object.entries(data).map(([k, v]) => `${k},${JSON.stringify(v)}`)].join("\n")
    : JSON.stringify(data, null, 2);
  const blob = new Blob([content], { type: isCsv ? "text/csv;charset=utf-8;" : "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `khmer-typing-backup.${format}`;
  a.click();
  URL.revokeObjectURL(url);
}
