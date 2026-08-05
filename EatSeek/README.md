# eatseek — translated from Jac to Python + React

This is an automated + hand-finished translation of the original Jac project
(`main.jac`, `api.jac`, `models.jac`, `llm_search.jac`, `app.jac`) into a
plain **Python (FastAPI) backend** and a **React (Vite) frontend**.

`main.jac` was the actual entry point (per `jac.toml`) and contained a full
copy of the backend logic plus the current client UI (a multi-step wizard
with auth, autocomplete, and a map). `api.jac` / `models.jac` /
`llm_search.jac` were a modular breakdown of the same backend logic, and
`app.jac` was an earlier, simpler single-page UI superseded by `main.jac`'s
client component. This translation is based on `main.jac` as the source of
truth.

## Structure

```
backend/
  models.py       Pydantic models (was models.jac / the `obj` types in main.jac)
  places.py        Google Places/Geocoding helpers (was the plain `def`s in main.jac)
  llm_search.py    LLM call replacing byllm (was llm_search.jac / generate_items_and_recipes)
  auth.py          Username/password + bearer tokens (Jac's runtime did this for free)
  storage.py       Per-user search cache (replaces the Jac graph: root() ++> UserPreferences ++> SearchResult)
  api.py           FastAPI routes (was api.jac's walkers: save_and_search, load_user_data, get_autocomplete)
  main.py          uvicorn entrypoint
  requirements.txt
  .env.example

frontend/
  src/App.jsx      The converted client component (was the `cl { def:pub app() }` block in main.jac)
  src/api.js       Replaces Jac's built-in "@jac/runtime" (jacLogin/jacSignup/jacLogout/jacSpawn) with fetch() calls
  src/main.jsx, index.html, vite.config.js, package.json
```

## Running it

**Backend**
```
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill in ANTHROPIC_API_KEY and GOOGLE_PLACES_API_KEY
python main.py         # serves http://localhost:8000
```

**Frontend**
```
cd frontend
npm install
npm run dev             # serves http://localhost:5173, proxies /api to :8000
```

Both `npm run build` (Vite) and byte-compiling every backend `.py` file were
verified to succeed while producing this translation.

## Notes / limitations of this translation

- **Auth & per-user storage are new code.** Jac's runtime handled accounts
  and per-user graph scoping automatically; there was no equivalent Python
  to port, so `auth.py` (PBKDF2-hashed passwords + bearer tokens) and
  `storage.py` (a JSON file standing in for the Jac graph) are simple,
  functional implementations rather than a line-for-line port. Swap in a
  real database/auth provider for production use.
- **The LLM call is now an explicit prompt-and-parse.** `byllm`'s automatic
  typed extraction was replaced with a direct Anthropic API call that asks
  for JSON and validates it against the same `LLMResult` shape.
- **Google Maps rendering** still uses the original approach (a
  self-contained `<iframe srcdoc>` built from a string, since the Maps JS
  API's `new google.maps.Map(...)` doesn't play well with some in-browser
  transpilers) — this was carried over unchanged from `main.jac`.
- The frontend conversion (Jac's `cl { }` client DSL → real JSX) was done
  with an automated source-to-source converter plus manual fixes, then
  verified to parse (Babel) and build (`vite build`) cleanly. It has not
  been exhaustively tested for runtime behavior, so please sanity check
  each step of the flow (signup → form → search → results) as you would
  after any large refactor.
