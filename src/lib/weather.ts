import type { RoutePoint, Trail } from '../data/trails';

export type Condition = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm' | 'unknown';
export type Hazard = 'storm' | 'wind' | 'freezing' | 'rain' | 'heat';

export interface DayForecast {
  /** Calendar date at the trail, e.g. 2027-01-01. */
  date: string;
  condition: Condition;
  maxC: number;
  minC: number;
  rainMm: number;
  rainChance: number | null;
  gustKmh: number;
}

export interface Forecast {
  fetchedAt: number;
  utcOffsetSeconds: number;
  now: { condition: Condition; temperatureC: number; feelsLikeC: number; windKmh: number; gustKmh: number };
  days: DayForecast[];
}

const HOUR = 3_600_000;
/** Loaded more recently than this: use it without asking the server again. */
export const FRESH_MS = HOUR / 2;
/** Older than this: current conditions are hidden and the forecast is marked old. */
export const OLD_MS = 3 * HOUR;
/** Older than this: not shown at all. */
export const EXPIRED_MS = 24 * HOUR;

/** Groups WMO weather codes, as used by Open-Meteo. */
export function conditionFromCode(code: number): Condition {
  if (code === 0 || code === 1) return 'clear';
  if (code === 2 || code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (code >= 95 && code <= 99) return 'storm';
  return 'unknown';
}

/** Simple prompts to look closer. They are not official warnings. */
export function hazardsFor(day: DayForecast): Hazard[] {
  const hazards: Hazard[] = [];
  if (day.condition === 'storm') hazards.push('storm');
  if (day.gustKmh >= 50) hazards.push('wind');
  if (day.minC <= 0) hazards.push('freezing');
  if (day.rainMm >= 10) hazards.push('rain');
  if (day.maxC >= 32) hazards.push('heat');
  return hazards;
}

/** Conditions are usually harshest at the top, so that is what we forecast. */
export const forecastPoint = (trail: Trail): RoutePoint =>
  trail.waypoints.reduce((top, point) => (point.elevation > top.elevation ? point : top));

export function forecastUrl(trail: Trail): string {
  const { position, elevation } = forecastPoint(trail);
  const params = new URLSearchParams({
    latitude: String(position[0]),
    longitude: String(position[1]),
    elevation: String(elevation),
    current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m,wind_gusts_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_gusts_10m_max',
    timezone: 'auto',
    forecast_days: '3',
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

type Json = Record<string, unknown>;
const object = (value: unknown): Json => {
  if (!value || typeof value !== 'object') throw new Error('Unexpected weather response');
  return value as Json;
};
/** Missing readings must fail loudly: a gap shown as 0 would look like calm weather. */
const number = (value: unknown): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error('Missing weather value');
  return value;
};

export function parseForecast(json: unknown, fetchedAt: number): Forecast {
  const root = object(json);
  const current = object(root.current);
  const daily = object(root.daily);
  const column = (name: string): unknown[] => {
    const values = daily[name];
    if (!Array.isArray(values)) throw new Error('Unexpected weather response');
    return values;
  };
  const dates = column('time');
  if (dates.length === 0) throw new Error('Empty forecast');
  return {
    fetchedAt,
    utcOffsetSeconds: number(root.utc_offset_seconds),
    now: {
      condition: conditionFromCode(number(current.weather_code)),
      temperatureC: number(current.temperature_2m),
      feelsLikeC: number(current.apparent_temperature),
      windKmh: number(current.wind_speed_10m),
      gustKmh: number(current.wind_gusts_10m),
    },
    days: dates.map((date, i) => {
      const chance = column('precipitation_probability_max')[i];
      return {
        date: String(date),
        condition: conditionFromCode(number(column('weather_code')[i])),
        maxC: number(column('temperature_2m_max')[i]),
        minC: number(column('temperature_2m_min')[i]),
        rainMm: number(column('precipitation_sum')[i]),
        rainChance: typeof chance === 'number' ? chance : null,
        gustKmh: number(column('wind_gusts_10m_max')[i]),
      };
    }),
  };
}

/** Drops days that are already over at the trail; null when nothing usable is left. */
export function usableForecast(forecast: Forecast, now: number): Forecast | null {
  const age = now - forecast.fetchedAt;
  if (age < 0 || age > EXPIRED_MS) return null;
  const today = new Date(now + forecast.utcOffsetSeconds * 1000).toISOString().slice(0, 10);
  const days = forecast.days.filter((day) => day.date >= today);
  return days.length ? { ...forecast, days } : null;
}

const cacheKey = (trail: Trail) => `trailmind:weather:v1:${trail.id}`;

export function readCachedForecast(trail: Trail): Forecast | null {
  try {
    const saved = JSON.parse(localStorage.getItem(cacheKey(trail)) ?? 'null') as Forecast | null;
    return saved && usableForecast(saved, Date.now());
  } catch {
    return null;
  }
}

export async function fetchForecast(trail: Trail, signal: AbortSignal): Promise<Forecast> {
  const response = await fetch(forecastUrl(trail), { signal: AbortSignal.any([signal, AbortSignal.timeout(15_000)]) });
  if (!response.ok) throw new Error(`Weather service answered ${response.status}`);
  const forecast = parseForecast(await response.json(), Date.now());
  try {
    localStorage.setItem(cacheKey(trail), JSON.stringify(forecast));
  } catch {
    // Storage blocked: the forecast still shows, it just won't work offline.
  }
  return forecast;
}
