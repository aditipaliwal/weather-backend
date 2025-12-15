from datetime import datetime

from pydantic import BaseModel


class WeatherResponse(BaseModel):
    location: str
    temperature_c: float
    humidity_pct: int
    wind_speed_mps: float
    air_quality_index: int
    sunrise: datetime
    sunset: datetime | None = None
