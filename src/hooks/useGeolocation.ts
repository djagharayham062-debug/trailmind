import { useCallback, useEffect, useRef, useState } from 'react';
import type { LatLng } from '../data/trails';

export type GpsStatus =
  | 'idle' // not asked yet
  | 'locating' // waiting for the permission prompt or first fix
  | 'active' // receiving positions
  | 'lost' // had a position, then the signal failed
  | 'denied'
  | 'unavailable' // no signal, or location is switched off
  | 'insecure' // page is not HTTPS, so the browser blocks GPS
  | 'unsupported';

export interface GpsFix {
  position: LatLng;
  accuracyM: number;
  timestamp: number;
}

/** Follows the device position after `start` is called; stops on unmount. */
export function useGeolocation() {
  const [status, setStatus] = useState<GpsStatus>('idle');
  const [fix, setFix] = useState<GpsFix | null>(null);
  const watchId = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    watchId.current = null;
  }, []);

  const start = useCallback(() => {
    if (!window.isSecureContext) return setStatus('insecure');
    if (!('geolocation' in navigator)) return setStatus('unsupported');
    stop();
    setStatus('locating');
    watchId.current = navigator.geolocation.watchPosition(
      ({ coords, timestamp }) => {
        setFix({ position: [coords.latitude, coords.longitude], accuracyM: coords.accuracy, timestamp });
        setStatus('active');
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          stop();
          setFix(null);
          setStatus('denied');
        } else {
          // Keep watching: the signal may come back.
          setStatus((current) => (current === 'active' || current === 'lost' ? 'lost' : 'unavailable'));
        }
      },
      { enableHighAccuracy: true, maximumAge: 5_000, timeout: 20_000 },
    );
  }, [stop]);

  // If the hiker already allowed location, don't make them tap again.
  useEffect(() => {
    let cancelled = false;
    navigator.permissions
      ?.query({ name: 'geolocation' })
      .then((permission) => {
        if (!cancelled && permission.state === 'granted') start();
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      stop();
    };
  }, [start, stop]);

  return { status, fix, start };
}
