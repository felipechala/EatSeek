import json
import os
import threading
from datetime import datetime
from typing import Optional

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
SEARCHES_FILE = os.path.join(DATA_DIR, "searches.json")

_lock = threading.Lock()

MATCH_FIELDS = [
    "location", "radius_miles", "allergies", "budget", "calories",
    "protein_g", "carbs_g", "fat_g", "macro_flex_pct", "conditions", "restrictions",
]


def _ensure_data_dir():
    os.makedirs(DATA_DIR, exist_ok=True)


def _load_all() -> dict:
    _ensure_data_dir()
    if not os.path.exists(SEARCHES_FILE):
        return {}
    with open(SEARCHES_FILE, "r") as f:
        return json.load(f)


def _save_all(data: dict):
    _ensure_data_dir()
    with open(SEARCHES_FILE, "w") as f:
        json.dump(data, f, indent=2)


def find_cached(username: str, prefs: dict) -> Optional[dict]:
    with _lock:
        all_data = _load_all()
    for entry in all_data.get(username, []):
        if all(entry.get(field) == prefs.get(field) for field in MATCH_FIELDS) and entry.get("cached_result"):
            return entry["cached_result"]
    return None


def save_search(username: str, prefs: dict, cached_result: dict):
    entry = dict(prefs)
    entry["cached_result"] = cached_result
    entry["created_at"] = str(datetime.now())
    with _lock:
        all_data = _load_all()
        all_data.setdefault(username, []).append(entry)
        _save_all(all_data)


def latest_for_user(username: str) -> Optional[dict]:
    with _lock:
        all_data = _load_all()
    entries = all_data.get(username, [])
    if not entries:
        return None
    return max(entries, key=lambda e: e.get("created_at", ""))
