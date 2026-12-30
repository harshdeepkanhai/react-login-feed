import time

MAX_FAILURES = 5
WINDOW_SECONDS = 15 * 60

# (ip, username) -> times of recent wrong passwords
failures: dict[tuple[str, str], list[float]] = {}


def is_blocked(key: tuple[str, str]) -> bool:
    cutoff = time.monotonic() - WINDOW_SECONDS
    recent = [moment for moment in failures.pop(key, []) if moment > cutoff]
    if recent:
        failures[key] = recent
    return len(recent) >= MAX_FAILURES


def record_failure(key: tuple[str, str]) -> None:
    failures.setdefault(key, []).append(time.monotonic())