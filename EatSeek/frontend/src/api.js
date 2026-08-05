const TOKEN_KEY = 'eatseek_token';

function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export function jacIsLoggedIn() {
  return !!getToken();
}

async function authedFetch(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return fetch(path, { ...options, headers });
}

export async function jacLogin(username, password) {
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  if (data.token) {
    setToken(data.token);
    return true;
  }
  return false;
}

export async function jacSignup(username, password) {
  const res = await fetch('/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok && data.token) {
    setToken(data.token);
    return { success: true };
  }
  return { success: false, error: data.error || 'Signup failed.' };
}

export function jacLogout() {
  setToken('');
}

const ENDPOINTS = {
  save_and_search: { path: '/api/save_and_search', method: 'POST' },
  load_user_data: { path: '/api/load_user_data', method: 'GET' },
  get_autocomplete: { path: '/api/autocomplete', method: 'GET' },
};

export async function jacSpawn(walkerName, _startNode, args) {
  const cfg = ENDPOINTS[walkerName];
  if (!cfg) return { reports: [] };
  let res;
  if (cfg.method === 'GET') {
    const qs = new URLSearchParams(args || {}).toString();
    res = await authedFetch(cfg.path + (qs ? `?${qs}` : ''));
  } else {
    res = await authedFetch(cfg.path, { method: 'POST', body: JSON.stringify(args || {}) });
  }
  if (!res.ok) return { reports: [] };
  const data = await res.json();
  return { reports: [data] };
}
