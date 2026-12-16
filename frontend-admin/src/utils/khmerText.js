export function toNFC(text) {
  if (typeof text !== "string") return "";
  return text.normalize("NFC");
}

export function formatDateKh(isoString, language = "km") {
  if (!isoString) return "-";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString(language === "en" ? "en-US" : "km-KH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}