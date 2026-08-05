"""FastAPI backend — replaces api.jac / the walker block in main.jac.

Endpoint mapping back to the original Jac walkers:
  walker:priv save_and_search   -> POST /api/save_and_search
  walker:priv load_user_data    -> GET  /api/load_user_data
  walker:pub  get_autocomplete  -> GET  /api/autocomplete
plus /api/signup and /api/login, which Jac's runtime provided for free.
"""

import os

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware

import auth
import storage
from llm_search import generate_items_and_recipes
from models import AuthRequest, SearchRequest
from places import autocomplete_location, fetch_nearby_stores, geocode_location

load_dotenv()

app = FastAPI(title="eatseek API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def current_username(authorization: str = Header(default="")) -> str:
    token = authorization.removeprefix("Bearer ").strip()
    username = auth.username_for_token(token) if token else None
    if not username:
        raise HTTPException(status_code=401, detail="Not authenticated.")
    return username


# ── Auth ─────────────────────────────────────────────────────────────────

@app.post("/api/signup")
def signup(body: AuthRequest):
    ok, error, token = auth.signup(body.username, body.password)
    if not ok:
        return {"success": False, "error": error}
    return {"success": True, "token": token}


@app.post("/api/login")
def login(body: AuthRequest):
    token = auth.login(body.username, body.password)
    if not token:
        raise HTTPException(status_code=401, detail="Invalid username or password.")
    return {"token": token}


# ── Autocomplete ─────────────────────────────────────────────────────────

@app.get("/api/autocomplete")
def get_autocomplete(query: str = ""):
    places_key = os.environ.get("GOOGLE_PLACES_API_KEY", "")
    return autocomplete_location(query, places_key)


# ── Save + search (with per-user cache, mirroring the walker's cache check) ─

@app.post("/api/save_and_search")
def save_and_search(body: SearchRequest, username: str = Depends(current_username)):
    places_key = os.environ.get("GOOGLE_PLACES_API_KEY", "")
    if not places_key:
        return {
            "stores": [], "recipes": [],
            "summary": "Error: GOOGLE_PLACES_API_KEY environment variable is not set.",
        }

    prefs = body.model_dump()

    cached = storage.find_cached(username, prefs)
    if cached:
        result = dict(cached)
        result["maps_api_key"] = places_key
        result["cached"] = True
        return result

    coords = geocode_location(body.location, places_key)
    if not coords or "error" in coords:
        geo_err = coords.get("error", "unknown error") if coords else "no response"
        return {
            "stores": [], "recipes": [],
            "summary": f"Geocoding failed ({geo_err}). Check that the Geocoding API is "
                       f"enabled and billing is active in Google Cloud Console.",
        }

    radius_meters = int(body.radius_miles * 1609.34)
    raw_stores = fetch_nearby_stores(coords["lat"], coords["lng"], radius_meters, places_key)
    if not raw_stores:
        return {
            "stores": [], "recipes": [],
            "summary": f"No grocery stores found within {body.radius_miles} miles. "
                       f"Try increasing your radius.",
        }

    import json
    data = generate_items_and_recipes(
        stores_json=json.dumps(raw_stores),
        allergies=body.allergies,
        budget=body.budget,
        calories=body.calories,
        protein_g=body.protein_g,
        carbs_g=body.carbs_g,
        fat_g=body.fat_g,
        macro_flex_pct=body.macro_flex_pct,
        conditions=body.conditions,
        restrictions=body.restrictions,
    )

    result_data = {
        "stores": [s.model_dump() for s in data.stores],
        "recipes": [r.model_dump() for r in data.recipes],
        "summary": data.summary,
        "center_lat": coords["lat"],
        "center_lng": coords["lng"],
        "radius_miles": body.radius_miles,
        "store_locations": raw_stores,
    }

    storage.save_search(username, prefs, result_data)

    result_data["maps_api_key"] = places_key
    result_data["cached"] = False
    return result_data


# ── Load most recent search for the logged-in user ──────────────────────

@app.get("/api/load_user_data")
def load_user_data(username: str = Depends(current_username)):
    latest = storage.latest_for_user(username)
    if latest is None:
        return {}

    result = {field: latest.get(field) for field in storage.MATCH_FIELDS}

    cached_result = latest.get("cached_result")
    if cached_result:
        places_key = os.environ.get("GOOGLE_PLACES_API_KEY", "")
        result["stores"] = cached_result.get("stores", [])
        result["recipes"] = cached_result.get("recipes", [])
        result["summary"] = cached_result.get("summary", "")
        result["center_lat"] = cached_result.get("center_lat", 0)
        result["center_lng"] = cached_result.get("center_lng", 0)
        result["store_locations"] = cached_result.get("store_locations", [])
        result["maps_api_key"] = places_key

    return result
