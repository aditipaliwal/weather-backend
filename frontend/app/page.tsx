"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AqiIcon, HumidityIcon, SkyIcon, TemperatureIcon, WindIcon } from "@/components/weather-icon";
import { Loader2, MapPin, Search, Sparkles, Thermometer } from "lucide-react";

type WeatherResponse = {
  location: string;
  temperature_c: number;
  humidity_pct: number;
  wind_speed_mps: number;
  air_quality_index: number;
  sunrise: string;
  sunset: string | null;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export default function Page() {
  const [location, setLocation] = useState("San Francisco");
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const accent = useMemo(() => {
    if (!data) return "from-sky-400 to-indigo-500";
    if (data.temperature_c < 0) return "from-sky-500 to-blue-600";
    if (data.temperature_c < 16) return "from-emerald-300 to-sky-500";
    if (data.temperature_c < 28) return "from-amber-300 to-orange-500";
    return "from-rose-500 to-orange-500";
  }, [data]);

  useEffect(() => {
    fetchWeather("San Francisco");
  }, []);

  async function fetchWeather(city: string) {
    setLoading(true);
    setError(null);
    try {
      const url = `${API_BASE}/api/v1/weather?location=${encodeURIComponent(city)}`;
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const json: WeatherResponse = await res.json();
      setData(json);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load weather";
      setError(message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  const headline = data ? data.location : "Loading city...";
  const sunInfo =
    data && data.sunset
      ? `Sunrise ${formatTime(data.sunrise)} · Sunset ${formatTime(data.sunset)}`
      : data
      ? `Sunrise ${formatTime(data.sunrise)}`
      : null;

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-10 md:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br opacity-70" />
          <div className="absolute inset-0 bg-mesh-1" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/30 to-white/10" />

          <div className="relative z-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
            <div className="flex flex-col gap-4">
              <Badge variant="soft" className="w-fit border border-white/40 bg-white/60 text-slate-700">
                Skyline Weather
              </Badge>
              <div className="flex items-center gap-3 text-slate-900">
                <MapPin className="h-5 w-5 opacity-70" />
                <h1 className="text-3xl font-semibold sm:text-4xl">{headline}</h1>
              </div>
              <p className="max-w-xl text-base text-slate-700">
                Real-time weather, wind, and air quality with expressive visuals inspired by Google Weather, powered by
                your FastAPI backend.
              </p>
              <form
                className="glass-panel flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center"
                onSubmit={(e) => {
                  e.preventDefault();
                  fetchWeather(location.trim() || "San Francisco");
                }}
              >
                <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 shadow-sm">
                  <Search className="h-4 w-4 text-slate-500" />
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search city or region..."
                    className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:translate-y-[-1px] hover:shadow-xl active:translate-y-0"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Fetching
                    </>
                  ) : (
                    "Get weather"
                  )}
                </button>
              </form>
              {error && <p className="text-sm text-rose-600">{error}</p>}
              {sunInfo && <p className="text-sm text-slate-600">{sunInfo}</p>}
            </div>

            <div className="flex flex-col items-end justify-between gap-4">
              <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-float sm:p-7">
                <div className={`absolute inset-0 blur-3xl bg-gradient-to-br ${accent} opacity-80`} />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.2em] text-white/70">Now</p>
                    <div className="flex items-end gap-2">
                      <span className="text-5xl font-semibold drop-shadow-sm">
                        {data ? Math.round(data.temperature_c) : "--"}
                      </span>
                      <span className="text-lg text-white/80">°C</span>
                    </div>
                    <p className="text-sm text-white/80">
                      Feels {data ? describeTemperature(data.temperature_c) : "like ..."}
                    </p>
                  </div>
                  <TemperatureIcon value={data?.temperature_c ?? 18} />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white/80">
                  <div className="flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-2">
                    <HumidityIcon size="sm" />
                    <span>Humidity {data ? `${data.humidity_pct}%` : "--"}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-2">
                    <WindIcon size="sm" />
                    <span>Wind {data ? `${data.wind_speed_mps.toFixed(1)} m/s` : "--"}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm text-slate-700 shadow">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Dynamic icons shift with temperature and air quality.</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="relative overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div>
              <Badge variant="soft" className="mb-2 border border-white/60 bg-white/80 text-slate-700">
                Air Quality
              </Badge>
              <CardTitle>Breathability index</CardTitle>
              <p className="text-sm text-slate-500">AQI reading and safety guidance</p>
            </div>
            {data && <AqiIcon value={data.air_quality_index} />}
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-baseline gap-2 text-4xl font-semibold text-slate-900">
              {data ? data.air_quality_index : "--"}
              <span className="text-base font-medium text-slate-500">{data ? describeAqi(data.air_quality_index) : ""}</span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`absolute left-0 top-0 h-full bg-gradient-to-r ${aqiGradient(data?.air_quality_index ?? 0)}`}
                style={{ width: `${aqiWidth(data?.air_quality_index ?? 0)}%` }}
              />
            </div>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• {aqiTip(data?.air_quality_index ?? 0)}</li>
              <li>• Wind and humidity readings stay alongside AQI for context.</li>
              {sunInfo && <li>• {sunInfo}</li>}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Card className="relative overflow-hidden">
          <CardHeader className="flex items-center justify-between pb-3">
            <CardTitle>Humidity</CardTitle>
            <HumidityIcon />
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold text-slate-900">
              {data ? `${data.humidity_pct}%` : "--"}
              <span className="ml-2 text-sm text-slate-500">Comfort zone 40-60%</span>
            </p>
            <p className="text-sm text-slate-600">{humidityBlurb(data?.humidity_pct)}</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardHeader className="flex items-center justify-between pb-3">
            <CardTitle>Wind</CardTitle>
            <WindIcon />
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold text-slate-900">
              {data ? `${data.wind_speed_mps.toFixed(1)} m/s` : "--"}
              <span className="ml-2 text-sm text-slate-500">Feels cooler when breezy</span>
            </p>
            <p className="text-sm text-slate-600">{windBlurb(data?.wind_speed_mps)}</p>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardHeader className="flex items-center justify-between pb-3">
            <CardTitle>Sky moments</CardTitle>
            <SkyIcon variant={data?.sunset ? "sunset" : "sunrise"} />
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 text-slate-800">
              <SkyIcon variant="sunrise" size="sm" />
              <div className="flex flex-col">
                <span className="text-sm text-slate-500">Sunrise</span>
                <span className="font-semibold">{data ? formatTime(data.sunrise) : "--"}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-800">
              <SkyIcon variant="sunset" size="sm" />
              <div className="flex flex-col">
                <span className="text-sm text-slate-500">Sunset</span>
                <span className="font-semibold">{data?.sunset ? formatTime(data.sunset) : "—"}</span>
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Times are shown in local time for the city returned by the API. Sunset is optional and will hide when the API
              omits it.
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

function formatTime(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function describeTemperature(temp: number) {
  if (temp <= 0) return "Freezing layers recommended";
  if (temp < 12) return "Cool and crisp";
  if (temp < 22) return "Comfortably mild";
  if (temp < 30) return "Warm outdoors";
  return "Hot—stay hydrated";
}

function describeAqi(aqi: number) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy (Sensitive)";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
}

function aqiGradient(aqi: number) {
  if (aqi <= 50) return "from-emerald-400 to-teal-500";
  if (aqi <= 100) return "from-amber-300 to-amber-500";
  if (aqi <= 200) return "from-orange-500 to-rose-500";
  return "from-slate-800 to-slate-900";
}

function aqiWidth(aqi: number) {
  const clamped = Math.max(0, Math.min(aqi, 400));
  return Math.min(100, (clamped / 300) * 100);
}

function aqiTip(aqi: number) {
  if (aqi <= 50) return "Air is clean — open windows and go for a walk.";
  if (aqi <= 100) return "Moderate — consider limiting outdoor time for sensitive groups.";
  if (aqi <= 200) return "Unhealthy — use masks outside and keep indoor air filtered.";
  return "Hazardous — stay indoors, seal windows, and run filtration.";
}

function humidityBlurb(humidity?: number) {
  if (humidity === undefined) return "Humidity will appear once the API returns data.";
  if (humidity < 30) return "Air is dry; consider a humidifier.";
  if (humidity <= 60) return "Comfort zone for most people.";
  return "Muggy conditions — ventilation helps.";
}

function windBlurb(wind?: number) {
  if (wind === undefined) return "Wind speed updates with each lookup.";
  if (wind < 2) return "Calm winds — air may feel warmer.";
  if (wind < 6) return "Light breeze — comfortable for most.";
  if (wind < 12) return "Noticeable wind — can cool you down.";
  return "Strong gusts — secure loose items.";
}
