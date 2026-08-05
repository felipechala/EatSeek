from math import sqrt
from urllib.request import urlopen
from urllib.parse import urlencode
from json import loads


def geocode_location(location: str, api_key: str) -> dict:
    params = urlencode({"address": location, "key": api_key})
    url = "https://maps.googleapis.com/maps/api/geocode/json?" + params
    resp = loads(urlopen(url).read().decode("utf-8"))
    if resp.get("status") == "OK":
        loc = resp["results"][0]["geometry"]["location"]
        return {"lat": loc["lat"], "lng": loc["lng"]}
    return {"error": resp.get("status", "UNKNOWN") + ": " + resp.get("error_message", "no details")}


def fetch_nearby_stores(lat: float, lng: float, radius_meters: int, api_key: str) -> list:
    params = urlencode({
        "location": str(lat) + "," + str(lng),
        "radius": str(radius_meters),
        "type": "grocery_or_supermarket",
        "key": api_key,
    })
    url = "https://maps.googleapis.com/maps/api/place/nearbysearch/json?" + params
    resp = loads(urlopen(url).read().decode("utf-8"))
    stores = []
    if resp.get("status") == "OK":
        for place in resp["results"]:
            slat = place["geometry"]["location"]["lat"]
            slng = place["geometry"]["location"]["lng"]
            dlat = (slat - lat) * 69.0
            dlng = (slng - lng) * 69.0 * 0.7854
            dist = round(sqrt(dlat * dlat + dlng * dlng), 2)
            stores.append({
                "name": place.get("name", ""),
                "address": place.get("vicinity", ""),
                "distance_miles": dist,
                "lat": slat,
                "lng": slng,
                "rating": place.get("rating", None),
                "types": place.get("types", []),
                "open_now": place.get("opening_hours", {}).get("open_now", None),
            })
    return stores


def autocomplete_location(query: str, api_key: str) -> list:
    if not api_key or len(query) < 3:
        return []
    params = urlencode({"input": query, "types": "geocode", "key": api_key})
    url = "https://maps.googleapis.com/maps/api/place/autocomplete/json?" + params
    resp = loads(urlopen(url).read().decode("utf-8"))
    if resp.get("status") == "OK":
        return [p.get("description", "") for p in resp.get("predictions", [])[:5]]
    return []
