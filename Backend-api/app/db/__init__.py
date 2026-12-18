"""
Auto-sync missing columns for existing tables.
Safe to run on every startup — uses IF NOT EXISTS.
"""
import logging

from sqlalchemy import text
from sqlalchemy.engine import Engine

logger = logging.getLogger(__name__)

# (table, column, sql_type, default_sql)
MIGRATIONS: list[tuple[str, str, str, str | None]] = [
    ("users", "avatar", "VARCHAR(500)", None),
    ("users", "lang",   "VARCHAR(2)",   "'EN'"),
]


def ensure_columns(engine: Engine) -> None:
    """Add any missing columns that exist in models but not in DB."""
    with engine.begin() as conn:
        for table, column, sql_type, default in MIGRATIONS:
            # ពិនិត្យថា column មានឬអត់
            exists = conn.execute(
                text(
                    """
                    SELECT 1
                    FROM information_schema.columns
                    WHERE table_name = :table AND column_name = :column
                    """
                ),
                {"table": table, "column": column},
            ).scalar()

            if exists:
                continue

            default_clause = f" DEFAULT {default}" if default else ""
            sql = f'ALTER TABLE "{table}" ADD COLUMN "{column}" {sql_type}{default_clause}'
            logger.info("Running migration: %s", sql)
            conn.execute(text(sql))

            # បំពេញ default សម្រាប់ row ចាស់ៗ
            if default:
                conn.execute(
                    text(
                        f'UPDATE "{table}" SET "{column}" = {default} '
                        f'WHERE "{column}" IS NULL'
                    )
                )

    logger.info("DB column sync complete.")