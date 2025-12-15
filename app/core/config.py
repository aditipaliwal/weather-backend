from pydantic import Field, field_validator
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Weather API"
    api_version: str = "1.0.0"
    openweather_api_key: str | None = Field(
        default=None,
        description="API key for OpenWeatherMap",
    )
    openweather_base_url: str = "https://api.openweathermap.org/data/2.5"
    units: str = "metric"
    request_timeout: float = 10.0
    cors_allow_origins: list[str] = Field(
        default_factory=lambda: ["http://localhost:3000"],
        description="Allowed CORS origins for the API",
    )

    @field_validator("cors_allow_origins", mode="before")
    @classmethod
    def parse_origins(cls, value: str | list[str]) -> list[str]:
        """
        Support comma-separated env values like "http://a.com,http://b.com".
        """
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
