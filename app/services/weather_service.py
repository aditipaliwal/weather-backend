import os
from datetime import datetime, timezone
from typing import Any, Dict

import httpx
from fastapi import HTTPException

from app.core.config import settings
from app.schemas.weather import WeatherResponse


def _get_api_key() -> str:
    api_key = settings.openweather_api_key or os.getenv("OPENWEATHER_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Missing OPENWEATHER_API_KEY environment variable. "
            "Create one at https://openweathermap.org/api and set it before calling the API.",
        )
    return api_key


async def _fetch_current_weather(
    client: httpx.AsyncClient, location: str, api_key: str
) -> Dict[str, Any]:
    response = await client.get(
        f"{settings.openweather_base_url}/weather",
        params={"q": location, "appid": api_key, "units": settings.units},
    )
    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="Location not found.")
    if response.status_code >= 400:
        raise HTTPException(
            status_code=response.status_code,
            detail="Weather service returned an error.",
        )
    return response.json()


async def _fetch_air_quality(
    client: httpx.AsyncClient, lat: float, lon: float, api_key: str
) -> int:
    response = await client.get(
        f"{settings.openweather_base_url}/air_pollution",
        params={"lat": lat, "lon": lon, "appid": api_key},
    )
    if response.status_code >= 400:
        raise HTTPException(
            status_code=response.status_code,
            detail="Air quality data unavailable for this location.",
        )
    data = response.json()
    try:
        return int(data["list"][0]["main"]["aqi"])
    except (KeyError, IndexError, TypeError, ValueError) as exc:
        raise HTTPException(
            status_code=502,
            detail="Unexpected response from air quality service.",
        ) from exc


async def get_weather_for_location(location: str) -> WeatherResponse:
    api_key = _get_api_key()
    try:
        async with httpx.AsyncClient(timeout=settings.request_timeout) as client:
            weather = await _fetch_current_weather(client, location, api_key)
            coords = weather.get("coord", {})
            lat, lon = coords.get("lat"), coords.get("lon")
            if lat is None or lon is None:
                raise HTTPException(
                    status_code=502, detail="Weather response missing coordinates."
                )

            air_quality_index = await _fetch_air_quality(client, lat, lon, api_key)
    except httpx.HTTPError as exc:
        raise HTTPException(
            status_code=502, detail=f"Failed to reach weather service: {exc}"
        ) from exc

    try:
        return WeatherResponse(
            location=weather.get("name") or location,
            temperature_c=float(weather["main"]["temp"]),
            humidity_pct=int(weather["main"]["humidity"]),
            wind_speed_mps=float(weather["wind"]["speed"]),
            air_quality_index=air_quality_index,
            sunrise=datetime.fromtimestamp(
                int(weather["sys"]["sunrise"]), tz=timezone.utc
            ),
            sunset=datetime.fromtimestamp(
                int(weather["sys"]["sunset"]), tz=timezone.utc
            ),
        )
    except (KeyError, TypeError, ValueError) as exc:
        raise HTTPException(
            status_code=502, detail="Unexpected response from weather service."
        ) from exc
