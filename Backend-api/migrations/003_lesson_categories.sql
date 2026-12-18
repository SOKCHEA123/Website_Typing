CREATE TABLE IF NOT EXISTS lesson_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE lessons
    ADD COLUMN IF NOT EXISTS category_id INTEGER
    REFERENCES lesson_categories(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS ix_lessons_category_id ON lessons(category_id);
