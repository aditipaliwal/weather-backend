from fastapi import APIRouter, Query

from app.schemas.weather import WeatherResponse
from app.services.weather_service import get_weather_for_location

router = APIRouter(prefix="/weather")


@router.get(
    "",
    response_model=WeatherResponse,
    summary="Get weather and air quality for a location",
)
async def get_weather(
    location: str = Query(..., description="City name, e.g. 'London' or 'San Francisco'")
) -> WeatherResponse:
    """
    Returns temperature, humidity, wind speed, AQI, and sunrise/sunset times for the requested location.
    """
    return await get_weather_for_location(location)
