# app/services/typing_calc.py
import unicodedata


def normalize_khmer(text: str) -> str:
    return unicodedata.normalize("NFC", text or "")


def compute_typing_metrics(
    target_text: str | None,
    typed_text: str | None,
    duration_seconds: float,
    fallback_wpm: float | None = None,
    fallback_accuracy: float | None = None,
) -> tuple[float, float]:
    """
    គណនា WPM និង Accuracy (%) ពី target_text និង typed_text។
    ប្រសិនបើមិនបានបញ្ជូន text មក នឹងប្រើ fallback_wpm / fallback_accuracy វិញ។
    """
    safe_duration = max(float(duration_seconds or 1.0), 1.0)

    if target_text is not None and typed_text is not None:
        target = normalize_khmer(target_text)
        typed = normalize_khmer(typed_text)

        total_typed = len(typed)
        if total_typed == 0:
            return 0.0, 0.0

        correct_chars = sum(
            1 for i, ch in enumerate(typed) if i < len(target) and ch == target[i]
        )
        accuracy = round((correct_chars / total_typed) * 100.0, 1)

        # Standard typing formula: (correct_chars / 5) / minutes
        minutes = safe_duration / 60.0
        wpm = round((correct_chars / 5.0) / minutes, 1)
        return max(wpm, 0.0), min(max(accuracy, 0.0), 100.0)

    wpm = round(float(fallback_wpm or 0.0), 1)
    accuracy = round(float(fallback_accuracy or 0.0), 1)
    return max(wpm, 0.0), min(max(accuracy, 0.0), 100.0)