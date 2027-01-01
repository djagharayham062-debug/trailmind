import { Cloud, CloudFog, CloudLightning, CloudOff, CloudRain, CloudSnow, HelpCircle, LoaderCircle, Sun, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { Trail } from '../data/trails';
import { useNow } from '../hooks/useNow';
import { useWeather } from '../hooks/useWeather';
import { useI18n } from '../i18n';
import { forecastPoint, hazardsFor, OLD_MS, usableForecast, type Condition } from '../lib/weather';
import { Notice } from './Notice';

const icons: Record<Condition, LucideIcon> = {
  clear: Sun, cloudy: Cloud, fog: CloudFog, rain: CloudRain, snow: CloudSnow, storm: CloudLightning, unknown: HelpCircle,
};

export function WeatherPanel({ trail }: { trail: Trail }) {
  const { t, pick, metres, celsius, speed, percent, millimetres, day, ago } = useI18n();
  const { forecast: loaded, status, retry } = useWeather(trail);
  const now = useNow(30_000);
  // Checked on every tick, so a page left open stops showing days gone by.
  const forecast = loaded && usableForecast(loaded, Math.max(now, loaded.fetchedAt));
  const point = forecastPoint(trail);

  const retryButton = <button type="button" className="button small" onClick={retry}>{t.map.relocate}</button>;
  const official = (
    <p className="small-text">
      {t.weather.official} <a href="https://severeweather.wmo.int/" target="_blank" rel="noreferrer">{t.safety.weatherLink}</a>
    </p>
  );

  if (!forecast) {
    return (
      <div className="stack">
        {status === 'failed'
          ? <Notice icon={CloudOff} tone="warn"><strong>{t.weather.none}</strong><p>{t.weather.noneBody}</p>{retryButton}</Notice>
          : <Notice icon={LoaderCircle}>{t.weather.loading}</Notice>}
        {official}
      </div>
    );
  }

  const age = Math.max(0, now - forecast.fetchedAt);
  const isOld = age > OLD_MS;
  const NowIcon = icons[forecast.now.condition];

  return (
    <div className="stack">
      <p className="muted">{t.weather.at} {pick(point.name)}{t.weather.comma}{metres(point.elevation)}</p>

      {(isOld || status === 'failed') && (
        <Notice icon={CloudOff} tone="warn"><p>{isOld ? t.weather.old : t.weather.notUpdated}</p>{status === 'failed' && retryButton}</Notice>
      )}

      {!isOld && (
        <div className="weather-now">
          <NowIcon aria-hidden size={44} />
          <div>
            <strong>{celsius(forecast.now.temperatureC)}</strong>
            <span>{t.weather.conditions[forecast.now.condition]}</span>
          </div>
          <dl>
            <div><dt>{t.weather.feels}</dt><dd>{celsius(forecast.now.feelsLikeC)}</dd></div>
            <div><dt>{t.weather.wind}</dt><dd>{speed(forecast.now.windKmh)}</dd></div>
            <div><dt>{t.weather.gusts}</dt><dd>{speed(forecast.now.gustKmh)}</dd></div>
          </dl>
        </div>
      )}

      <ul className="days">
        {forecast.days.map((item) => {
          const Icon = icons[item.condition];
          const hazards = hazardsFor(item);
          return (
            <li key={item.date}>
              <div className="day-main">
                <Icon aria-hidden size={26} />
                <span><strong>{day(item.date)}</strong><small>{t.weather.conditions[item.condition]}</small></span>
                <span className="temps" aria-label={`${t.weather.high} ${celsius(item.maxC)}, ${t.weather.low} ${celsius(item.minC)}`}>
                  <strong>{celsius(item.maxC)}</strong> <span className="muted">{celsius(item.minC)}</span>
                </span>
              </div>
              <p className="muted small-text">
                {t.weather.rain} {item.rainChance === null ? '' : `${percent(item.rainChance)}${t.weather.comma}`}{millimetres(item.rainMm)} · {t.weather.gusts} {speed(item.gustKmh)}
              </p>
              {hazards.length > 0 && (
                <p className="hazards"><TriangleAlert aria-hidden size={18} />{hazards.map((hazard) => t.weather.hazards[hazard]).join(' · ')}</p>
              )}
            </li>
          );
        })}
      </ul>

      {official}
      <p className="muted small-text">
        {t.weather.loaded} {ago(Math.floor(age / 1000))} · <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">{t.weather.credit}</a>
      </p>
    </div>
  );
}
