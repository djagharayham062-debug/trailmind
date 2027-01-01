import { useState } from 'react';
import { findTrail, trails } from '../data/trails';
import { useI18n } from '../i18n';
import { useAppState } from '../lib/store';
import { WeatherPanel } from './WeatherPanel';

/** Lets the hiker pick a trail; starts on the hike in progress, if any. */
export function TrailWeather() {
  const { t, pick } = useI18n();
  const { hike } = useAppState();
  const [id, setId] = useState(findTrail(hike?.trailId)?.id ?? '');
  const trail = findTrail(id);
  return (
    <div className="stack">
      <label className="field">
        <span>{t.weather.trail}</span>
        <select value={id} onChange={(event) => setId(event.target.value)}>
          <option value="">{t.weather.choose}</option>
          {trails.map((item) => <option key={item.id} value={item.id}>{pick(item.name)}</option>)}
        </select>
      </label>
      {trail && <WeatherPanel key={trail.id} trail={trail} />}
    </div>
  );
}
