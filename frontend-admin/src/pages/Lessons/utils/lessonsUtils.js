// Lessons/utils/lessonsUtils.js
export const INITIAL_FORM = {
  title: "",
  level: "Beginner",
  category: "paragraph",
  category_id: null,
  target_wpm: 30,
  duration_seconds: 60,
  content_text: "",
  is_challenge: false,
};

export const LESSON_TYPE_TABS = [
  { id: "all", labelKey: "ទាំងអស់" },
  { id: "practice", labelKey: "ហ្វឹកហាត់" },
  { id: "challenge", labelKey: "ប្រកួត (Arena)" },
];