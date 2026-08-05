import json
import os

from anthropic import Anthropic

from models import LLMResult

MODEL_NAME = os.environ.get("ANTHROPIC_MODEL", "claude-sonnet-4-6")

_client: Anthropic | None = None


def _get_client() -> Anthropic:
    global _client
    if _client is None:
        _client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))
    return _client


PROMPT_TEMPLATE = """You are given `stores_json`: a JSON list of REAL grocery stores retrieved from the
Google Places API near the user's location. Each store has: name, address,
distance_miles, rating, types, open_now.

Your tasks:
1. For each store, suggest 4-6 specific food items that store realistically carries
   and that fit the user's constraints (see below).
2. Generate 3-5 practical recipes using ingredients from those stores.

HARD CONSTRAINTS — never violate under any circumstances:
  - `allergies`: Never suggest any food containing these allergens.
  - `conditions`: Never suggest foods incompatible with these medical conditions
    (e.g. diabetes -> avoid high-sugar items; celiac -> absolutely no gluten).
  - `restrictions`: Never violate these dietary lifestyles (vegan, halal, kosher, etc.).

SOFT CONSTRAINTS — target values per meal; may deviate by up to `macro_flex_pct`%:
  - calories (kcal), protein_g (g), carbs_g (g), fat_g (g)
  - budget (USD)

For each store, return a StoreResult with these fields:
  name, address, distance_miles (copy exactly from input),
  store_type (derive from the store's types list),
  hours ("Open now" or "Closed" based on open_now),
  items (list of FoodItem).

Each FoodItem: name, category, estimated_price, unit,
  macros_per_100g (Macros: calories, protein_g, carbs_g, fat_g), notes.

Each Recipe: name, description, prep_time_mins, cook_time_mins, servings,
  estimated_cost, macros_per_serving (Macros), macro_deviation_pct,
  budget_deviation_pct, ingredients (list of Ingredient: item, quantity, store,
  estimated_price), instructions (list of str), tags (list of str).

Return a single JSON object with "stores", "recipes", and "summary" fields.
The summary must be ONE short sentence (under 15 words), e.g.
"Generated grocery store recommendations and recipes for the Ann Arbor area."
Do NOT include stats, macro numbers, store names, distances, or dietary details in the summary.

Respond with ONLY the JSON object — no markdown fences, no commentary.

INPUT
-----
stores_json: {stores_json}
allergies: {allergies}
budget: {budget}
calories: {calories}
protein_g: {protein_g}
carbs_g: {carbs_g}
fat_g: {fat_g}
macro_flex_pct: {macro_flex_pct}
conditions: {conditions}
restrictions: {restrictions}
"""


def generate_items_and_recipes(
    stores_json: str,
    allergies: list[str],
    budget: float,
    calories: int,
    protein_g: int,
    carbs_g: int,
    fat_g: int,
    macro_flex_pct: int,
    conditions: list[str],
    restrictions: list[str],
) -> LLMResult:
    prompt = PROMPT_TEMPLATE.format(
        stores_json=stores_json,
        allergies=json.dumps(allergies),
        budget=budget,
        calories=calories,
        protein_g=protein_g,
        carbs_g=carbs_g,
        fat_g=fat_g,
        macro_flex_pct=macro_flex_pct,
        conditions=json.dumps(conditions),
        restrictions=json.dumps(restrictions),
    )

    client = _get_client()
    response = client.messages.create(
        model=MODEL_NAME,
        max_tokens=8000,
        messages=[{"role": "user", "content": prompt}],
    )
    text = "".join(block.text for block in response.content if block.type == "text")
    text = text.strip()
    if text.startswith("```"):
        text = text.split("```")[1]
        if text.startswith("json"):
            text = text[4:]
    data = json.loads(text)
    return LLMResult.model_validate(data)
