import { describe, expect, it } from 'vitest';
import { findTrail } from '../data/trails';
import { conditionFromCode, forecastUrl, hazardsFor, parseForecast, usableForecast } from './weather';

const sample = () => ({
  utc_offset_seconds: 3600,
  current: { temperature_2m: -4.2, apparent_temperature: -11, weather_code: 73, wind_speed_10m: 30, wind_gusts_10m: 62 },
  daily: {
    time: ['2027-01-01', '2027-01-02', '2027-01-03'],
    weather_code: [73, 95, 0],
    temperature_2m_max: [-2, 1, 4],
    temperature_2m_min: [-9, -6, 1],
    precipitation_sum: [12, 3, 0],
    precipitation_probability_max: [90, null, 0],
    wind_gusts_10m_max: [70, 40, 20],
  },
});
const at = (iso: string) => Date.parse(iso);

describe('weather', () => {
  it('asks for the highest point of the trail', () => {
    const url = new URL(forecastUrl(findTrail('toubkal')!));
    expect(url.searchParams.get('elevation')).toBe('4167');
    expect(url.searchParams.get('latitude')).toBe('31.0597');
  });
  it('groups weather codes, without guessing unknown ones', () => {
    expect([0, 3, 45, 61, 66, 75, 81, 86, 95, 42].map(conditionFromCode)).toEqual(
      ['clear', 'cloudy', 'fog', 'rain', 'rain', 'snow', 'rain', 'snow', 'storm', 'unknown'],
    );
  });
  it('flags hazards', () => {
    const { days } = parseForecast(sample(), 0);
    expect(days.map(hazardsFor)).toEqual([['wind', 'freezing', 'rain'], ['storm', 'freezing'], []]);
    expect(days[1]!.rainChance).toBeNull();
  });
  it('rejects missing values instead of treating them as zero', () => {
    const broken = sample();
    (broken.current as Record<string, unknown>).wind_gusts_10m = null;
    expect(() => parseForecast(broken, 0)).toThrow();
    expect(() => parseForecast({ error: true }, 0)).toThrow();
  });
  it('drops past days by the trail’s own date, and expires after 24 hours', () => {
    const forecast = parseForecast(sample(), at('2027-01-01T12:00:00Z'));
    expect(usableForecast(forecast, at('2027-01-01T22:59:00Z'))!.days).toHaveLength(3);
    expect(usableForecast(forecast, at('2027-01-01T23:01:00Z'))!.days).toHaveLength(2);
    expect(usableForecast(forecast, at('2027-01-02T12:01:00Z'))).toBeNull();
  });
});
