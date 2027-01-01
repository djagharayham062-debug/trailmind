import { useCallback, useEffect, useState } from 'react';
import type { Trail } from '../data/trails';
import { fetchForecast, FRESH_MS, readCachedForecast, type Forecast } from '../lib/weather';
import { useOnline } from './useOnline';

/** Forecast for one trail. Mount with `key={trail.id}` when the trail can change. */
export function useWeather(trail: Trail) {
  const online = useOnline();
  const [forecast, setForecast] = useState<Forecast | null>(() => readCachedForecast(trail));
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);

  // Runs again when the connection returns or the hiker retries.
  useEffect(() => {
    const cached = readCachedForecast(trail);
    if (cached && Date.now() - cached.fetchedAt < FRESH_MS) {
      setForecast(cached);
      setStatus('ready');
      return;
    }
    if (!online) return setStatus('failed');
    const controller = new AbortController();
    setStatus('loading');
    fetchForecast(trail, controller.signal).then(
      (result) => {
        if (controller.signal.aborted) return;
        setForecast(result);
        setStatus('ready');
      },
      () => {
        if (!controller.signal.aborted) setStatus('failed');
      },
    );
    return () => controller.abort();
  }, [trail, online, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { forecast, status, retry };
}
