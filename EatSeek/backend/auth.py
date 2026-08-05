import hashlib
import json
import os
import secrets
import threading
from typing import Optional

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
USERS_FILE = os.path.join(DATA_DIR, "users.json")

_lock = threading.Lock()
_tokens: dict[str, str] = {} 

def _ensure_data_dir():
    os.makedirs(DATA_DIR, exist_ok=True)


def _load_users() -> dict:
    _ensure_data_dir()
    if not os.path.exists(USERS_FILE):
        return {}
    with open(USERS_FILE, "r") as f:
        return json.load(f)


def _save_users(users: dict):
    _ensure_data_dir()
    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=2)


def _hash_password(password: str, salt: str) -> str:
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 100_000).hex()


def signup(username: str, password: str) -> tuple[bool, str, Optional[str]]:
    """Returns (success, error_message, token)."""
    username = username.strip()
    if not username or not password:
        return False, "Please fill in all fields.", None
    if len(password) < 4:
        return False, "Password must be at least 4 characters.", None
    with _lock:
        users = _load_users()
        if username in users:
            return False, "That username is already taken.", None
        salt = secrets.token_hex(16)
        users[username] = {"salt": salt, "hash": _hash_password(password, salt)}
        _save_users(users)
    token = secrets.token_hex(32)
    _tokens[token] = username
    return True, "", token


def login(username: str, password: str) -> Optional[str]:
    username = username.strip()
    with _lock:
        users = _load_users()
    user = users.get(username)
    if not user:
        return None
    if _hash_password(password, user["salt"]) != user["hash"]:
        return None
    token = secrets.token_hex(32)
    _tokens[token] = username
    return token


def username_for_token(token: str) -> Optional[str]:
    return _tokens.get(token)


def logout(token: str):
    _tokens.pop(token, None)
