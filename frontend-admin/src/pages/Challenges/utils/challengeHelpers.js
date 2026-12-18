export function normalizeChallenge(raw = {}) {
  return {
    id: raw.id ?? raw._id ?? null,
    title: String(raw.title ?? raw.name ?? "").trim(),
    description: String(raw.description ?? "").trim(),
    passage: String(raw.passage ?? raw.text ?? raw.content ?? ""),
    level: String(raw.level ?? raw.difficulty ?? "medium").toLowerCase(),
    targetWpm: Number(raw.target_wpm ?? raw.targetWpm ?? raw.wpm ?? 40) || 40,
    durationSec:
      Number(raw.duration_sec ?? raw.durationSec ?? raw.duration ?? 60) || 60,
    categoryId: raw.category_id ?? raw.categoryId ?? null,
    categoryName: String(
      raw.category_name ?? raw.categoryName ?? raw.topic_category_name ?? ""
    ).trim(),
    isActive:
      raw.is_active !== undefined
        ? Boolean(raw.is_active)
        : raw.isActive !== undefined
        ? Boolean(raw.isActive)
        : true,
    createdAt: raw.created_at ?? raw.createdAt ?? null,
  };
}

export function filterChallenges(challenges = [], query = "", levelFilter = "all") {
  const q = String(query || "").trim().toLowerCase();
  const normalizedLevel = String(levelFilter || "all").toLowerCase();

  return challenges.filter((item) => {
    const matchesLevel =
      normalizedLevel === "all" ||
      String(item.level || "").toLowerCase() === normalizedLevel;

    if (!matchesLevel) return false;
    if (!q) return true;

    return (
      String(item.title || "").toLowerCase().includes(q) ||
      String(item.description || "").toLowerCase().includes(q) ||
      String(item.passage || "").toLowerCase().includes(q) ||
      String(item.categoryName || "").toLowerCase().includes(q) ||
      String(item.level || "").toLowerCase().includes(q)
    );
  });
}

export function validateChallengePayload(payload = {}) {
  const title = String(payload.title || "").trim();
  const passage = String(payload.passage || "").trim();
  const targetWpm = Number(payload.target_wpm ?? payload.targetWpm ?? 0);
  const durationSec = Number(payload.duration_sec ?? payload.durationSec ?? 0);

  if (!title || !passage) {
    return {
      valid: false,
      message: "សូមបំពេញចំណងជើងវិញ្ញាសា និងអត្ថបទសម្រាប់វាយ។",
    };
  }

  if (!Number.isFinite(targetWpm) || targetWpm <= 0) {
    return {
      valid: false,
      message: "Target WPM ត្រូវតែធំជាង 0។",
    };
  }

  if (!Number.isFinite(durationSec) || durationSec <= 0) {
    return {
      valid: false,
      message: "រយៈពេល (វិនាទី) ត្រូវតែធំជាង 0។",
    };
  }

  return { valid: true, message: "" };
}