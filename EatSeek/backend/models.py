from typing import List, Optional
from pydantic import BaseModel, Field

class Macros(BaseModel):
    calories: int
    protein_g: float
    carbs_g: float
    fat_g: float


class FoodItem(BaseModel):
    name: str
    category: str
    estimated_price: float
    unit: str
    macros_per_100g: Macros
    notes: str = ""


class StoreResult(BaseModel):
    name: str
    address: str
    distance_miles: float
    store_type: str
    hours: str
    items: List[FoodItem] = Field(default_factory=list)


class Ingredient(BaseModel):
    item: str
    quantity: str
    store: str
    estimated_price: float


class Recipe(BaseModel):
    name: str
    description: str
    prep_time_mins: int
    cook_time_mins: int
    servings: int
    estimated_cost: float
    macros_per_serving: Macros
    macro_deviation_pct: float
    budget_deviation_pct: float
    ingredients: List[Ingredient] = Field(default_factory=list)
    instructions: List[str] = Field(default_factory=list)
    tags: List[str] = Field(default_factory=list)


class LLMResult(BaseModel):
    stores: List[StoreResult] = Field(default_factory=list)
    recipes: List[Recipe] = Field(default_factory=list)
    summary: str = ""

class SearchRequest(BaseModel):
    location: str
    radius_miles: float
    allergies: List[str] = Field(default_factory=list)
    budget: float
    calories: int
    protein_g: int
    carbs_g: int
    fat_g: int
    macro_flex_pct: int
    conditions: List[str] = Field(default_factory=list)
    restrictions: List[str] = Field(default_factory=list)


class AuthRequest(BaseModel):
    username: str
    password: str
