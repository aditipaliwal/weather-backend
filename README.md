# Weather Backend

Simple FastAPI service that exposes a single GET endpoint to fetch current weather and air quality for a location using OpenWeatherMap.

Project layout follows a common FastAPI structure with `app/` containing `main.py`, versioned routers under `app/api/v1/`, request/response schemas in `app/schemas/`, and integration logic in `app/services/`.

## Setup

1. Create an API key at [OpenWeatherMap](https://openweathermap.org/api) and export it:
   ```bash
   export OPENWEATHER_API_KEY=your_key_here
   ```
2. Install dependencies (preferably in a virtualenv):
   ```bash
   pip install -r requirements.txt
   ```

## Run

Start the API with uvicorn:
```bash
uvicorn app.main:app --reload
```

The Swagger UI is available at `http://127.0.0.1:8000/docs`.

### CORS

- Requests from `http://localhost:3000` (the Next.js frontend) are allowed by default.
- To allow additional origins, set `CORS_ALLOW_ORIGINS` (comma-separated) in your environment, e.g.:
  ```bash
  export CORS_ALLOW_ORIGINS="http://localhost:3000,http://localhost:4173"
  ```

### Endpoint

- `GET /api/v1/weather?location=City Name`  
  Returns temperature (C), humidity, wind speed (m/s), AQI (1-5), and sunrise/sunset times (UTC).
