export function normalizeCategory(category = {}) {
  const lessonCount = Number(category.lesson_count ?? category.lessonCount ?? 0);

  return {
    ...category,
    name: String(category.name ?? "").trim(),
    slug: String(category.slug ?? ""),
    description: String(category.description ?? ""),
    lessonCount:
      Number.isFinite(lessonCount) && lessonCount >= 0 ? lessonCount : 0,
  };
}

export function generateSlug(value = "") {
  return String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function filterCategories(categories = [], query = "") {
  const normalizedQuery = String(query).trim().toLowerCase();
  if (!normalizedQuery) return categories;

  return categories.filter((category) =>
    [category.name, category.slug, category.description].some((value) =>
      String(value ?? "").toLowerCase().includes(normalizedQuery)
    )
  );
}